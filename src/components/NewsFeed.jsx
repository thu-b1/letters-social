import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  totalCount,
  searchQuery,
  onlySaved,
  onClearFilters,
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete
}) {
  console.log("Render NewsFeed");

  // Theo dõi vòng đời Mount / Unmount của NewsFeed (yêu cầu trọng tâm Buổi 5)
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  const hasFilter = Boolean(searchQuery.trim()) || onlySaved;

  return (
    <section className="feed">
      <div className="feed-header">
        <h2>
          Bảng tin ({posts.length}
          {posts.length !== totalCount ? `/${totalCount}` : ""} bài viết)
        </h2>

        {hasFilter && (
          <button type="button" className="reset-filter-btn" onClick={onClearFilters}>
            Xem tất cả
          </button>
        )}
      </div>

      {posts.length === 0 ? (
        <div className="empty-state">
          <h3>Không tìm thấy bài viết nào</h3>
          <p>Hãy thử từ khóa khác hoặc quay lại toàn bộ bảng tin.</p>
          <button type="button" className="fb-primary-btn" onClick={onClearFilters}>
            Quay lại bảng tin
          </button>
        </div>
      ) : (
        <div className="feed-list">
          {posts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onLike={onLike}
              onReact={onReact}
              onAddComment={onAddComment}
              onToggleSave={onToggleSave}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default NewsFeed;
