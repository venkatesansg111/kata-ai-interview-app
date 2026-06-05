export default function CandidateLayout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--bg-main)' }}>
      <header style={{ padding: 'var(--space-md) var(--space-xl)', borderBottom: '1px solid var(--border-subtle)', background: 'rgba(10, 10, 10, 0.8)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
          <div className="sidebar-logo-icon" style={{ width: 28, height: 28, fontSize: 14 }}>🚀</div>
          <span style={{ fontWeight: 800, letterSpacing: '-0.03em', fontSize: 18 }}>Interview<span style={{ color: 'var(--accent-blue)' }}>AI</span></span>
        </div>
        <div style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)' }}>
          Candidate Portal
        </div>
      </header>
      <main style={{ flex: 1, padding: 'var(--space-xl)' }}>
        {children}
      </main>
    </div>
  );
}
