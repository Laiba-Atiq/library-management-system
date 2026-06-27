import { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  FiBookOpen,
  FiChevronDown,
  FiSearch,
  FiX,
  FiStar,
  FiGrid,
  FiUser,
  FiLogOut,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import BookCard from '../../components/BookCard';
import StarRating from '../../components/StarRating';
import API from '../../api/axios';

const Navbar = () => {
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const initials = `${user?.firstName?.[0] || ''}${user?.lastName?.[0] || ''}` || 'U';
  const dashboardPath = isAdmin ? '/admin/dashboard' : '/member/dashboard';

  const handleLogout = async () => {
    await logout();
    setOpen(false);
    navigate('/', { replace: true });
  };

  return (
    <nav className="home-navbar">
      <div className="home-navbar-inner">
        <Link to="/" className="home-brand">
          <div className="home-brand-icon">
            <FiBookOpen size={20} />
          </div>
          <span>The Iconic Library</span>
        </Link>

        <div className="home-navbar-actions">
          {isLoggedIn ? (
            <>
              <Link to={dashboardPath}>
                <button className="btn-ghost home-nav-btn">
                  <FiGrid size={15} />
                  Dashboard
                </button>
              </Link>

              {!isAdmin && (
                <Link to="/member/borrowed">
                  <button className="btn-ghost home-nav-btn">
                    <FiBookOpen size={15} />
                    My Library
                  </button>
                </Link>
              )}

              <div className="home-user-menu">
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  className={`home-user-button ${open ? 'open' : ''}`}
                >
                  <span>{initials}</span>
                  {user?.firstName || 'Account'}
                  <FiChevronDown size={14} />
                </button>

                {open && (
                  <div className="home-user-dropdown animate-slideDown">
                    <div className="home-user-head">
                      <strong>
                        {user?.firstName} {user?.lastName}
                      </strong>
                      <small>{user?.role}</small>
                    </div>

                    <Link
                      to={dashboardPath}
                      onClick={() => setOpen(false)}
                      className="home-user-link"
                    >
                      <FiGrid size={15} />
                      Dashboard
                    </Link>

                    {!isAdmin && (
                      <Link
                        to="/member/profile"
                        onClick={() => setOpen(false)}
                        className="home-user-link"
                      >
                        <FiUser size={15} />
                        Profile
                      </Link>
                    )}

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="home-user-link danger"
                    >
                      <FiLogOut size={15} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn-ghost home-nav-btn">Sign In</button>
              </Link>
              <Link to="/register">
                <button className="btn-primary home-join-btn">Join Free</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const CategoryOption = ({ label, active, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`category-option ${active ? 'active' : ''} ${hovered ? 'hovered' : ''}`}
    >
      <span>{label}</span>
      {active && <span className="selected-label">Selected</span>}
    </button>
  );
};

const TopRatedCard = ({ book, rank, onClick }) => {
  return (
    <button type="button" className="top-rated-card" onClick={onClick}>
      <div className="top-rated-rank">#{rank}</div>

      <div className="top-rated-cover">
        <FiBookOpen size={24} />
      </div>

      <div className="top-rated-info">
        <span className="top-rated-label">
          <FiStar size={12} />
          Top rated
        </span>

        <h3>{book.Title}</h3>

        <StarRating
          rating={parseFloat(book.AverageRating || 0)}
          size={14}
          showValue
          count={book.TotalReviews}
        />
      </div>
    </button>
  );
};

const mergeBookRatings = (books, ratings) => {
  const ratingsByBookID = new Map(
    ratings.map((rating) => [Number(rating.BookID), rating])
  );

  return books.map((book) => {
    const rating = ratingsByBookID.get(Number(book.BookID));

    return rating
      ? {
          ...book,
          AverageRating: rating.AverageRating,
          TotalReviews: rating.TotalReviews,
          HighestRating: rating.HighestRating,
          LowestRating: rating.LowestRating,
        }
      : book;
  });
};

const Home = () => {
  const [books, setBooks] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showDropdown, setShowDropdown] = useState(false);
  const [categoryMenuStyle, setCategoryMenuStyle] = useState({});

  const dropdownRef = useRef(null);
  const categoryMenuRef = useRef(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    title: searchParams.get('title') || '',
    author: searchParams.get('author') || '',
    category: searchParams.get('category') || '',
  });

  useEffect(() => {
    const closeDropdown = (e) => {
      const clickedTrigger = dropdownRef.current && dropdownRef.current.contains(e.target);
      const clickedMenu = categoryMenuRef.current && categoryMenuRef.current.contains(e.target);

      if (!clickedTrigger && !clickedMenu) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', closeDropdown);
    return () => document.removeEventListener('mousedown', closeDropdown);
  }, []);

  useEffect(() => {
    if (!showDropdown || !dropdownRef.current) return undefined;

    const updateMenuPosition = () => {
      const rect = dropdownRef.current.getBoundingClientRect();

      setCategoryMenuStyle({
        top: `${rect.bottom + window.scrollY + 10}px`,
        left: `${rect.left + window.scrollX}px`,
        width: `${Math.max(rect.width, 240)}px`,
      });
    };

    updateMenuPosition();
    window.addEventListener('resize', updateMenuPosition);

    return () => {
      window.removeEventListener('resize', updateMenuPosition);
    };
  }, [showDropdown]);

  useEffect(() => {
    setFilters({
      title: searchParams.get('title') || '',
      author: searchParams.get('author') || '',
      category: searchParams.get('category') || '',
    });
  }, [searchParams]);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);

      try {
        const [booksRes, ratingsRes] = await Promise.all([
          API.get('/books', { params: filters }),
          API.get('/books/top-rated', { params: { n: 1000 } }),
        ]);

        setBooks(mergeBookRatings(booksRes.data, ratingsRes.data));
      } catch {
        setBooks([]);
      }

      setLoading(false);
    };

    fetchBooks();
  }, [filters]);

  useEffect(() => {
    const fetchMeta = async () => {
      try {
        const [categoriesRes, topRatedRes] = await Promise.all([
          API.get('/books/categories/all'),
          API.get('/books/top-rated', { params: { n: 3 } }),
        ]);

        setCategories(categoriesRes.data);
        setTopRated(topRatedRes.data);
      } catch {
        setCategories([]);
        setTopRated([]);
      }
    };

    fetchMeta();
  }, []);

  const updateUrlFilters = (nextFilters) => {
    const params = {};

    if (nextFilters.title.trim()) params.title = nextFilters.title.trim();
    if (nextFilters.author.trim()) params.author = nextFilters.author.trim();
    if (nextFilters.category.trim()) params.category = nextFilters.category.trim();

    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    updateUrlFilters(filters);
  };

  const clearFilters = () => {
    setFilters({ title: '', author: '', category: '' });
    setSearchParams({});
    setShowDropdown(false);
  };

  const selectCategory = (categoryName) => {
    setFilters({ ...filters, category: categoryName });
    setShowDropdown(false);
  };

  const isFiltered = filters.title || filters.author || filters.category;

  return (
    <div className="home-page">
      <style>{homeStyles}</style>

      <Navbar />

      <section className="home-hero">
        <div className="home-library-scene" aria-hidden="true">
          <div className="library-cloud cloud-one" />
          <div className="library-cloud cloud-two" />
          <div className="library-cloud cloud-three" />

          <div className="hero-floating-book hero-book-one" />
          <div className="hero-floating-book hero-book-two" />
          <div className="hero-floating-book hero-book-three" />
          <div className="hero-floating-book hero-book-four" />

          <div className="reading-tree">
            <div className="tree-canopy canopy-one" />
            <div className="tree-canopy canopy-two" />
            <div className="tree-canopy canopy-three" />
            <div className="tree-trunk" />
            <div className="tree-branch branch-one" />
            <div className="tree-branch branch-two" />
          </div>

          <div className="reading-child">
            <div className="child-head" />
            <div className="child-hair" />
            <div className="child-body" />
            <div className="child-book" />
          </div>
        </div>

        <div className="home-space-system" aria-hidden="true">
          <div className="home-space-sun" />

          <div className="home-space-orbit home-orbit-mercury"><span className="home-space-planet home-mercury" /></div>
          <div className="home-space-orbit home-orbit-venus"><span className="home-space-planet home-venus" /></div>
          <div className="home-space-orbit home-orbit-earth"><span className="home-space-planet home-earth" /></div>
          <div className="home-space-orbit home-orbit-mars"><span className="home-space-planet home-mars" /></div>
          <div className="home-space-orbit home-orbit-jupiter"><span className="home-space-planet home-jupiter" /></div>
          <div className="home-space-orbit home-orbit-saturn"><span className="home-space-planet home-saturn"><i /></span></div>
        </div>

        <div className="solar-system" aria-hidden="true">
          <div className="orbit orbit-one">
            <span className="planet planet-one" />
            <span className="planet planet-five" />
          </div>

          <div className="orbit orbit-two">
            <span className="planet planet-two" />
          </div>

          <div className="orbit orbit-three">
            <span className="planet planet-three" />
          </div>

          <div className="orbit orbit-four">
            <span className="planet planet-four" />
            <span className="planet planet-six" />
          </div>
        </div>

        <div className="hero-shelf-lines" />

        <div className="container hero-content">
          <p className="hero-kicker">Curated shelves, quiet corners, endless stories</p>

          <h1 className="hero-title">Discover Your Next Great Read</h1>

          <p className="hero-subtitle">
            Explore timeless books, thoughtful categories, and the stories waiting for your next visit.
          </p>

          <form onSubmit={handleSearch} className="home-search">
            <input
              placeholder="Search title"
              value={filters.title}
              onChange={(e) => setFilters({ ...filters, title: e.target.value })}
              className="home-search-input"
            />

            <input
              placeholder="Search author"
              value={filters.author}
              onChange={(e) => setFilters({ ...filters, author: e.target.value })}
              className="home-search-input"
            />

            <div ref={dropdownRef} className="category-wrap">
              <button
                type="button"
                onClick={() => setShowDropdown(!showDropdown)}
                className={`category-trigger ${showDropdown ? 'open' : ''} ${filters.category ? 'selected' : ''}`}
              >
                <span>{filters.category || 'Category'}</span>
                <FiChevronDown size={17} />
              </button>

              {showDropdown && createPortal(
                <div ref={categoryMenuRef} className="category-menu animate-slideDown" style={categoryMenuStyle}>
                  <CategoryOption
                    label="All Categories"
                    active={!filters.category}
                    onClick={() => selectCategory('')}
                  />

                  {categories.map((category) => (
                    <CategoryOption
                      key={category.CategoryID}
                      label={category.CategoryName}
                      active={filters.category === category.CategoryName}
                      onClick={() => selectCategory(category.CategoryName)}
                    />
                  ))}
                </div>,
                document.body
              )}
            </div>

            <button type="submit" className="btn-primary search-btn">
              <FiSearch size={16} />
              Search
            </button>
          </form>

          {isFiltered && (
            <button type="button" onClick={clearFilters} className="clear-btn">
              <FiX size={15} />
              Clear filters
            </button>
          )}
        </div>
      </section>

      <main className="container home-main">
        {topRated.length > 0 && (
          <section className="top-rated-section">
            <div className="collection-header">
              <div>
                <p className="section-kicker">Reader Favorites</p>
                <h2>Top Rated Books</h2>
                <p>The highest-loved books in the collection.</p>
              </div>
            </div>

            <div className="top-rated-grid">
              {topRated.map((book, index) => (
                <TopRatedCard
                  key={book.BookID}
                  book={book}
                  rank={index + 1}
                  onClick={() => navigate(`/books/${book.BookID}`)}
                />
              ))}
            </div>
          </section>
        )}

        <div className="collection-header">
          <div>
            <p className="section-kicker">Library Collection</p>
            <h2>Browse Collection</h2>
            <p>
              {loading
                ? 'Loading books...'
                : `${books.length} book${books.length === 1 ? '' : 's'} found`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="card empty-state">
            <p>Loading books...</p>
          </div>
        ) : books.length === 0 ? (
          <div className="card empty-state">
            <h3>No books found</h3>
            <p>Try a different title, author, or category.</p>
          </div>
        ) : (
          <div className="books-grid">
            {books.map((book) => (
              <BookCard
                key={book.BookID}
                book={book}
                onClick={() => navigate(`/books/${book.BookID}`)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="home-footer">
        <div className="container footer-inner">
          <div>
            <div className="footer-brand">
              <div className="footer-icon">
                <FiBookOpen size={18} />
              </div>
              <span>The Iconic Library</span>
            </div>

            <p>
              A refined digital library experience designed for discovery, borrowing,
              reservations, reviews, and thoughtful reading journeys.
            </p>
          </div>

          <div className="footer-credit">
            <p>Designed and developed by</p>
            <strong>The Iconic Library Team</strong>
            <span>Crafted with care by Shaheer, Laiba and Mina.</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

const homeStyles = `
.home-page {
  min-height: 100vh;
  background: var(--color-bg);
  overflow-x: hidden;
}

.home-navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 74px;
  background: rgba(250, 250, 248, 0.88);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(232, 230, 224, 0.86);
  z-index: 1000;
}

.home-navbar-inner {
  height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 28px;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
}

.home-brand {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 12px;
}

.home-brand-icon,
.footer-icon {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: linear-gradient(135deg, #1A1A1A 0%, #4A4238 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.18);
}

.home-brand span {
  font-family: var(--font-display);
  font-size: 21px;
  font-weight: 700;
  color: var(--color-text-primary);
  white-space: nowrap;
  text-shadow: 0 8px 28px rgba(26,26,26,0.14);
}

.home-navbar-actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.home-nav-btn {
  font-size: 14px;
}

.home-nav-btn svg {
  flex-shrink: 0;
}

.home-join-btn {
  padding: 9px 20px;
  font-size: 14px;
  box-shadow: 0 8px 22px rgba(0,0,0,0.13);
}

.home-user-menu {
  position: relative;
}

.home-user-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 42px;
  padding: 6px 13px 6px 6px;
  border: 1.5px solid var(--color-border);
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.72);
  color: var(--color-text-primary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-fast);
}

.home-user-button:hover,
.home-user-button.open {
  background: #fff;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
}

.home-user-button span {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  background: #1A1A1A;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
}

.home-user-dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 220px;
  overflow: hidden;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  z-index: 5000;
  padding: 7px;
}

.home-user-head {
  padding: 11px 11px 13px;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 6px;
}

.home-user-head strong {
  display: block;
  font-size: 14px;
  color: var(--color-text-primary);
}

.home-user-head small {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  color: var(--color-text-muted);
}

.home-user-link {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 10px 11px;
  border: none;
  border-radius: 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  text-align: left;
  transition: var(--transition-fast);
}

.home-user-link:hover {
  background: var(--color-bg-subtle);
  color: var(--color-text-primary);
}

.home-user-link.danger {
  color: var(--color-danger);
}

.home-user-link.danger:hover {
  background: var(--color-danger-bg);
}

.home-hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 152px;
  padding-bottom: 82px;
  text-align: center;
  background:
    radial-gradient(circle at 20% 10%, rgba(255,255,255,0.85), transparent 28%),
    radial-gradient(circle at 78% 22%, rgba(186,169,139,0.28), transparent 30%),
    linear-gradient(160deg, rgba(250,250,248,1) 0%, rgba(239,234,224,1) 100%);
  border-bottom: 1px solid var(--color-border);
  overflow: hidden;
  z-index: 5;
}


.home-hero::before {
  content: "";
  position: absolute;
  inset: -8% 0 0;
  background:
    radial-gradient(ellipse at 12% 22%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.09) 26%, rgba(255,255,255,0.025) 52%, transparent 78%),
    radial-gradient(ellipse at 42% 32%, rgba(255,255,255,0.17) 0%, rgba(255,255,255,0.075) 28%, rgba(244,205,121,0.025) 54%, transparent 80%),
    radial-gradient(ellipse at 82% 24%, rgba(244,205,121,0.08) 0%, rgba(255,255,255,0.07) 30%, rgba(255,255,255,0.02) 56%, transparent 82%),
    radial-gradient(ellipse at 24% 76%, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.045) 34%, transparent 76%),
    radial-gradient(ellipse at 76% 76%, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 34%, transparent 76%),
    linear-gradient(115deg, transparent 12%, rgba(255,255,255,0.22) 38%, transparent 66%),
    linear-gradient(240deg, transparent 18%, rgba(130,105,72,0.045) 48%, transparent 78%);
  background-size:
    150% 132%,
    138% 126%,
    146% 130%,
    140% 124%,
    142% 126%,
    100% 100%,
    100% 100%;
  background-position:
    -18% 2%,
    36% 8%,
    116% 4%,
    8% 82%,
    96% 78%,
    center,
    center;
  filter: blur(12px) saturate(1.02);
  transform: translateZ(0);
  animation: interstellarMistFlow 14s ease-in-out infinite alternate;
  -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 72%, transparent 100%);
  mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.96) 72%, transparent 100%);
  pointer-events: none;
  z-index: 1;
}

.home-hero::after {
  content: "";
  position: absolute;
  display: none;
  width: max(120vw, 120vh);
  aspect-ratio: 1;
  left: 50%;
  top: 50%;
  background:
    radial-gradient(circle at 50% 50%, rgba(255,255,255,0.58) 0%, rgba(255,255,255,0.3) 16%, rgba(255,255,255,0.1) 34%, transparent 62%),
    radial-gradient(circle at 50% 50%, rgba(244,205,121,0.24) 0%, rgba(255,255,255,0.12) 24%, transparent 58%),
    radial-gradient(circle at 50% 50%, rgba(157,196,255,0.2) 0%, rgba(255,255,255,0.1) 28%, transparent 64%);
  filter: blur(16px);
  opacity: 0.52;
  transform: translate(-50%, -50%) scale(0.12);
  transform-origin: center;
  animation: solarMistPulse 16s ease-in-out infinite;
  -webkit-mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.8) 45%, transparent 78%);
  mask-image: radial-gradient(circle at 50% 50%, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.8) 45%, transparent 78%);
  pointer-events: none;
  z-index: 1;
}

body.space-theme .home-hero::after {
  display: block;
}

body.space-theme .home-library-scene {
  display: none;
}

.solar-system {
  position: absolute;
  inset: 0;
  display: none;
  pointer-events: none;
  overflow: hidden;
  z-index: 2;
}

.home-library-scene {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: 2;
}


.library-cloud {
  position: absolute;
  width: 170px;
  height: 54px;
  border-radius: 999px;
  background: rgba(214, 235, 250, 0.64);
  box-shadow:
    44px -14px 0 rgba(224, 242, 252, 0.78),
    86px 2px 0 rgba(207, 230, 247, 0.54),
    0 14px 34px rgba(120, 160, 190, 0.08);
  filter: blur(0.2px);
  animation: cloudSail 30s linear infinite;
}

.cloud-one {
  top: 18%;
  left: 74%;
  --cloud-scale: 0.94;
}

.cloud-two {
  top: 28%;
  left: 92%;
  --cloud-scale: 0.68;
  animation-duration: 38s;
  animation-delay: -14s;
}

.cloud-three {
  top: 12%;
  left: 108%;
  --cloud-scale: 0.78;
  animation-duration: 44s;
  animation-delay: -24s;
}

.hero-floating-book {
  position: absolute;
  width: 42px;
  height: 30px;
  border-radius: 5px 9px 9px 5px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.48) 0 2px, transparent 2px 50%, rgba(255,255,255,0.4) 50% 52%, transparent 52%),
    linear-gradient(135deg, #C96D5E, #F3C978);
  box-shadow: 0 14px 30px rgba(92, 72, 48, 0.12);
  opacity: 0.78;
  animation: bookGlide 22s ease-in-out infinite;
}

.hero-book-one { left: -7%; top: 26%; animation-delay: -3s; }
.hero-book-two { left: -10%; top: 40%; width: 34px; height: 25px; background-color: #8DBB8B; animation-duration: 28s; animation-delay: -12s; }
.hero-book-three { left: -8%; top: 62%; width: 38px; height: 27px; background: linear-gradient(135deg, #7FA6D8, #E9D08C); animation-duration: 31s; animation-delay: -20s; }
.hero-book-four { left: -12%; top: 18%; width: 30px; height: 22px; background: linear-gradient(135deg, #B98BC7, #F0B77B); animation-duration: 34s; animation-delay: -25s; }

.reading-tree {
  position: absolute;
  right: -130px;
  bottom: -8px;
  width: 380px;
  height: 520px;
}

.tree-trunk {
  position: absolute;
  right: 122px;
  bottom: 0;
  width: 74px;
  height: 330px;
  border-radius: 48px 58px 18px 18px;
  background:
    linear-gradient(90deg, rgba(255,255,255,0.18), transparent 26%),
    linear-gradient(155deg, #A8774F, #5F3D2D);
  box-shadow: inset -16px 0 24px rgba(61, 38, 24, 0.16);
}

.tree-branch {
  position: absolute;
  height: 30px;
  border-radius: 999px;
  background: linear-gradient(135deg, #7A5136, #4E3225);
  transform-origin: right center;
}

.branch-one {
  width: 166px;
  right: 152px;
  bottom: 284px;
  transform: rotate(-24deg);
}

.branch-two {
  width: 132px;
  right: 102px;
  bottom: 238px;
  transform: rotate(24deg);
}

.tree-canopy {
  position: absolute;
  border-radius: 50%;
  background:
    radial-gradient(circle at 32% 26%, rgba(235,255,218,0.74), transparent 28%),
    linear-gradient(135deg, #B7D989, #6FA869);
  box-shadow:
    0 24px 70px rgba(93, 132, 77, 0.16),
    inset -20px -20px 36px rgba(54, 107, 72, 0.12);
}

.canopy-one {
  width: 260px;
  height: 230px;
  right: 68px;
  top: 20px;
}

.canopy-two {
  width: 220px;
  height: 210px;
  right: 188px;
  top: 104px;
  background:
    radial-gradient(circle at 30% 26%, rgba(242,255,225,0.68), transparent 26%),
    linear-gradient(135deg, #C6E6A0, #7AB072);
}

.canopy-three {
  width: 210px;
  height: 190px;
  right: -14px;
  top: 112px;
  background:
    radial-gradient(circle at 38% 24%, rgba(241,255,224,0.68), transparent 28%),
    linear-gradient(135deg, #AED67C, #5F9E65);
}

.reading-child {
  position: absolute;
  right: 146px;
  bottom: 38px;
  width: 90px;
  height: 122px;
}

.child-head {
  position: absolute;
  left: 28px;
  top: 0;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #D9A879;
  box-shadow: inset -6px -4px 0 rgba(138, 83, 55, 0.12);
}

.child-hair {
  position: absolute;
  left: 24px;
  top: -2px;
  width: 42px;
  height: 22px;
  border-radius: 22px 22px 12px 12px;
  background: #4B3429;
}

.child-body {
  position: absolute;
  left: 20px;
  top: 34px;
  width: 52px;
  height: 58px;
  border-radius: 22px 22px 18px 18px;
  background: linear-gradient(135deg, #8FB7D8, #587AA8);
}

.child-book {
  position: absolute;
  left: 10px;
  top: 62px;
  width: 72px;
  height: 42px;
  border-radius: 7px 7px 12px 12px;
  background:
    linear-gradient(90deg, #FFF9EB 0 48%, #E9D9B9 48% 52%, #FFF6E3 52%),
    linear-gradient(#fff, #f4ead5);
  box-shadow: 0 12px 22px rgba(72, 55, 36, 0.12);
  transform: rotate(-4deg);
}

.home-space-system {
  display: none;
}


.orbit {
  position: absolute;
  border: 1.5px solid rgba(26,26,26,0.09);
  border-radius: 50%;
  box-shadow: inset 0 0 40px rgba(255,255,255,0.28);
  animation: orbitSpin linear infinite;
}

.orbit-one {
  width: 380px;
  height: 380px;
  left: 5%;
  top: 74px;
  animation-duration: 22s;
}

.orbit-two {
  width: 500px;
  height: 500px;
  right: 5%;
  top: 34px;
  animation-duration: 34s;
  animation-direction: reverse;
}

.orbit-three {
  width: 290px;
  height: 290px;
  left: 47%;
  bottom: -122px;
  animation-duration: 28s;
}

.orbit-four {
  width: 230px;
  height: 230px;
  left: 18%;
  bottom: -86px;
  animation-duration: 18s;
  animation-direction: reverse;
}

.planet {
  position: absolute;
  display: block;
  border-radius: 999px;
  box-shadow:
    0 18px 42px rgba(0,0,0,0.18),
    inset 0 1px 0 rgba(255,255,255,0.72);
}

.planet-one {
  width: 22px;
  height: 22px;
  top: 30px;
  left: 76px;
  background: linear-gradient(135deg, #1A1A1A, #8B7A62);
  opacity: 0.34;
}

.planet-two {
  width: 34px;
  height: 34px;
  right: 42px;
  top: 134px;
  background: linear-gradient(135deg, #B8A889, #F8F6F0);
  opacity: 0.58;
}

.planet-three {
  width: 18px;
  height: 18px;
  left: 34px;
  bottom: 60px;
  background: linear-gradient(135deg, #3A3530, #A79A83);
  opacity: 0.38;
}

.planet-four {
  width: 26px;
  height: 26px;
  right: 22px;
  bottom: 40px;
  background: linear-gradient(135deg, #D5CAB5, #6B5C49);
  opacity: 0.46;
}

.planet-five {
  width: 12px;
  height: 12px;
  right: 70px;
  bottom: 42px;
  background: linear-gradient(135deg, #E8E1D2, #1A1A1A);
  opacity: 0.42;
}

.planet-six {
  width: 15px;
  height: 15px;
  left: 48px;
  top: 40px;
  background: linear-gradient(135deg, #FFFFFF, #9A8B73);
  opacity: 0.55;
}

.hero-shelf-lines {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 18px;
  height: 90px;
  background:
    linear-gradient(to bottom, transparent, rgba(26,26,26,0.035)),
    repeating-linear-gradient(
      to bottom,
      transparent 0,
      transparent 28px,
      rgba(26,26,26,0.06) 29px,
      transparent 30px
    );
  opacity: 0.75;
  z-index: 1;
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 6;
}

.hero-kicker,
.section-kicker {
  margin-bottom: 14px;
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1.8px;
}

.hero-title {
  max-width: 760px;
  margin: 0 auto 16px;
  font-size: clamp(2.4rem, 5vw, 4.6rem);
  line-height: 1.03;
  color: var(--color-text-primary);
  text-shadow:
    0 2px 0 rgba(255,255,255,0.9),
    0 20px 55px rgba(26,26,26,0.18);
}

.hero-subtitle {
  max-width: 620px;
  margin: 0 auto 40px;
  color: var(--color-text-secondary);
  font-size: 16px;
}

.home-search {
  position: relative;
  z-index: 20;
  max-width: 880px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.2fr 1.2fr 1fr auto;
  gap: 8px;
  align-items: center;
  background: rgba(255,255,255,0.84);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 24px;
  padding: 10px;
  box-shadow:
    0 28px 80px rgba(0,0,0,0.13),
    0 6px 18px rgba(0,0,0,0.06),
    inset 0 1px 0 rgba(255,255,255,0.9);
  backdrop-filter: blur(18px);
}

.home-search-input,
.category-trigger {
  height: 50px;
  width: 100%;
  border: 1.5px solid transparent;
  outline: none;
  background: var(--color-bg);
  color: var(--color-text-primary);
  border-radius: 16px;
  padding: 0 16px;
  font-family: var(--font-body);
  font-size: 14px;
  transition: var(--transition-fast);
}

.home-search-input:focus,
.category-trigger.open {
  background: #fff;
  border-color: var(--color-border-hover);
  box-shadow: 0 0 0 4px rgba(26,26,26,0.055);
}

.category-wrap {
  position: relative;
  z-index: 60;
}

.category-trigger {
  cursor: pointer;
  color: var(--color-text-muted);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.category-trigger.selected {
  color: var(--color-text-primary);
}

.category-trigger span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.category-trigger.open svg {
  transform: rotate(180deg);
}

.category-trigger svg {
  flex-shrink: 0;
  transition: var(--transition-fast);
}

.category-menu {
  position: absolute;
  min-width: 240px;
  max-height: 286px;
  overflow-y: auto;
  background: rgba(255,255,255,0.98);
  border: 1px solid var(--color-border);
  border-radius: 18px;
  box-shadow: 0 24px 70px rgba(0,0,0,0.16);
  padding: 8px;
  z-index: 10001;
  text-align: left;
}

.category-option {
  width: 100%;
  border: none;
  border-radius: 12px;
  padding: 11px 12px;
  background: transparent;
  color: var(--color-text-secondary);
  font-family: var(--font-body);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: var(--transition-fast);
}

.category-option.hovered {
  background: var(--color-bg-subtle);
}

.category-option.active {
  background: var(--color-accent);
  color: #fff;
  font-weight: 700;
}

.selected-label {
  font-size: 11px;
  opacity: 0.8;
}

.search-btn {
  height: 50px;
  border-radius: 16px;
  padding: 0 24px;
  justify-content: center;
  box-shadow: 0 10px 26px rgba(0,0,0,0.15);
}

.clear-btn {
  margin-top: 18px;
  border: none;
  background: rgba(255,255,255,0.42);
  color: var(--color-text-muted);
  font-family: var(--font-body);
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: var(--radius-pill);
}

.clear-btn:hover {
  color: var(--color-text-primary);
  background: rgba(255,255,255,0.72);
}

.home-main {
  position: relative;
  z-index: 1;
  padding-top: 46px;
  padding-bottom: 70px;
}

.top-rated-section {
  margin-bottom: 38px;
}

.collection-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.collection-header h2 {
  font-size: 1.9rem;
  margin-bottom: 4px;
  text-shadow: 0 12px 32px rgba(26,26,26,0.1);
}

.collection-header p {
  font-size: 14px;
}

.top-rated-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 14px;
}

.top-rated-card {
  position: relative;
  min-height: 132px;
  overflow: hidden;
  text-align: left;
  cursor: pointer;
  display: grid;
  grid-template-columns: 58px 1fr;
  gap: 14px;
  align-items: center;
  padding: 16px;
  background:
    radial-gradient(circle at 85% 10%, rgba(184,168,137,0.22), transparent 34%),
    rgba(255,255,255,0.82);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 18px;
  box-shadow: 0 14px 34px rgba(0,0,0,0.075);
  transition: var(--transition-normal);
  font-family: var(--font-body);
}

.top-rated-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 44px rgba(0,0,0,0.11);
}

.top-rated-rank {
  position: absolute;
  top: 10px;
  right: 13px;
  font-family: var(--font-display);
  font-size: 22px;
  color: rgba(26,26,26,0.1);
  font-weight: 700;
}

.top-rated-cover {
  width: 58px;
  height: 82px;
  border-radius: 13px;
  background: linear-gradient(145deg, #1A1A1A, #6B5C49);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 14px 26px rgba(0,0,0,0.14);
}

.top-rated-info {
  min-width: 0;
}

.top-rated-label {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 7px;
  color: var(--color-warning);
  font-size: 10px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.9px;
}

.top-rated-info h3 {
  margin-bottom: 7px;
  font-size: 1rem;
  color: var(--color-text-primary);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 22px;
}

.empty-state {
  text-align: center;
  padding: 60px;
}

.empty-state h3 {
  margin-bottom: 8px;
}

.home-footer {
  position: relative;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.35), rgba(26,26,26,0.035)),
    var(--color-bg-subtle);
  border-top: 1px solid var(--color-border);
  padding: 42px 0;
  overflow: hidden;
}

.home-footer::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: linear-gradient(90deg, rgba(26,26,26,0.045) 1px, transparent 1px);
  background-size: 96px 100%;
  opacity: 0.42;
}

.footer-inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 28px;
  align-items: center;
}

.footer-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
  font-family: var(--font-display);
  font-size: 19px;
  font-weight: 700;
}

.footer-icon {
  width: 34px;
  height: 34px;
  border-radius: 10px;
}

.footer-inner p {
  max-width: 620px;
  font-size: 14px;
}

.footer-credit {
  text-align: right;
  padding: 18px 20px;
  background: rgba(255,255,255,0.55);
  border: 1px solid rgba(232,230,224,0.95);
  border-radius: 20px;
  box-shadow: 0 16px 42px rgba(0,0,0,0.07);
}

.footer-credit p {
  margin-bottom: 4px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: var(--color-text-muted);
}

.footer-credit strong {
  display: block;
  font-family: var(--font-display);
  font-size: 19px;
  color: var(--color-text-primary);
  line-height: 1.35;
  margin-bottom: 6px;
}

.footer-credit span {
  display: block;
  font-size: 13px;
  color: var(--color-text-secondary);
}

@keyframes heroLight {
  0% {
    transform: translate3d(-3%, -2%, 0) rotate(0deg);
  }
  100% {
    transform: translate3d(3%, 2%, 0) rotate(3deg);
  }
}

@keyframes interstellarMistFlow {
  0% {
    background-position:
      -12% 0%,
      44% 8%,
      108% 4%,
      52% 72%,
      96% 78%,
      center,
      center;
    opacity: 0.32;
  }
  50% {
    background-position:
      8% 6%,
      34% 18%,
      84% 12%,
      62% 62%,
      82% 68%,
      center,
      center;
    opacity: 0.42;
  }
  100% {
    background-position:
      22% 2%,
      18% 26%,
      68% 8%,
      76% 58%,
      66% 72%,
      center,
      center;
    opacity: 0.34;
  }
}

@keyframes solarMistPulse {
  0% {
    transform: translate(-50%, -50%) scale(0.12);
    opacity: 0.18;
  }
  32% {
    transform: translate(-50%, -50%) scale(0.92);
    opacity: 0.54;
  }
  58% {
    transform: translate(-50%, -50%) scale(0.32);
    opacity: 0.36;
  }
  78% {
    transform: translate(-50%, -50%) scale(1.1);
    opacity: 0.42;
  }
  100% {
    transform: translate(-50%, -50%) scale(0.12);
    opacity: 0.18;
  }
}

@keyframes orbitSpin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes cloudSail {
  from { transform: translateX(0) scale(var(--cloud-scale, 1)); }
  to { transform: translateX(-145vw) scale(var(--cloud-scale, 1)); }
}

@keyframes bookGlide {
  0% { transform: translate3d(0, 0, 0) rotate(-8deg); opacity: 0; }
  14% { opacity: 0.82; }
  44% { transform: translate3d(46vw, -24px, 0) rotate(5deg); opacity: 0.78; }
  72% { transform: translate3d(86vw, 22px, 0) rotate(-4deg); opacity: 0.66; }
  100% { transform: translate3d(124vw, 6px, 0) rotate(12deg); opacity: 0; }
}



@keyframes canopyBreathe {
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(-4px, -2px, 0) scale(1.018); }
}

@keyframes leafFlutter {
  from { transform: rotate(var(--leaf-rotate, -18deg)) translate3d(0, 0, 0); }
  to { transform: rotate(calc(var(--leaf-rotate, -18deg) + 8deg)) translate3d(2px, -2px, 0); }
}

@keyframes lowerBookDrift {
  0% { transform: translate3d(0, 0, 0) rotate(-11deg); opacity: 0; }
  10% { opacity: 0.26; }
  36% { transform: translate3d(42vw, -32px, 0) rotate(8deg); opacity: 0.34; }
  64% { transform: translate3d(78vw, 28px, 0) rotate(-5deg); opacity: 0.28; }
  90% { opacity: 0.2; }
  100% { transform: translate3d(128vw, -18px, 0) rotate(13deg); opacity: 0; }
}


@media (max-width: 900px) {
  .home-search,
  .top-rated-grid {
    grid-template-columns: 1fr;
  }

  .hero-book-stack {
    right: -80px;
    opacity: 0.34;
    transform: scale(0.78) rotate(-4deg);
  }

  .academic-ruler,
  .academic-compass {
    opacity: 0.2;
  }

  .search-btn {
    width: 100%;
  }

  .footer-inner {
    grid-template-columns: 1fr;
  }

  .footer-credit {
    text-align: left;
  }
}

@media (max-width: 700px) {
  .home-navbar {
    height: 94px;
  }

  .home-navbar-inner {
    justify-content: center;
    align-items: flex-end;
    padding-bottom: 10px;
  }

  .home-brand {
    top: 10px;
  }

  .home-brand span {
    font-size: 18px;
  }

  .home-navbar-actions {
    gap: 6px;
    max-width: 100%;
    overflow-x: auto;
  }

  .home-nav-btn,
  .home-join-btn,
  .home-user-button {
    padding: 7px 12px;
    font-size: 13px;
    white-space: nowrap;
  }

  .home-user-button span {
    width: 26px;
    height: 26px;
  }

  .home-hero {
    padding-top: 150px;
  }

  .hero-title {
    font-size: 2.35rem;
  }

  .academic-object {
    opacity: 0.18;
  }

  .orbit {
    opacity: 0.5;
  }

  .orbit-one {
    left: -150px;
  }

  .orbit-two {
    right: -250px;
  }

  .orbit-three,
  .orbit-four {
    display: none;
  }
}
`;

export default Home;


