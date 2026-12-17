function MenuDrawer({
  isOpen,
  onClose,
  currentUser,
  darkMode,
  onToggleDark,
  showFeed,
  onToggleFeed,
  savedCount,
  onGoHome,
  onOpenSaved,
  onOpenProfile,
  onEditProfile,
  onStartNewPost,
  onResetData
}) {
  if (!isOpen) return null;

  return (
    <div className="fb-menu-overlay" onClick={onClose}>
      <aside className="fb-mega-menu" onClick={e => e.stopPropagation()}>
        <div className="mega-menu-header">
          <h2>Menu tổng hợp</h2>
          <button type="button" className="fb-close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Lối đi tới Trang cá nhân */}
        <button
          type="button"
          className="mega-profile-card"
          onClick={() => {
            onOpenProfile();
            onClose();
          }}
        >
          <div className="fb-user-avatar lg">
            {currentUser.avatarUrl ? (
              <img src={currentUser.avatarUrl} alt={currentUser.name} className="avatar-img-fill" />
            ) : (
              currentUser.initials
            )}
          </div>
          <div>
            <strong>{currentUser.name}</strong>
            <span>Xem trang cá nhân của bạn →</span>
          </div>
        </button>

        {/* Lối tắt tính năng */}
        <div className="mega-section">
          <h3 className="mega-section-title">Lối tắt tính năng</h3>
          <div className="mega-grid">
            <button
              type="button"
              className="mega-tile"
              onClick={() => {
                onGoHome();
                onClose();
              }}
            >
              <span>🏠</span>
              <strong>Bảng tin chính</strong>
            </button>

            <button
              type="button"
              className="mega-tile"
              onClick={() => {
                onStartNewPost();
                onClose();
              }}
            >
              <span>✍️</span>
              <strong>Đăng bài mới</strong>
            </button>

            <button
              type="button"
              className="mega-tile"
              onClick={() => {
                onOpenSaved();
                onClose();
              }}
            >
              <span>🔖</span>
              <strong>Đã lưu ({savedCount})</strong>
            </button>

            <button
              type="button"
              className="mega-tile"
              onClick={() => {
                onToggleFeed();
                onClose();
              }}
            >
              <span>{showFeed ? "🙈" : "👁️"}</span>
              <strong>{showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}</strong>
            </button>
          </div>
        </div>

        {/* Công cụ quản lý tài khoản */}
        <div className="mega-section">
          <h3 className="mega-section-title">Quản lý tài khoản & Cài đặt</h3>
          <div className="mega-tool-list">
            <button
              type="button"
              className="mega-tool-btn"
              onClick={() => {
                onEditProfile();
                onClose();
              }}
            >
              <span>⚙️ Chỉnh sửa tên & tiểu sử tài khoản</span>
              <span>›</span>
            </button>

            <button type="button" className="mega-tool-btn" onClick={onToggleDark}>
              <span>{darkMode ? "☀️ Chuyển giao diện Sáng" : "🌙 Chuyển giao diện Tối"}</span>
              <strong>{darkMode ? "Bật" : "Tắt"}</strong>
            </button>

            <button
              type="button"
              className="mega-tool-btn"
              onClick={() => {
                onResetData();
                onClose();
              }}
            >
              <span>🔄 Khôi phục dữ liệu mặc định</span>
              <span>›</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MenuDrawer;
