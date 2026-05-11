export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="site-header">
        <h1>🐱 댄싱 고양이</h1>
        <p>클릭해서 고양이와 함께 춤춰요!</p>
      </header>
      <main className="main-content">{children}</main>
      <footer className="site-footer">
        <p>Made with ❤️ and lots of fish 🐟</p>
      </footer>
    </div>
  );
}
