import { useRef, useState } from "react";

const AVATAR_COLORS = ["#2563eb", "#7c3aed", "#db2777", "#059669", "#d97706"];

const REACTIONS = [
  { type: "like", emoji: "👍", label: "Thích", color: "#0866ff", bg: "#e7f3ff" },
  { type: "love", emoji: "❤️", label: "Yêu thích", color: "#e11d48", bg: "#ffe4e6" },
  { type: "haha", emoji: "😆", label: "Haha", color: "#d97706", bg: "#fef3c7" },
  { type: "wow", emoji: "😮", label: "Wow", color: "#ca8a04", bg: "#fef9c3" }
];

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return (parts[0] || "SV").slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function PostCard({
  post,
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete,
  onOpenAuthorHome
}) {
  console.log("Render PostCard:", post.id);
  const [expanded, setExpanded] = useState(false);
  const [showComments, setShowComments] = useState(
    Boolean(post.comments && post.comments.length > 0)
  );
  const [commentText, setCommentText] = useState("");
  const [showPicker, setShowPicker] = useState(false);
  const [zoomImg, setZoomImg] = useState(null);
  const closeTimerRef = useRef(null);

  // Bài 3 (Buổi 7): Kiểm tra bài viết dài > 120 ký tự để hiện Xem thêm / Thu gọn
  const contentText = post.content || "";
  const isLongPost = contentText.length > 120;

  const images = post.images || [];
  const commentsList = post.comments || [];
  const currentReaction = REACTIONS.find(r => r.type === post.reaction);
  const reactionCounts = post.reactions || {
    like: post.likes || 0,
    love: 0,
    haha: 0,
    wow: 0
  };
  const activeBadges = REACTIONS.filter(r => (reactionCounts[r.type] || 0) > 0);
  const idHash = String(post.id)
    .split("")
    .reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const avatarBg = AVATAR_COLORS[idHash % AVATAR_COLORS.length];
  const isApiPost = String(post.id).startsWith("api-");
  const placeName = post.location
    ? post.location.name || post.location.address || "TP. Hồ Chí Minh"
    : "";

  function openPicker() {
    clearTimeout(closeTimerRef.current);
    setShowPicker(true);
  }

  function scheduleClosePicker() {
    closeTimerRef.current = setTimeout(() => setShowPicker(false), 300);
  }

  function handleCommentSubmit(e) {
    e.preventDefault();
    if (!commentText.trim()) return;
    onAddComment(post.id, commentText.trim());
    setCommentText("");
    setShowComments(true);
  }

  return (
    <article className="post-card">
      {/* Đầu thẻ bài viết */}
      <div className="post-meta">
        <div className="author-info">
          <button
            type="button"
            className="avatar-click-btn"
            onClick={() => onOpenAuthorHome?.(post.author)}
            title={`Mở trang Home của ${post.author}`}
          >
            <div className="avatar" style={{ background: avatarBg }}>
              {post.authorAvatarUrl ? (
                <img
                  src={post.authorAvatarUrl}
                  alt={post.author}
                  className="avatar-img-fill"
                />
              ) : (
                getInitials(post.author)
              )}
            </div>
          </button>
          <div>
            <div className="author-topic-row">
              <button
                type="button"
                className="author-link-btn"
                onClick={() => onOpenAuthorHome?.(post.author)}
                title={`Mở trang Home của ${post.author}`}
              >
                <strong>{post.author}</strong>
              </button>
              {post.location && (
                <span className="fb-checkin-headline">
                  đang ở <strong className="checkin-place-name">📍 {placeName}</strong>
                </span>
              )}
              {post.topic && <span className="topic-badge">{post.topic}</span>}
              {isApiPost && <span className="api-post-badge">API</span>}
            </div>
            <div className="time-chip">{post.time || "Vừa tải"}</div>
          </div>
        </div>

        <div className="post-top-actions">
          <button
            type="button"
            className={`icon-action-btn ${post.saved ? "saved" : ""}`}
            onClick={() => onToggleSave(post.id)}
          >
            {post.saved ? "🔖 Đã lưu" : "🔖 Lưu"}
          </button>
          {post.isOwn && (
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => onDelete(post.id)}
              title="Xóa bài viết"
            >
              🗑️
            </button>
          )}
        </div>
      </div>

      {/* Bài 3 (Buổi 7): Toán tử ? : và && cho Xem thêm / Thu gọn */}
      {contentText && (
        <div className="post-body-wrap">
          <p className="post-content">
            {expanded || !isLongPost
              ? contentText
              : contentText.slice(0, 120) + "..."}
          </p>
          {isLongPost && (
            <button
              type="button"
              className="read-more-btn"
              onClick={() => setExpanded(v => !v)}
            >
              {expanded ? "Thu gọn" : "Xem thêm"}
            </button>
          )}
        </div>
      )}

      {images.length > 0 && (
        <div
          className={`post-media-gallery layout-${Math.min(images.length, 2)}`}
        >
          {images.map((src, idx) => (
            <button
              type="button"
              key={idx}
              className="post-media-tile"
              onClick={() => setZoomImg(src)}
            >
              <img src={src} alt={`Ảnh bài viết ${idx + 1}`} />
            </button>
          ))}
        </div>
      )}

      {/* Xem ảnh phóng to */}
      {zoomImg && (
        <div className="fb-modal-backdrop" onClick={() => setZoomImg(null)}>
          <img src={zoomImg} alt="Phóng to" className="lightbox-img" />
        </div>
      )}

      {/* Dòng thống kê số lượng từng cảm xúc */}
      <div className="fb-post-stats">
        <div className="fb-reaction-summary">
          <div className="reaction-chips-row">
            {activeBadges.map(item => (
              <button
                type="button"
                key={item.type}
                className={`reaction-count-chip ${
                  post.reaction === item.type ? "mine" : ""
                }`}
                onClick={() => onReact(post.id, item.type)}
              >
                <span>{item.emoji}</span>
                <b>{reactionCounts[item.type]}</b>
              </button>
            ))}
          </div>
          <span>{post.likes} cảm xúc</span>
        </div>

        <button
          type="button"
          className="text-link-btn"
          onClick={() => setShowComments(prev => !prev)}
        >
          {commentsList.length} bình luận
        </button>
      </div>

      {/* Bài 5B (Buổi 7): Nhãn nút Like đổi theo post.liked + giữ bảng 4 cảm xúc */}
      <div className="fb-action-bar">
        <div
          className="reaction-trigger-wrap"
          onMouseEnter={openPicker}
          onMouseLeave={scheduleClosePicker}
        >
          {showPicker && (
            <div
              className="fb-reaction-bridge"
              onMouseEnter={openPicker}
              onMouseLeave={scheduleClosePicker}
            >
              <div className="fb-reaction-popover">
                {REACTIONS.map(item => (
                  <button
                    type="button"
                    key={item.type}
                    className="reaction-emoji-btn"
                    title={item.label}
                    onClick={() => {
                      onReact(post.id, item.type);
                      setShowPicker(false);
                    }}
                  >
                    <span className="emoji-glyph">{item.emoji}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <button
            type="button"
            className={`fb-action-btn ${post.liked ? "reacted" : ""}`}
            style={
              currentReaction
                ? { color: currentReaction.color, background: currentReaction.bg }
                : post.liked
                ? { color: "#0866ff", background: "#e7f3ff" }
                : undefined
            }
            onClick={() => onLike(post.id)}
          >
            {currentReaction && currentReaction.type !== "like"
              ? `${currentReaction.emoji} ${currentReaction.label} (${post.likes})`
              : `${post.liked ? "👍 Đã thích" : "👍 Thích"} (${post.likes})`}
          </button>

          <button
            type="button"
            className="fb-picker-chevron"
            onClick={() => setShowPicker(prev => !prev)}
            title="Chọn 1 trong 4 cảm xúc"
          >
            ▾
          </button>
        </div>

        <button
          type="button"
          className="fb-action-btn"
          onClick={() => setShowComments(prev => !prev)}
        >
          💬 Bình luận
        </button>
      </div>

      {/* Khung bình luận */}
      {showComments && (
        <div className="fb-comments-area">
          {commentsList.length > 0 && (
            <ul className="fb-comment-list">
              {commentsList.map(c => (
                <li key={c.id} className="fb-comment-item">
                  <div className="comment-avatar">{getInitials(c.author)}</div>
                  <div className="comment-bubble">
                    <strong>{c.author}</strong>
                    <p>{c.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <form className="fb-comment-form" onSubmit={handleCommentSubmit}>
            <input
              type="text"
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              placeholder="Viết bình luận..."
            />
            <button type="submit" disabled={!commentText.trim()}>
              Gửi
            </button>
          </form>
        </div>
      )}
    </article>
  );
}

export default PostCard;
