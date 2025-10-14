export default function Navbar() {
  return (
    <header className="texture-bg">
      <div className="container-padded flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <span className="font-signature font-normal tracking-wide text-4xl text-[var(--color-cocoa)]">Chef Jemmy</span>
        </div>
        <nav className="hidden md:flex gap-6 font-heading text-[var(--color-cocoa)]">
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/">Home</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/about">About</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/shop">Shop</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/books">Books</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/recipes">Recipes & Blog</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/classes">Classes</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/youtube">YouTube</a>
          <a className="hover:text-[var(--color-gold)] transition-colors" href="/contact">Contact</a>
        </nav>
        <a href="/shop" className="btn btn-primary">Shop Now</a>
      </div>
    </header>
  );
}