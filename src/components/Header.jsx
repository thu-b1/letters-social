function Header({
  currentUser,
  currentView,
  onlySaved,
  searchQuery,
  onSearchChange,
  onGoHome,
  onOpenSaved,
  onOpenProfile,
  showFeed,
  onToggleFeed,
  menuOpen,
  onToggleMenu
}) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearchChange(searchQuery);
  }

  return (
    <header className="fb-navbar">
      {/* Trái: Logo máy bay giấy + Ô tìm kiếm không dấu */}
      <div className="fb-nav-left">
        <button
          type="button"
          className="ls-brand-btn"
          onClick={() => {
            onSearchChange("");
            onGoHome();
          }}
          title="Về Trang chủ"
        >
          <div className="ls-logo-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="lsGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="52%" stopColor="#7C3AED" />
                  <stop offset="100%" stopColor="#EC4899" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#lsGrad)" />
              <path
                d="M36.8 12.4L11.4 22.3C10.3 22.7 10.35 24.28 11.48 24.6L20.3 27.15L29.8 18.4L22.9 28.95L25.4 36.7C25.76 37.82 27.32 37.85 27.73 36.75L37.95 13.72C38.33 12.86 37.67 12.06 36.8 12.4Z"
                fill="#FFFFFF"
              />
              <path
                d="M15.5 11.5L16.35 13.65L18.5 14.5L16.35 15.35L15.5 17.5L14.65 15.35L12.5 14.5L14.65 13.65L15.5 11.5Z"
                fill="#FDE047"
              />
            </svg>
          </div>
          <div className="fb-brand-text">
            <h1>
              Letters <span>Social</span>
            </h1>
          </div>
        </button>

        <form className="fb-search-form" onSubmit={handleSubmit}>
          <div className="fb-search-box">
            <span className="fb-search-icon">🔍</span>
            <input
              type="text"
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
              placeholder="Tìm tên (không dấu vẫn ra) hoặc nội dung..."
            />
            {searchQuery && (
              <button
                type="button"
                className="fb-search-clear"
                onClick={() => onSearchChange("")}
              >
                ✕
              </button>
            )}
          </div>
          <button type="submit" className="fb-search-btn">
            Tìm kiếm
          </button>
        </form>
      </div>

      {/* Giữa: 3 Tab điều hướng chính */}
      <nav className="fb-nav-center">
        <button
          type="button"
          className={`fb-nav-tab ${
            currentView === "feed" && !onlySaved ? "active" : ""
          }`}
          onClick={onGoHome}
        >
          🏠 Trang chủ
        </button>
        <button
          type="button"
          className={`fb-nav-tab ${
            currentView === "feed" && onlySaved ? "active" : ""
          }`}
          onClick={onOpenSaved}
        >
          🔖 Đã lưu
        </button>
        <button
          type="button"
          className={`fb-nav-tab ${currentView === "profile" ? "active" : ""}`}
          onClick={onOpenProfile}
        >
          👤 Cá nhân
        </button>
      </nav>

      {/* Phải: Nút Ẩn/Hiện bảng tin + Avatar cá nhân + Nút Menu 3 gạch */}
      <div className="fb-nav-right">
        {currentView === "feed" && (
          <button
            type="button"
            className={`fb-action-pill ${showFeed ? "" : "is-hidden"}`}
            onClick={onToggleFeed}
          >
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        )}

        <button
          type="button"
          className={`fb-user-chip-btn ${currentView === "profile" ? "active" : ""}`}
          onClick={onOpenProfile}
          title="Vào Trang cá nhân"
        >
          <div className="fb-user-avatar">
            {currentUser.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="avatar-img-fill" />
            ) : (
              currentUser.initials
            )}
          </div>
          <span>{currentUser.name}</span>
        </button>

        <button
          type="button"
          className={`fb-hamburger-btn ${menuOpen ? "active" : ""}`}
          onClick={onToggleMenu}
          title="Menu lối tắt & Quản lý tài khoản"
        >
          <span className="hamburger-bars">
            <i />
            <i />
            <i />
          </span>
        </button>
      </div>
    </header>
  );
}

export default Header;
