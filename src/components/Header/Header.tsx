import { useState, useMemo, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/advaitnewlogo.webp";
import { strings } from "../../comms/strings";
import type { Product, ProductCategory } from "../../comms/types";

export type ProductDetailMenuConfig = {
  categories: ProductCategory[];
  allProducts: Product[];
  currentProductId: string;
  onSelectProduct: (id: string) => void;
};

type HomeSectionId = "why-ahs" | "process" | "solutions" | null;

type HeaderProps = {
  onHome: () => void;
  onContactUs: () => void;
  onNavToSection: (sectionId: string) => void;
  products: Product[];
  onSelectProduct: (id: string) => void;
  /** When set, hamburger opens product-by-category menu (detail page). Otherwise opens main nav. */
  productDetailMenu?: ProductDetailMenuConfig | null;
};

export function Header({
  onHome,
  onContactUs,
  onNavToSection,
  products,
  onSelectProduct,
  productDetailMenu = null,
}: HeaderProps) {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(() => new Set());
  const [activeHomeSection, setActiveHomeSection] = useState<HomeSectionId>(null);

  useEffect(() => {
    if (productDetailMenu?.currentProductId && productDetailMenu?.allProducts) {
      const product = productDetailMenu.allProducts.find((p) => p.id === productDetailMenu.currentProductId);
      if (product?.categoryId) {
        setExpandedCategories(new Set([product.categoryId]));
      }
    }
  }, [productDetailMenu?.currentProductId, productDetailMenu?.allProducts]);

  useEffect(() => {
    if (location.pathname !== "/") {
      setActiveHomeSection(null);
    }
  }, [location.pathname]);

  const [searchQuery, setSearchQuery] = useState("");
  const searchPanelRef = useRef<HTMLDivElement>(null);

  const isProductsActive =
    location.pathname === "/products" ||
    location.pathname.startsWith("/category/") ||
    location.pathname.startsWith("/product/") ||
    (location.pathname === "/" && activeHomeSection === "solutions");
  const isContactActive = location.pathname === "/contact";
  const isWhyActive = location.pathname === "/" && activeHomeSection === "why-ahs";
  const isProcessActive = location.pathname === "/" && activeHomeSection === "process";

  useEffect(() => {
    if (!searchOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchPanelRef.current &&
        !searchPanelRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
        setSearchQuery("");
      }
    };
    document.addEventListener("click", handleClickOutside, true);
    return () => document.removeEventListener("click", handleClickOutside, true);
  }, [searchOpen]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return [];
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.categoryId.toLowerCase().includes(q),
    );
  }, [products, searchQuery]);

  const productsByCategory = useMemo(() => {
    if (!productDetailMenu) return new Map<string, Product[]>();
    const map = new Map<string, Product[]>();
    for (const cat of productDetailMenu.categories) {
      map.set(
        cat.id,
        productDetailMenu.allProducts.filter((p) => p.categoryId === cat.id),
      );
    }
    return map;
  }, [productDetailMenu]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) next.delete(categoryId);
      else next.add(categoryId);
      return next;
    });
  };

  const closeMenu = () => setMobileMenuOpen(false);
  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  const handleNavProducts = () => {
    closeMenu();
    setActiveHomeSection("solutions");
    onNavToSection("solutions");
  };

  const handleNavSection = (sectionId: "why-ahs" | "process") => {
    closeMenu();
    setActiveHomeSection(sectionId);
    onNavToSection(sectionId);
  };

  const handleNavContactUs = () => {
    closeMenu();
    setActiveHomeSection(null);
    onContactUs();
  };

  const handleSelectProduct = (id: string) => {
    onSelectProduct(id);
    closeSearch();
  };

  const handleSelectProductFromDrawer = (id: string) => {
    productDetailMenu?.onSelectProduct(id);
    closeMenu();
  };

  return (
    <header className="shell header">
      <div className="header__utility" aria-label="Contact and social">
        <div className="header__utility-inner">
          <div className="header__utility-contact">
            <a className="header__utility-link" href={`tel:${strings.header.phone}`}>
              <svg className="header__utility-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
              </svg>
              <span>{strings.header.phoneDisplay}</span>
            </a>
            <span className="header__utility-sep" aria-hidden />
            <a className="header__utility-link" href={`mailto:${strings.header.mail}`}>
              <svg className="header__utility-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span>{strings.header.mail}</span>
            </a>
          </div>
          <ul className="header__utility-social" aria-label="Social media">
            {(["linkedin", "facebook", "instagram", "youtube"] as const)
              .map((id) => strings.footer.social.find((item) => item.id === id))
              .filter((item): item is (typeof strings.footer.social)[number] => Boolean(item))
              .map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={`header__utility-social-link header__utility-social-link--${item.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                  >
                    {item.id === "instagram" ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                      </svg>
                    ) : null}
                    {item.id === "linkedin" ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                    ) : null}
                    {item.id === "facebook" ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                      </svg>
                    ) : null}
                    {item.id === "youtube" ? (
                      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                      </svg>
                    ) : null}
                  </a>
                </li>
              ))}
          </ul>
        </div>
      </div>

      <div className="header__main-row">
        <button
          type="button"
          className="header__hamburger"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-label={mobileMenuOpen ? strings.header.closeMenuAria : strings.header.menuAria}
          aria-expanded={mobileMenuOpen}
        >
          <span className="header__hamburger-bar" />
          <span className="header__hamburger-bar" />
          <span className="header__hamburger-bar" />
        </button>

        <div
          className="brand"
          onClick={() => {
            setActiveHomeSection(null);
            onHome();
          }}
          style={{ cursor: "pointer" }}
        >
          <div className="brand__mark">
            <img
              src={logo}
              alt={strings.brand.logoAlt}
              className="brand__logo"
              width={320}
              height={320}
              fetchPriority="high"
            />
          </div>
          <div className="brand__text">
            <p className="brand__title">{strings.brand.name}</p>
            <div className="brand__subtitle-wrap">
              <p className="brand__subtitle brand__subtitle--line1">{strings.brand.subtitleLine1}</p>
              <p className="brand__subtitle brand__subtitle--line2">{strings.brand.subtitleLine2}</p>
            </div>
          </div>
        </div>

        <nav className="nav header__nav-inline" aria-label="Main navigation">
          <button
            type="button"
            className={`nav__link-btn${isProductsActive ? " nav__link-btn--active" : ""}`}
            aria-current={isProductsActive ? "page" : undefined}
            onClick={handleNavProducts}
          >
            {strings.nav.products}
          </button>
          <button
            type="button"
            className={`nav__link-btn${isWhyActive ? " nav__link-btn--active" : ""}`}
            aria-current={isWhyActive ? "true" : undefined}
            onClick={() => handleNavSection("why-ahs")}
          >
            {strings.nav.why}
          </button>
          <button
            type="button"
            className={`nav__link-btn${isProcessActive ? " nav__link-btn--active" : ""}`}
            aria-current={isProcessActive ? "true" : undefined}
            onClick={() => handleNavSection("process")}
          >
            {strings.nav.process}
          </button>
          <button
            type="button"
            className={`nav__link-btn${isContactActive ? " nav__link-btn--active" : ""}`}
            aria-current={isContactActive ? "page" : undefined}
            onClick={handleNavContactUs}
          >
            {strings.nav.contactUs}
          </button>
        </nav>

        <div className="header__search">
          <button
            type="button"
            className="header__search-toggle"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label={strings.header.searchAria}
            aria-expanded={searchOpen}
          >
            <svg className="header__search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="header__search-full" ref={searchPanelRef}>
          <div className="header__search-full-inner">
            <input
              type="search"
              className="header__search-input"
              placeholder={strings.header.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoFocus
              aria-label={strings.header.searchAria}
            />
            <button
              type="button"
              className="header__search-close"
              onClick={closeSearch}
              aria-label={strings.header.closeMenuAria}
            >
              ×
            </button>
            <div className="header__search-results">
              {searchQuery.trim().length < 2 ? (
                <p className="header__search-hint">Type to search products</p>
              ) : searchResults.length === 0 ? (
                <p className="header__search-hint">{strings.header.noResults}</p>
              ) : (
                <ul className="header__search-list">
                  {searchResults.slice(0, 8).map((p) => (
                    <li key={p.id}>
                      <button
                        type="button"
                        className="header__search-item"
                        onClick={() => handleSelectProduct(p.id)}
                      >
                        {p.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <>
          <div
            className="header__backdrop"
            onClick={closeMenu}
            aria-hidden="true"
          />
          {productDetailMenu ? (
            <div className="header__drawer header__drawer--product" aria-label="Products by category">
              <div className="header__drawer-product-header">
                <span className="header__drawer-product-title">{strings.productDetail.allProductsTitle}</span>
                <button
                  type="button"
                  className="header__drawer-close"
                  onClick={closeMenu}
                  aria-label={strings.header.closeMenuAria}
                >
                  ×
                </button>
              </div>
              <div className="header__drawer-product-content">
                <nav className="product-sidebar__nav" aria-label="Products by category">
                  {productDetailMenu.categories.map((category) => {
                    const categoryProducts = productsByCategory.get(category.id) ?? [];
                    const isExpanded = expandedCategories.has(category.id);
                    return (
                      <div key={category.id} className="product-sidebar__category">
                        <button
                          type="button"
                          className="product-sidebar__category-btn"
                          onClick={() => toggleCategory(category.id)}
                          aria-expanded={isExpanded}
                          aria-label={isExpanded ? strings.productDetail.menuCollapse : strings.productDetail.menuExpand}
                        >
                          <span className="product-sidebar__category-name">{category.name}</span>
                          <span className={`product-sidebar__arrow ${isExpanded ? "product-sidebar__arrow--up" : "product-sidebar__arrow--down"}`} aria-hidden>
                            {isExpanded ? (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 9l4-4 4 4" />
                              </svg>
                            ) : (
                              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M2 3l4 4 4-4" />
                              </svg>
                            )}
                          </span>
                        </button>
                        {isExpanded && (
                          <ul className="product-sidebar__list">
                            {categoryProducts.map((p) => (
                              <li key={p.id}>
                                <button
                                  type="button"
                                  className={`product-sidebar__item ${p.id === productDetailMenu.currentProductId ? "product-sidebar__item--active" : ""}`}
                                  onClick={() => handleSelectProductFromDrawer(p.id)}
                                >
                                  {p.name}
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </nav>
              </div>
            </div>
          ) : (
            <nav className="header__drawer" aria-label="Mobile menu">
              <button
                type="button"
                className={`header__drawer-item${isProductsActive ? " header__drawer-item--active" : ""}`}
                onClick={handleNavProducts}
              >
                {strings.nav.products}
              </button>
              <button
                type="button"
                className={`header__drawer-item${isWhyActive ? " header__drawer-item--active" : ""}`}
                onClick={() => handleNavSection("why-ahs")}
              >
                {strings.nav.why}
              </button>
              <button
                type="button"
                className={`header__drawer-item${isProcessActive ? " header__drawer-item--active" : ""}`}
                onClick={() => handleNavSection("process")}
              >
                {strings.nav.process}
              </button>
              <button
                type="button"
                className={`header__drawer-item${isContactActive ? " header__drawer-item--active" : ""}`}
                onClick={handleNavContactUs}
              >
                {strings.nav.contactUs}
              </button>
            </nav>
          )}
        </>
      )}
    </header>
  );
}
