import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="page-root" style={{ minHeight: '100vh', justifyContent: 'center' }}>
      <div className="global-noise" />
      <div className="page-bg-rays">
        <div className="ray ray-1" />
        <div className="ray ray-2" />
        <div className="ray ray-3" />
        <div className="ray ray-4" />
        <div className="ray ray-5" />
      </div>

      <main
        className="section-wrapper"
        style={{ zIndex: 1, minHeight: '100vh', justifyContent: 'center', gap: 24, textAlign: 'center' }}
      >
        <div className="section-tag">
          <div className="section-tag-line-left" />
          <h4 className="type-h4-serif">404</h4>
          <div className="section-tag-line-right" />
        </div>
        <h1 className="type-h1">
          <strong>Page not found</strong>
        </h1>
        <p className="type-body" style={{ maxWidth: 420 }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Link to="/" className="case-external-btn" style={{ marginTop: 8 }}>
          <strong>Back to home</strong>
        </Link>
      </main>
    </div>
  );
}
