import { Link } from "react-router-dom";
import CreatePostBox from "../components/CreatePostBox";
import MapView from "../components/MapView";
import NewsFeed from "../components/NewsFeed";
import { matchViQuery } from "../utils/search";

export default function HomePage({
  posts,
  userProfile,
  topic,
  setTopic,
  likedOnly,
  setLikedOnly,
  onlySaved,
  searchQuery,
  hasActiveFilter,
  onResetFilters,
  showFeed,
  setShowFeed,
  showForm,
  setShowForm,
  showMap,
  setShowMap,
  selectedLocation,
  setSelectedLocation,
  attachedLocation,
  setAttachedLocation,
  onUseLocationForPost,
  loading,
  reloading,
  error,
  onReloadApi,
  sending,
  sendError,
  setSendError,
  onCreatePost,
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete,
  onOpenAuthorHome,
  onOpenMyProfile
}) {
  const filteredPosts = posts.filter(post => {
    const matchTopic = topic === "Tất cả" || post.topic === topic;
    const matchLiked = !likedOnly || post.liked;
    const matchSaved = !onlySaved || post.saved;
    const matchSearch =
      !searchQuery.trim() ||
      matchViQuery(
        `${post.author} ${post.content} ${post.topic || ""}`,
        searchQuery
      );
    return matchTopic && matchLiked && matchSaved && matchSearch;
  });

  const apiPostsCount = posts.filter(p => String(p.id).startsWith("api-")).length;
  const localPostsCount = posts.length - apiPostsCount;

  return (
    <main className="right-feed-column">
      {/* Toolbar: Đăng bài, Bản đồ nhanh, Tải lại API & Thống kê nguồn */}
      <div className="form-toggle-bar api-top-row">
        <div className="top-action-btns">
          <button
            type="button"
            className={`toggle-form-btn ${showForm ? "open" : ""}`}
            onClick={() => {
              setShowForm(v => !v);
              setSendError("");
            }}
          >
            {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
          </button>

          <Link to="/create" className="spa-route-btn">
            ✍️ Mở trang Đăng bài
          </Link>

          <button
            type="button"
            className={`map-toggle-btn ${showMap ? "active" : ""}`}
            onClick={() => setShowMap(v => !v)}
          >
            {showMap ? "Ẩn bản đồ" : "Hiện bản đồ"}
          </button>

          <button
            type="button"
            className="reload-api-btn"
            disabled={loading || reloading}
            onClick={onReloadApi}
          >
            {reloading ? "⏳ Đang tải lại..." : "🔄 Tải lại từ API"}
          </button>
        </div>

        <div className="source-stats-row">
          {localPostsCount > 0 && (
            <span className="source-chip local">📌 Cục bộ: {localPostsCount}</span>
          )}
          {apiPostsCount > 0 && (
            <span className="source-chip api">🌐 API: {apiPostsCount}</span>
          )}
        </div>
      </div>

      {showMap && (
        <section className="map-panel">
          <h2>Bản đồ cộng đồng Letters Social Mini</h2>
          <MapView onLocationChange={setSelectedLocation} />
          {selectedLocation ? (
            <div className="selected-loc-bar">
              <p>
                📍 Đã chọn:{" "}
                <strong>
                  {selectedLocation.name ||
                    selectedLocation.address ||
                    "TP. Hồ Chí Minh"}
                </strong>
              </p>
              <button
                type="button"
                className="use-location-btn"
                onClick={() => onUseLocationForPost(selectedLocation)}
              >
                📍 Check-in vị trí này khi đăng bài
              </button>
            </div>
          ) : (
            <p className="map-hint-line">
              Tìm địa điểm hoặc nhấn trực tiếp vào bản đồ để chọn vị trí Check-in.
            </p>
          )}
        </section>
      )}

      {showForm && (
        <div className="form-api-wrapper">
          {sending && (
            <p className="api-banner sending" role="status">
              Đang gửi bài viết...
            </p>
          )}
          {sendError && (
            <p className="api-banner error" role="alert">
              {sendError}
            </p>
          )}
          <CreatePostBox
            currentUser={userProfile}
            attachedLocation={attachedLocation}
            onSelectLocation={setAttachedLocation}
            onClearAttachedLocation={() => setAttachedLocation(null)}
            onOpenProfile={onOpenMyProfile}
            onCreatePost={onCreatePost}
            sending={sending}
          />
        </div>
      )}

      {/* Thanh lọc Chủ đề, Lọc bài đã thích, Bộ đếm X/Y & Xóa bộ lọc */}
      <section className="filter-toolbar">
        <div className="filter-controls">
          <div className="topic-select-group">
            <label htmlFor="topic-filter">Chủ đề: </label>
            <select
              id="topic-filter"
              value={topic}
              onChange={e => setTopic(e.target.value)}
            >
              <option>Tất cả</option>
              <option>Học tập</option>
              <option>Công nghệ</option>
              <option>Chia sẻ</option>
            </select>
          </div>

          <label className="liked-checkbox-label">
            <input
              type="checkbox"
              checked={likedOnly}
              onChange={e => setLikedOnly(e.target.checked)}
            />
            Chỉ xem bài đã thích
          </label>
        </div>

        <div className="filter-summary">
          <span className="filter-count-text">
            Đang hiển thị {filteredPosts.length}/{posts.length} bài viết
          </span>

          {hasActiveFilter && (
            <button
              type="button"
              className="reset-filter-btn"
              onClick={onResetFilters}
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      </section>

      {(loading || reloading) && (
        <p className="api-banner loading" role="status">
          {reloading
            ? "Đang tải lại bài viết từ API..."
            : "Đang tải bài viết từ API..."}
        </p>
      )}
      {error && (
        <p className="api-banner error" role="alert">
          {error}. Vẫn dùng dữ liệu mẫu.
        </p>
      )}

      {showFeed ? (
        <NewsFeed
          posts={filteredPosts}
          onLike={onLike}
          onReact={onReact}
          onAddComment={onAddComment}
          onToggleSave={onToggleSave}
          onDelete={onDelete}
          onOpenAuthorHome={onOpenAuthorHome}
        />
      ) : (
        <div className="empty-state">
          <h3>Bảng tin đang tạm ẩn</h3>
          <p>Component NewsFeed đã được unmount (kiểm tra F12 Console).</p>
          <button
            type="button"
            className="fb-primary-btn"
            onClick={() => setShowFeed(true)}
          >
            Hiện bảng tin
          </button>
        </div>
      )}
    </main>
  );
}
