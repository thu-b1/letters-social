import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete
}) {
  console.log("Render NewsFeed");

  // Theo dõi vòng đời Mount / Unmount của NewsFeed (Buổi 5)
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

  // Bài 1 (Buổi 7): Dùng if trước return khi bảng tin trống
  if (posts.length === 0) {
    return (
      <p className="empty-feed">
        Chưa có bài viết nào. Hãy đăng bài đầu tiên!
      </p>
    );
  }

  return (
    <section className="feed news-feed">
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
    </section>
  );
}

export default NewsFeed;
