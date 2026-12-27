"use client";

import { useMemo, useState } from "react";
import { ShoppingBag, Search, Menu, X, ArrowRight, Plus, Minus, Instagram, Trash2 } from "lucide-react";

const products = [
  { id: 1, name: "Essential Training Tee", category: "Футболки", price: 3490, oldPrice: 4290, color: "Черный", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900" },
  { id: 2, name: "Performance Hoodie", category: "Худи", price: 6990, oldPrice: 7990, color: "Серый", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900" },
  { id: 3, name: "Motion Training Pants", category: "Брюки", price: 5490, oldPrice: null, color: "Черный", image: "https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=900" },
  { id: 4, name: "Everyday Sports Set", category: "Комплекты", price: 8990, oldPrice: null, color: "Бежевый", image: "https://images.unsplash.com/photo-1506629905607-d9c297d1c2f0?w=900" },
  { id: 5, name: "Active Oversized Tee", category: "Футболки", price: 3990, oldPrice: null, color: "Белый", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=900" },
  { id: 6, name: "Core Training Hoodie", category: "Худи", price: 7490, oldPrice: null, color: "Черный", image: "https://images.unsplash.com/photo-1578681994506-b8f463449011?w=900" },
];

const categories = ["Все", "Футболки", "Худи", "Брюки", "Комплекты"];

const money = (price: number) =>
  new Intl.NumberFormat("ru-RU").format(price) + " ₽";

export default function Home() {
  const [category, setCategory] = useState("Все");
  const [cart, setCart] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const visibleProducts = useMemo(
    () => category === "Все"
      ? products
      : products.filter((p) => p.category === category),
    [category]
  );

  const cartProducts = products.filter((p) => cart.includes(p.id));
  const total = cartProducts.reduce((sum, p) => sum + p.price, 0);

  const addToCart = (id: number) => setCart((old) => [...old, id]);
  const removeFromCart = (index: number) =>
    setCart((old) => old.filter((_, i) => i !== index));

  return (
    <main>
      <div className="announcement">
        БЕСПЛАТНАЯ ДОСТАВКА ПРИ ЗАКАЗЕ ОТ 10 000 ₽
      </div>

      <header className="header">
        <button className="icon-btn mobile-only" onClick={() => setMenuOpen(!menuOpen)} aria-label="Меню">
          {menuOpen ? <X /> : <Menu />}
        </button>

        <a href="#" className="logo">FORME<span>.</span></a>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#catalog" onClick={() => setMenuOpen(false)}>КАТАЛОГ</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>О БРЕНДЕ</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>КОНТАКТЫ</a>
        </nav>

        <button className="cart-button" onClick={() => setCartOpen(true)}>
          <ShoppingBag size={19} />
          <span>КОРЗИНА ({cart.length})</span>
        </button>
      </header>

      <section className="hero">
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1800"
          alt="Спортивный зал"
        />
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">НОВАЯ КОЛЛЕКЦИЯ · 2027</p>
          <h1>СИЛА В<br />ТВОЕЙ <i>ФОРМЕ.</i></h1>
          <p className="hero-description">
            Одежда для тех, кто каждый день становится лучше.
            Создана для движения. Сделана для жизни.
          </p>
          <a href="#catalog" className="primary-button">
            ОТКРЫТЬ КАТАЛОГ <ArrowRight size={18} />
          </a>
        </div>
        <div className="hero-index">01 / 03</div>
      </section>

      <section className="benefits">
        <div>01 — ПРЕМИАЛЬНЫЕ МАТЕРИАЛЫ</div>
        <div>02 — СВОБОДА ДВИЖЕНИЯ</div>
        <div>03 — МИНИМАЛИСТИЧНЫЙ ДИЗАЙН</div>
      </section>

      <section className="catalog section" id="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark">ПОДБЕРИ СВОЙ СТИЛЬ</p>
            <h2>НАША <i>КОЛЛЕКЦИЯ</i></h2>
          </div>
          <p className="muted">Функциональность встречается<br />с современным дизайном.</p>
        </div>

        <div className="filters">
          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {visibleProducts.map((product) => (
            <article className="product" key={product.id}>
              <div className="product-image-wrap">
                <img src={product.image} alt={product.name} className="product-image" />
                {product.oldPrice && <span className="sale">SALE</span>}
                <button className="quick-add" onClick={() => addToCart(product.id)}>
                  <Plus size={18} /> ДОБАВИТЬ
                </button>
              </div>
              <div className="product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.color} · {product.category}</p>
                </div>
                <div className="prices">
                  <strong>{money(product.price)}</strong>
                  {product.oldPrice && <del>{money(product.oldPrice)}</del>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200" alt="Тренировка" />
        </div>
        <div className="about-content">
          <p className="eyebrow">МЫ — FORME</p>
          <h2>НЕ ПРОСТО<br />ОДЕЖДА.<br /><i>ТВОЙ ПОДХОД.</i></h2>
          <p>Мы верим, что стиль начинается с движения. FORME объединяет комфорт, функциональность и лаконичный дизайн для активной жизни.</p>
          <a href="#catalog" className="text-link">НАЙТИ СВОЮ ФОРМУ <ArrowRight size={18} /></a>
        </div>
      </section>

      <section className="newsletter" id="contact">
        <p className="eyebrow dark">БУДЬ В ФОРМЕ</p>
        <h2>ДВИГАЙСЯ <i>ВПЕРЁД.</i></h2>
        <p>Следи за новыми коллекциями и обновлениями.</p>
        <a href="https://instagram.com" className="social-link">
          <Instagram size={18} /> НАШ INSTAGRAM
        </a>
      </section>

      <footer className="footer">
        <a href="#" className="logo">FORME<span>.</span></a>
        <p>© 2027 FORME. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</p>
        <a href="#catalog">НАВЕРХ ↑</a>
      </footer>

      {cartOpen && (
        <div className="cart-backdrop" onClick={() => setCartOpen(false)}>
          <aside className="cart-panel" onClick={(e) => e.stopPropagation()}>
            <div className="cart-heading">
              <h2>ВАША КОРЗИНА ({cart.length})</h2>
              <button className="icon-btn" onClick={() => setCartOpen(false)}><X /></button>
            </div>

            {cartProducts.length === 0 ? (
              <p className="empty-cart">Ваша корзина пока пуста.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cartProducts.map((product, index) => (
                    <div className="cart-item" key={`${product.id}-${index}`}>
                      <img src={product.image} alt={product.name} />
                      <div>
                        <strong>{product.name}</strong>
                        <p>{money(product.price)}</p>
                        <button className="remove" onClick={() => removeFromCart(index)}>
                          <Trash2 size={14} /> УДАЛИТЬ
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-total">
                  <span>ИТОГО</span><strong>{money(total)}</strong>
                </div>
                <button className="checkout" disabled>
                  ОФОРМЛЕНИЕ ЗАКАЗА СКОРО
                </button>
              </>
            )}
          </aside>
        </div>
      )}
    </main>
  );
}
