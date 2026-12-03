import { useState, useEffect, useRef } from 'react';
import { urlService } from '../di/container';
import type { ShortUrl } from '../types/url.types';
import { ApiClientError } from '../utils/errors';

export const useUrls = () => {
  const [urls, setUrls] = useState<ShortUrl[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const isSubmittingRef = useRef(false);
  const urlsRef = useRef<ShortUrl[]>([]);

  useEffect(() => {
    urlsRef.current = urls;
  }, [urls]);

  useEffect(() => {
    let active = true;

    const loadInitialUrls = async () => {
      try {
        const data = await urlService.getUserUrls();
        if (active) {
          urlsRef.current = data;
          setUrls(data);
        }
      } catch (err: unknown) {
        if (active) {
          if (err instanceof ApiClientError) {
            setError(err.message);
          } else {
            setError('Failed to load your URLs.');
          }
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    void loadInitialUrls();
    return () => {
      active = false;
    };
  }, []);

  const createUrl = async (originalUrl: string): Promise<boolean> => {
    if (isSubmittingRef.current) {
      return false;
    }

    isSubmittingRef.current = true;
    setError(null);
    setSuccess(null);
    setIsSubmitting(true);

    try {
      const created = await urlService.createShortUrl(originalUrl, urlsRef.current);
      setUrls((prev) => {
        const next = urlService.mergeUniqueUrl(prev, created);
        urlsRef.current = next;
        return next;
      });
      setSuccess('Short URL generated successfully!');
      return true;
    } catch (err: unknown) {
      if (err instanceof ApiClientError) {
        if (err.code === 'URL_ALREADY_EXISTS' || err.statusCode === 409) {
          setError(err.message || 'You have already shortened this URL.');
        } else {
          setError(err.message);
        }
      } else {
        setError('Failed to create short URL.');
      }
      return false;
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  const deleteUrl = async (id: string): Promise<void> => {
    setError(null);
    setSuccess(null);

    try {
      await urlService.deleteShortUrl(id);
      setUrls((prev) => {
        const next = prev.filter((u) => u.id !== id);
        urlsRef.current = next;
        return next;
      });
      setSuccess('URL deleted successfully.');
    } catch (err: unknown) {
      if (err instanceof ApiClientError) {
        setError(err.message);
      } else {
        setError('Failed to delete URL.');
      }
    }
  };

  const copyShortUrl = async (id: string, shortUrl: string): Promise<void> => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setError('Failed to copy to clipboard.');
    }
  };

  return {
    urls,
    isLoading,
    isSubmitting,
    error,
    success,
    copiedId,
    createUrl,
    deleteUrl,
    copyShortUrl,
  };
};
