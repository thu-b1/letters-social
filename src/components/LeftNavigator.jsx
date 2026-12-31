import { NavLink } from "react-router-dom";

function LeftNavigator({
  currentUser,
  postsCount,
  activeAccountName,
  pathname,
  viewedAccountName,
  onlySaved,
  showFeed,
  darkMode,
  savedCount,
  onGoFeed,
  onOpenSaved,
  onToggleFeed,
  onOpenMyHome,
  onEditProfile,
  onToggleDark,
  onResetData
}) {
  const isViewingMyHome =
    pathname === "/profile" && viewedAccountName === activeAccountName;

  return (
    <aside className="left-navigator" aria-label="Menu tổng hợp bên trái">
      {/* Thẻ tài khoản cá nhân của mình */}
      <button
        type="button"
        className={`left-profile-shortcut ${isViewingMyHome ? "active" : ""}`}
        onClick={onOpenMyHome}
      >
        <div className="fb-user-avatar lg">
          {currentUser.avatarUrl ? (
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="avatar-img-fill"
            />
          ) : (
            currentUser.initials
          )}
        </div>
        <div className="left-profile-meta">
          <strong>{currentUser.name}</strong>
          <span>Xem trang cá nhân của bạn →</span>
        </div>
      </button>

      {/* Lối tắt điều hướng SPA & tính năng tổng hợp */}
      <div className="nav-card">
        <div className="nav-card-header">
          <span className="nav-section-label">LỐI TẮT TÍNH NĂNG</span>
        </div>
        <ul className="nav-menu-list">
          <li>
            <button
              type="button"
              className={`nav-menu-btn ${
                pathname === "/" && !onlySaved ? "active" : ""
              }`}
              onClick={onGoFeed}
            >
              <span className="nav-ico">🏠</span>
              <span className="nav-text">Bảng tin chung</span>
              <span className="nav-pill-count">{postsCount}</span>
            </button>
          </li>

          <li>
            <NavLink
              to="/create"
              className={({ isActive }) =>
                `nav-menu-btn nav-router-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-ico">✍️</span>
              <span className="nav-text">Đăng bài mới</span>
            </NavLink>
          </li>

          <li>
            <button
              type="button"
              className={`nav-menu-btn ${
                pathname === "/" && onlySaved ? "active" : ""
              }`}
              onClick={onOpenSaved}
            >
              <span className="nav-ico">🔖</span>
              <span className="nav-text">Bài viết đã lưu</span>
              {savedCount > 0 && (
                <span className="nav-pill-count">{savedCount}</span>
              )}
            </button>
          </li>

          <li>
            <NavLink
              to="/map"
              className={({ isActive }) =>
                `nav-menu-btn nav-router-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-ico">🗺️</span>
              <span className="nav-text">Bản đồ cộng đồng</span>
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `nav-menu-btn nav-router-item ${isActive ? "active" : ""}`
              }
            >
              <span className="nav-ico">👩‍💻</span>
              <span className="nav-text">Nhà phát triển</span>
            </NavLink>
          </li>

          <li>
            <button
              type="button"
              className={`nav-menu-btn ${!showFeed ? "active" : ""}`}
              onClick={onToggleFeed}
            >
              <span className="nav-ico">{showFeed ? "🙈" : "👁️"}</span>
              <span className="nav-text">
                {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
              </span>
            </button>
          </li>
        </ul>
      </div>

      {/* Quản lý tài khoản & Cài đặt */}
      <div className="nav-card">
        <div className="nav-card-header">
          <span className="nav-section-label">QUẢN LÝ TÀI KHOẢN & CÀI ĐẶT</span>
        </div>
        <div className="mega-tool-list">
          <button
            type="button"
            className="mega-tool-btn"
            onClick={onEditProfile}
          >
            <span>⚙️ Chỉnh sửa tên & tiểu sử</span>
            <span>›</span>
          </button>

          <button
            type="button"
            className="mega-tool-btn"
            onClick={onToggleDark}
          >
            <span>
              {darkMode ? "☀️ Giao diện Sáng" : "🌙 Chuyển giao diện Tối"}
            </span>
            <strong>{darkMode ? "Bật" : "Tắt"}</strong>
          </button>

          <button
            type="button"
            className="mega-tool-btn"
            onClick={onResetData}
          >
            <span>🔄 Khôi phục dữ liệu mặc định</span>
            <span>›</span>
          </button>
        </div>
      </div>
    </aside>
  );
}

export default LeftNavigator;
