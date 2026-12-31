function Header({
  currentUser,
  currentView,
  searchQuery,
  onSearchChange,
  onGoHome,
  onOpenProfile,
  showFeed,
  onToggleFeed
}) {
  function handleSubmit(e) {
    e.preventDefault();
    onSearchChange(searchQuery);
  }

  return (
    <header className="fb-navbar">
      {/* Trái: Logo chữ T + Ô tìm kiếm */}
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
              <rect x="13" y="13" width="22" height="5.8" rx="2.9" fill="#FFFFFF" />
              <rect x="21.1" y="13" width="5.8" height="23" rx="2.9" fill="#FFFFFF" />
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
              placeholder="Tìm"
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

      {/* Phải: Nút Ẩn/Hiện bảng tin + Avatar cá nhân */}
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
      </div>
    </header>
  );
}

export default Header;
