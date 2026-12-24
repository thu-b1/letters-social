import { useRef, useState } from "react";
import CreatePostBox from "./CreatePostBox";
import PostCard from "./PostCard";

function ProfilePage({
  currentUser,
  isEditingInitial = false,
  myPosts,
  savedPosts,
  onUpdateUser,
  onBackToFeed,
  onCreatePost,
  sending = false,
  sendError = "",
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete
}) {
  const [tab, setTab] = useState("posts"); // "posts" | "saved"
  const [editing, setEditing] = useState(isEditingInitial);
  const [nameInput, setNameInput] = useState(currentUser.name);
  const [bioInput, setBioInput] = useState(currentUser.bio);
  const avatarFileRef = useRef(null);

  function handleAvatarFile(e) {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onUpdateUser({ avatarUrl: URL.createObjectURL(file) });
    }
    e.target.value = "";
  }

  function handleSaveProfile(e) {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onUpdateUser({
      name: nameInput.trim(),
      bio: bioInput.trim()
    });
    setEditing(false);
  }

  const displayedPosts = tab === "saved" ? savedPosts : myPosts;

  return (
    <main className="fb-profile-page">
      <input
        ref={avatarFileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleAvatarFile}
      />

      <section className="fb-profile-hero-card">
        <div className="fb-cover-banner">
          <button type="button" className="cover-back-btn" onClick={onBackToFeed}>
            ← Về Bảng tin
          </button>
        </div>

        <div className="fb-profile-head-body">
          <div className="fb-profile-identity">
            <div className="big-avatar-wrap">
              <div className="fb-profile-big-avatar">
                {currentUser.avatarUrl ? (
                  <img src={currentUser.avatarUrl} alt={currentUser.name} className="avatar-img-fill" />
                ) : (
                  currentUser.initials
                )}
              </div>
              <button
                type="button"
                className="avatar-camera-btn"
                onClick={() => avatarFileRef.current?.click()}
                title="Đổi ảnh đại diện từ máy"
              >
                📷
              </button>
            </div>

            <div className="fb-profile-titles">
              <h2>{currentUser.name}</h2>
              <p className="profile-bio">{currentUser.bio}</p>
            </div>
          </div>

          <button
            type="button"
            className="fb-primary-btn"
            onClick={() => setEditing(prev => !prev)}
          >
            ✏️ {editing ? "Đóng chỉnh sửa" : "Chỉnh sửa hồ sơ"}
          </button>
        </div>

        {/* Form sửa nhanh Tên & Tiểu sử ngay trên Trang cá nhân */}
        {editing && (
          <form className="inline-profile-form" onSubmit={handleSaveProfile}>
            <input
              type="text"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              placeholder="Tên hiển thị của bạn"
              required
            />
            <input
              type="text"
              value={bioInput}
              onChange={e => setBioInput(e.target.value)}
              placeholder="Tiểu sử ngắn..."
            />
            <button type="submit" className="fb-primary-btn">
              Lưu hồ sơ
            </button>
          </form>
        )}

        <div className="fb-profile-tabs">
          <button
            type="button"
            className={`profile-tab-btn ${tab === "posts" ? "active" : ""}`}
            onClick={() => setTab("posts")}
          >
            Bài viết của tôi ({myPosts.length})
          </button>
          <button
            type="button"
            className={`profile-tab-btn ${tab === "saved" ? "active" : ""}`}
            onClick={() => setTab("saved")}
          >
            Đã lưu ({savedPosts.length})
          </button>
        </div>
      </section>

      {tab === "posts" && (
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
            currentUser={currentUser}
            onOpenProfile={() => {}}
            onCreatePost={onCreatePost}
            sending={sending}
          />
        </div>
      )}

      {displayedPosts.length === 0 ? (
        <div className="empty-state">
          <p>Chưa có bài viết nào trong mục này.</p>
        </div>
      ) : (
        <div className="feed-list">
          {displayedPosts.map(post => (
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
    </main>
  );
}

export default ProfilePage;
