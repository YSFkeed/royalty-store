"use client";

import { useEffect, useState } from "react";
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "The Sculpted Blazer",
    category: "Ready-to-wear",
    naira: 185000,
    dollar: 125,
    image:
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=800",
  },
  {
    id: 2,
    name: "The Classic Ensemble",
    category: "New Collection",
    naira: 220000,
    dollar: 150,
    image:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=800",
  },
  {
    id: 3,
    name: "The Signature Bag",
    category: "Accessories",
    naira: 145000,
    dollar: 99,
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800",
  },
  {
    id: 4,
    name: "The Timeless Dress",
    category: "Ready-to-wear",
    naira: 195000,
    dollar: 135,
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
  },
];

export default function Home() {
  const [currency, setCurrency] = useState<"NGN" | "USD">("NGN");
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const [panel, setPanel] = useState<"search" | "wishlist" | null>(null);
  const [query, setQuery] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("royalty-wishlist") ?? "[]");
      if (Array.isArray(saved)) setWishlist(saved);
    } catch {}
  }, []);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  function toggleWish(id: number) {
    const next = wishlist.includes(id)
      ? wishlist.filter((x) => x !== id)
      : [...wishlist, id];
    setWishlist(next);
    try {
      localStorage.setItem("royalty-wishlist", JSON.stringify(next));
    } catch {}
  }

  const term = query.trim().toLowerCase();
  const results =
    panel === "wishlist"
      ? products.filter((p) => wishlist.includes(p.id))
      : products.filter((p) =>
          `${p.name} ${p.category}`.toLowerCase().includes(term)
        );

  const formatPrice = (naira: number, dollar: number) => {
    return currency === "NGN"
      ? `₦${naira.toLocaleString("en-NG")}`
      : `$${dollar.toLocaleString("en-US")}`;
  };

  async function subscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setError("");

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setSubscribed(true);
      setEmail("");
    } catch {
      setError("We couldn’t save your email. Please try again later.");
    } finally {
      setSending(false);
    }
  }

  return (
    <main>
      <div className="announcement">
        Complimentary delivery on selected orders
      </div>

      <header className="navbar">
        <button
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <a href="#" className="logo">
          ROYALTY
        </a>

        <nav className="nav-links">
          <a href="#collections">Collections</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#our-story">Our Story</a>
          <a href="#newsletter">Contact</a>
        </nav>

        <div className="nav-actions">
          <button
            aria-label="Toggle currency"
            onClick={() =>
              setCurrency(currency === "NGN" ? "USD" : "NGN")
            }
            className="currency-button"
          >
            {currency === "NGN" ? "NGN ₦" : "USD $"}
          </button>

          <button
            aria-label="Search"
            aria-expanded={panel === "search"}
            onClick={() => setPanel(panel === "search" ? null : "search")}
          >
            <Search size={18} />
          </button>

          <button
            aria-label="Wishlist"
            aria-expanded={panel === "wishlist"}
            onClick={() => setPanel(panel === "wishlist" ? null : "wishlist")}
          >
            <Heart size={18} />
            {wishlist.length > 0 && (
              <span className="cart-count">{wishlist.length}</span>
            )}
          </button>

          <a href="#new-arrivals" aria-label="Shopping bag">
            <ShoppingBag size={18} />
            <span className="cart-count">{cartCount}</span>
          </a>
        </div>
      </header>

      {panel && (
        <section className="panel">
          <div className="panel-head">
            {panel === "search" ? (
              <input
                type="search"
                autoFocus
                aria-label="Search products"
                placeholder="Search products"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            ) : (
              <h2>Your Wishlist</h2>
            )}
            <button aria-label="Close" onClick={() => setPanel(null)}>
              <X size={18} />
            </button>
          </div>

          {results.length === 0 && (
            <p>
              {panel === "search"
                ? "No pieces match your search."
                : "Tap the heart on a piece to save it here."}
            </p>
          )}

          {results.map((product) => (
            <div className="panel-item" key={product.id}>
              <img src={product.image} alt="" />
              <div>
                <h3>{product.name}</h3>
                <p>{formatPrice(product.naira, product.dollar)}</p>
              </div>
              <button onClick={() => setCartCount((count) => count + 1)}>
                Add to bag
              </button>
              {panel === "wishlist" && (
                <button onClick={() => toggleWish(product.id)}>Remove</button>
              )}
            </div>
          ))}
        </section>
      )}

      {menuOpen && (
        <nav className="mobile-nav">
          <a href="#collections" onClick={() => setMenuOpen(false)}>
            Collections
          </a>
          <a href="#new-arrivals" onClick={() => setMenuOpen(false)}>
            New Arrivals
          </a>
          <a href="#our-story" onClick={() => setMenuOpen(false)}>
            Our Story
          </a>
          <a href="#newsletter" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
        </nav>
      )}

      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">
            The Art of Timeless Fashion
          </span>

          <h1>
            Elegance
            <br />
            Without
            <br />
            Compromise.
          </h1>

          <p>
            Discover a world of refined silhouettes,
            exceptional craftsmanship and timeless
            sophistication.
          </p>

          <a href="#collections" className="primary-button">
            Discover the collection <ArrowRight size={14} />
          </a>
        </div>
      </section>

      <section className="section" id="collections">
        <div className="section-heading">
          <span>Curated for You</span>
          <h2>Explore Our Collections</h2>
          <p>
            Thoughtfully selected pieces for the
            modern expression of elegance.
          </p>
        </div>

        <div className="collection-grid">
          <a href="#new-arrivals" className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
              alt="Women's luxury fashion"
            />
            <div className="collection-label">
              <h3>Ready to Wear</h3>
              <span>Discover More →</span>
            </div>
          </a>

          <a href="#new-arrivals" className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900"
              alt="Elegant designer clothing"
            />
            <div className="collection-label">
              <h3>Essentials</h3>
              <span>Discover More →</span>
            </div>
          </a>

          <a href="#new-arrivals" className="collection-card">
            <img
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=900"
              alt="Luxury fashion accessories"
            />
            <div className="collection-label">
              <h3>Accessories</h3>
              <span>Discover More →</span>
            </div>
          </a>
        </div>
      </section>

      <section className="section" id="new-arrivals">
        <div className="section-heading">
          <span>The Latest Edit</span>
          <h2>New Arrivals</h2>
          <p>
            Exceptional pieces. Effortless elegance.
          </p>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <button
                  className="wish-button"
                  aria-label={`Save ${product.name} to wishlist`}
                  aria-pressed={wishlist.includes(product.id)}
                  onClick={() => toggleWish(product.id)}
                >
                  <Heart
                    size={17}
                    fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                  />
                </button>
              </div>

              <div className="product-info">
                <div className="product-tag">
                  {product.category}
                </div>

                <h3>{product.name}</h3>

                <p>
                  {formatPrice(product.naira, product.dollar)}
                </p>

                <button
                  className="add-button"
                  onClick={() => setCartCount((count) => count + 1)}
                >
                  Add to bag +
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="our-story">
        <div className="story-image" />

        <div className="story-content">
          <span className="eyebrow">The Royalty Philosophy</span>

          <h2>
            More Than Fashion.
            <br />
            A Statement of Elegance.
          </h2>

          <p>
            Royalty represents a refined approach to
            contemporary fashion. We believe true luxury
            is found in thoughtful details, timeless
            silhouettes and the confidence to be
            effortlessly yourself.
          </p>

          <a href="#collections" className="text-link">
            Discover Our World →
          </a>
        </div>
      </section>

      <section className="newsletter" id="newsletter">
        <span className="eyebrow">Stay Connected</span>

        <h2>Enter the World of Royalty</h2>

        <p>
          Be the first to discover new collections,
          exclusive releases and timeless inspiration.
        </p>

        {subscribed ? (
          <p>Thank you for joining the Royalty community.</p>
        ) : (
          <form onSubmit={subscribe}>
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <button type="submit" disabled={sending}>
              {sending ? "Saving…" : "Subscribe"}
            </button>
          </form>
        )}
        {error && <p role="alert">{error}</p>}
      </section>

      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>ROYALTY</h2>
            <p>Discover timeless elegance.</p>
          </div>

          <div className="footer-links">
            <div>
              <h4>EXPLORE</h4>
              <a href="#collections">Collections</a>
              <a href="#new-arrivals">New Arrivals</a>
              <a href="#our-story">Our Story</a>
            </div>

            <div>
              <h4>ASSISTANCE</h4>
              <a href="#newsletter">Contact Us</a>
              <a href="#newsletter">Customer Care</a>
              <a href="#newsletter">Shipping Information</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 ROYALTY. All Rights Reserved.</span>
          <span>DISCOVER TIMELESS ELEGANCE.</span>
        </div>
      </footer>
    </main>
  );
}
