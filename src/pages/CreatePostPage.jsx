import { Link } from "react-router-dom";
import CreatePostBox from "../components/CreatePostBox";

export default function CreatePostPage({
  currentUser,
  attachedLocation,
  onSelectLocation,
  onClearAttachedLocation,
  onOpenProfile,
  onAddPost,
  sending,
  sendError
}) {
  const placeLabel = attachedLocation
    ? attachedLocation.name || attachedLocation.address || "TP. Hồ Chí Minh"
    : "";

  return (
    <section className="spa-page-section">
      <div className="spa-page-header-card">
        <div>
          <h2>✍️ Đăng bài mới</h2>
          <p>
            Tạo bài viết mới kèm ảnh hoặc vị trí Check-in. Sau khi đăng thành công,
            ứng dụng tự chuyển về Trang chủ (<code>/</code>) mà không mất State.
          </p>
        </div>
        <Link to="/" className="spa-back-link">
          ← Về Trang chủ
        </Link>
      </div>

      {attachedLocation ? (
        <div className="spa-location-carry-banner" role="status">
          <span>
            ✅ Vị trí đã chọn từ Bản đồ đang được gắn sẵn vào bài viết mới:{" "}
            <strong>📍 {placeLabel}</strong>
          </span>
          <Link to="/map" className="spa-inline-link">
            Đổi trên trang Bản đồ →
          </Link>
        </div>
      ) : (
        <div className="spa-location-hint-banner">
          <span>
            💡 Bạn có thể bấm nút <strong>📍 Check in</strong> ngay bên dưới hoặc chọn
            trước từ trang <Link to="/map">🗺️ Bản đồ (/map)</Link>.
          </span>
        </div>
      )}

      {sending && (
        <p className="api-banner sending" role="status">
          Đang gửi bài viết lên REST API...
        </p>
      )}
      {sendError && (
        <p className="api-banner error" role="alert">
          {sendError}
        </p>
      )}

      <CreatePostBox
        currentUser={currentUser}
        attachedLocation={attachedLocation}
        onSelectLocation={onSelectLocation}
        onClearAttachedLocation={onClearAttachedLocation}
        onOpenProfile={onOpenProfile}
        onCreatePost={onAddPost}
        sending={sending}
      />
    </section>
  );
}
