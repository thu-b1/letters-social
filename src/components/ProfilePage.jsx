import { useRef, useState } from "react";
import CreatePostBox from "./CreatePostBox";
import MapView from "./MapView";
import PostCard from "./PostCard";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return (parts[0] || "SV").slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function ProfilePage({
  viewedAccount,
  isCurrentActiveAccount,
  isEditingInitial = false,
  accountPosts,
  savedPosts,
  attachedLocation,
  onSelectLocation,
  onClearAttachedLocation,
  onUseLocationForPost,
  onSwitchActiveAccount,
  onUpdateAccount,
  onBackToFeed,
  onCreatePost,
  sending = false,
  sendError = "",
  onLike,
  onReact,
  onAddComment,
  onToggleSave,
  onDelete,
  onOpenAuthorHome
}) {
  const [tab, setTab] = useState("posts"); // "posts" | "map" | "saved"
  const [editing, setEditing] = useState(isEditingInitial);
  const [nameInput, setNameInput] = useState(viewedAccount.name);
  const [bioInput, setBioInput] = useState(viewedAccount.bio || "");
  const [districtInput, setDistrictInput] = useState(
    viewedAccount.district || "TP.HCM"
  );
  const [homePickedLoc, setHomePickedLoc] = useState(null);
  const avatarFileRef = useRef(null);

  function handleAvatarFile(e) {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onUpdateAccount(viewedAccount.name, {
        avatarUrl: URL.createObjectURL(file)
      });
    }
    e.target.value = "";
  }

  function handleSaveProfile(e) {
    e.preventDefault();
    if (!nameInput.trim()) return;
    onUpdateAccount(viewedAccount.name, {
      name: nameInput.trim(),
      bio: bioInput.trim(),
      district: districtInput.trim()
    });
    setEditing(false);
  }

  const totalAccountLikes = accountPosts.reduce((sum, p) => sum + p.likes, 0);
  const displayedPosts = tab === "saved" ? savedPosts : accountPosts;
  const accountInitials = getInitials(viewedAccount.name);

  return (
    <div className="fb-profile-page">
      <input
        ref={avatarFileRef}
        type="file"
        accept="image/*"
        hidden
        onChange={handleAvatarFile}
      />

      <section className="fb-profile-hero-card">
        <div
          className="fb-cover-banner"
          style={{
            background:
              viewedAccount.coverBg ||
              "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)"
          }}
        >
          <button type="button" className="cover-back-btn" onClick={onBackToFeed}>
            ← Về Bảng tin chung
          </button>
          <span className="home-banner-tag">🏠 Trang Home tài khoản</span>
        </div>

        <div className="fb-profile-head-body">
          <div className="fb-profile-identity">
            <div className="big-avatar-wrap">
              <div
                className="fb-profile-big-avatar"
                style={{ background: viewedAccount.avatarColor || "#4f46e5" }}
              >
                {viewedAccount.avatarUrl ? (
                  <img
                    src={viewedAccount.avatarUrl}
                    alt={viewedAccount.name}
                    className="avatar-img-fill"
                  />
                ) : (
                  accountInitials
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
              <div className="home-title-row">
                <h2>{viewedAccount.name}</h2>
                {viewedAccount.role && (
                  <span className="topic-badge">{viewedAccount.role}</span>
                )}
              </div>
              <p className="profile-bio">{viewedAccount.bio}</p>
              <div className="home-meta-chips">
                <span>📍 {viewedAccount.district || "TP. Hồ Chí Minh"}</span>
                <span>📝 {accountPosts.length} bài viết</span>
                <span>❤️ {totalAccountLikes} cảm xúc</span>
              </div>
            </div>
          </div>

          <div className="home-head-actions">
            {!isCurrentActiveAccount ? (
              <button
                type="button"
                className="switch-account-btn"
                onClick={() => onSwitchActiveAccount(viewedAccount.name)}
              >
                🔄 Dùng tài khoản này
              </button>
            ) : (
              <span className="active-acc-pill">✓ Đang sử dụng</span>
            )}

            <button
              type="button"
              className="fb-primary-btn"
              onClick={() => setEditing(prev => !prev)}
            >
              ✏️ {editing ? "Đóng" : "Chỉnh sửa Home"}
            </button>
          </div>
        </div>

        {editing && (
          <form className="inline-profile-form" onSubmit={handleSaveProfile}>
            <input
              type="text"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              placeholder="Tên tài khoản"
              required
            />
            <input
              type="text"
              value={districtInput}
              onChange={e => setDistrictInput(e.target.value)}
              placeholder="Khu vực (VD: Quận Tân Phú, TP.HCM)"
            />
            <input
              type="text"
              value={bioInput}
              onChange={e => setBioInput(e.target.value)}
              placeholder="Tiểu sử trang Home..."
            />
            <button type="submit" className="fb-primary-btn">
              Lưu thay đổi
            </button>
          </form>
        )}

        <div className="fb-profile-tabs">
          <button
            type="button"
            className={`profile-tab-btn ${tab === "posts" ? "active" : ""}`}
            onClick={() => setTab("posts")}
          >
            🏠 Home bài viết ({accountPosts.length})
          </button>
          <button
            type="button"
            className={`profile-tab-btn ${tab === "map" ? "active" : ""}`}
            onClick={() => setTab("map")}
          >
            🗺️ Bản đồ vị trí
          </button>
          {isCurrentActiveAccount && (
            <button
              type="button"
              className={`profile-tab-btn ${tab === "saved" ? "active" : ""}`}
              onClick={() => setTab("saved")}
            >
              🔖 Đã lưu ({savedPosts.length})
            </button>
          )}
        </div>
      </section>

      {tab === "map" ? (
        <section className="map-panel">
          <h2>
            Vị trí khu vực của {viewedAccount.name} ({viewedAccount.district || "TP.HCM"})
          </h2>
          <MapView
            center={viewedAccount.coords || [106.7009, 10.7769]}
            zoom={13}
            onLocationChange={setHomePickedLoc}
          />
          {homePickedLoc ? (
            <div className="selected-loc-bar">
              <p>
                📍 Đã chọn:{" "}
                <strong>
                  {homePickedLoc.name ||
                    homePickedLoc.address ||
                    "TP. Hồ Chí Minh"}
                </strong>
              </p>
              <button
                type="button"
                className="use-location-btn"
                onClick={() => {
                  onUseLocationForPost(homePickedLoc);
                  setTab("posts");
                }}
              >
                📍 Check-in tại vị trí này
              </button>
            </div>
          ) : (
            <p className="map-hint-line">
              Tìm kiếm địa điểm hoặc nhấn vào bản đồ để chọn vị trí Check-in.
            </p>
          )}
        </section>
      ) : (
        <>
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
                currentUser={{
                  name: viewedAccount.name,
                  initials: accountInitials,
                  avatarUrl: viewedAccount.avatarUrl
                }}
                attachedLocation={attachedLocation}
                onSelectLocation={onSelectLocation}
                onClearAttachedLocation={onClearAttachedLocation}
                onOpenProfile={() => {}}
                onCreatePost={postData =>
                  onCreatePost({ ...postData, author: viewedAccount.name })
                }
                sending={sending}
              />
            </div>
          )}

          {displayedPosts.length === 0 ? (
            <div className="empty-state">
              <p>
                Chưa có bài viết nào trên Home của{" "}
                <strong>{viewedAccount.name}</strong>. Hãy đăng bài đầu tiên ở khung
                phía trên nhé!
              </p>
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
                  onOpenAuthorHome={onOpenAuthorHome}
                />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default ProfilePage;
