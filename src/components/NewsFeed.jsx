import { useEffect } from "react";
import PostCard from "./PostCard";

function NewsFeed({
  posts,
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete,
  onOpenAuthorHome
}) {
  console.log("Render NewsFeed");

  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);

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
            onOpenAuthorHome={onOpenAuthorHome}
          />
        ))}
      </div>
    </section>
  );
}

export default NewsFeed;
