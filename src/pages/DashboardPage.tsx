import React, { useState } from 'react';
import { Copy, Check, Trash2, ExternalLink, PlusCircle, Link as LinkIcon, BarChart2 } from 'lucide-react';
import { useUrls } from '../hooks/useUrls';

export const DashboardPage: React.FC = () => {
  const [originalUrl, setOriginalUrl] = useState('');
  const {
    urls,
    isLoading,
    isSubmitting,
    error,
    success,
    copiedId,
    createUrl,
    deleteUrl,
    copyShortUrl,
  } = useUrls();

  const handleCreateUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await createUrl(originalUrl);
    if (created) {
      setOriginalUrl('');
    }
  };

  const handleDeleteUrl = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this short URL?')) {
      return;
    }

    await deleteUrl(id);
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>
          Your Shortened Links
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Create new short links, manage destinations, and monitor click analytics.
        </p>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ fontSize: '1.15rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <PlusCircle size={20} color="var(--primary)" />
          <span>Shorten a new URL</span>
        </h2>

        <form onSubmit={handleCreateUrl} style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1', minWidth: '260px' }}>
            <input
              type="url"
              required
              placeholder="https://example.com/very-long-url-to-shorten"
              value={originalUrl}
              onChange={(e) => setOriginalUrl(e.target.value)}
              disabled={isSubmitting}
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting || !originalUrl.trim()}
          >
            {isSubmitting ? 'Shortening...' : 'Shorten URL'}
          </button>
        </form>
      </div>
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>Active Links ({urls.length})</h2>

        {isLoading ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
            Loading your links...
          </div>
        ) : urls.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '3rem' }}>
            <LinkIcon size={40} style={{ color: 'var(--text-muted)', margin: '0 auto 1rem', display: 'block' }} />
            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No URLs yet</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Paste a link in the box above to generate your first shortened URL!
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {urls.map((url) => {
              const isCopied = copiedId === url.id;

              return (
                <div
                  key={url.id}
                  className="card"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: '1', minWidth: '260px', overflow: 'hidden' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                      <a
                        href={url.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          color: 'var(--primary)',
                          fontWeight: 600,
                          fontSize: '1.05rem',
                          textDecoration: 'none',
                        }}
                      >
                        {url.shortUrl}
                      </a>
                      <ExternalLink size={14} color="var(--primary)" />
                    </div>

                    <p
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.85rem',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '500px',
                      }}
                      title={url.originalUrl}
                    >
                      {url.originalUrl}
                    </p>

                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', display: 'block' }}>
                      Created: {new Date(url.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        background: 'var(--primary-light)',
                        color: 'var(--primary)',
                        padding: '0.35rem 0.65rem',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      <BarChart2 size={15} />
                      <span>{url.clicks} clicks</span>
                    </div>
                    <button
                      onClick={() => void copyShortUrl(url.id, url.shortUrl)}
                      className={`btn ${isCopied ? 'btn-primary' : 'btn-outline'}`}
                      style={{ padding: '0.5rem 0.75rem', fontSize: '0.85rem' }}
                      title="Copy short link"
                    >
                      {isCopied ? <Check size={16} /> : <Copy size={16} />}
                      <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                    </button>

                    <button
                      onClick={() => void handleDeleteUrl(url.id)}
                      className="btn btn-outline"
                      style={{ padding: '0.5rem 0.65rem', color: 'var(--danger)', borderColor: '#fecaca' }}
                      title="Delete link"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
