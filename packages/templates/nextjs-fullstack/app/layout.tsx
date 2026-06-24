export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body style={{ margin: 0, fontFamily: 'system-ui, sans-serif' }}>
        <header style={{ padding: '1rem 1.5rem', background: '#1a1a2e', color: '#fff', fontWeight: 600 }}>
          Vibe
        </header>
        <main style={{ padding: '2rem 1.5rem', maxWidth: '48rem' }}>{children}</main>
      </body>
    </html>
  );
}
