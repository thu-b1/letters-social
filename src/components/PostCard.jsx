const AVATAR_COLORS = [
  "linear-gradient(135deg, #3b82f6, #1d4ed8)",
  "linear-gradient(135deg, #8b5cf6, #6d28d9)",
  "linear-gradient(135deg, #ec4899, #be185d)",
  "linear-gradient(135deg, #10b981, #047857)",
  "linear-gradient(135deg, #f59e0b, #d97706)"
];

function getInitials(name) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function PostCard({ post, onLike }) {
  console.log("Render PostCard:", post.id);
  const avatarBg = AVATAR_COLORS[(post.id - 1) % AVATAR_COLORS.length];

  return (
    <article className="post-card">
      <div className="post-meta">
        <div className="author-info">
          <div className="avatar" style={{ background: avatarBg }}>
            {getInitials(post.author)}
          </div>
          <div className="author-text">
            <strong>{post.author}</strong>
            <span className="time-chip">🕒 {post.time}</span>
          </div>
        </div>
        <span className="post-badge">Bài #{post.id}</span>
      </div>

      <p className="post-content">{post.content}</p>

      <div className="post-actions">
        <span className="likes-count">
          <span className="heart-dot">♥</span> {post.likes} lượt thích
        </span>
        <button className="like-btn" onClick={() => onLike(post.id)}>
          ♥ Thích
        </button>
      </div>
    </article>
  );
}
export default PostCard;
