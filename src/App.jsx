import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostBox from "./components/CreatePostBox";
import NewsFeed from "./components/NewsFeed";
import ProfilePage from "./components/ProfilePage";
import MenuDrawer from "./components/MenuDrawer";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";
import { matchViQuery } from "./utils/search";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return (parts[0] || "SV").slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const DEFAULT_USER = {
  name: "Sinh viên Web",
  initials: "SV",
  bio: "Sinh viên lớp Ứng dụng Web · Yêu thích ReactJS 🚀",
  avatarUrl: null
};

const INITIAL_OWN_POST = {
  id: 100,
  author: DEFAULT_USER.name,
  time: "07:45",
  topic: "Chia sẻ",
  content: "Chào mừng mọi người đến với trang cá nhân của mình trên Letters Social!",
  images: [],
  likes: 15,
  liked: false,
  reactions: { like: 10, love: 4, haha: 1, wow: 0 },
  reaction: null,
  saved: false,
  isOwn: true,
  comments: []
};

// Tránh thêm trùng id của bài API khi tải lần đầu hoặc bấm "Tải lại từ API"
function mergeUniquePosts(current, incoming) {
  const existingIds = new Set(current.map(p => p.id));
  const uniqueNew = incoming.filter(p => !existingIds.has(p.id));
  return [...current, ...uniqueNew];
}

function updatePostReaction(post, nextType) {
  const nextCounts = {
    ...(post.reactions || { like: post.likes || 0, love: 0, haha: 0, wow: 0 })
  };
  const prevType = post.reaction || (post.liked ? "like" : null);

  if (prevType) {
    nextCounts[prevType] = Math.max(0, (nextCounts[prevType] || 0) - 1);
  }
  if (nextType) {
    nextCounts[nextType] = (nextCounts[nextType] || 0) + 1;
  }

  const total = Object.values(nextCounts).reduce((sum, n) => sum + n, 0);
  return {
    ...post,
    liked: Boolean(nextType),
    reaction: nextType,
    reactions: nextCounts,
    likes: total
  };
}

function App() {
  const [userProfile, setUserProfile] = useState(DEFAULT_USER);
  const [posts, setPosts] = useState([INITIAL_OWN_POST, ...initialPosts]);
  const [currentView, setCurrentView] = useState("feed"); // "feed" | "profile"
  const [editProfileOnOpen, setEditProfileOnOpen] = useState(false);

  // State điều kiện Buổi 5 & Buổi 7
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);

  // State kết nối REST API của Buổi 8
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  console.log("Render App");

  // Buổi 8 - Bài 2: GET danh sách bài viết từ REST API bằng useEffect + AbortController
  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        setPosts(current => mergeUniquePosts(current, apiPosts));
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }
    loadPosts();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    document.title = `Letters Social Mini - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // Buổi 8 - Nâng cao 7A: Nút "Tải lại từ API" có Loading riêng và không thêm trùng ID
  async function handleReloadApi() {
    try {
      setReloading(true);
      setError("");
      const apiPosts = await getPosts();
      setPosts(current => mergeUniquePosts(current, apiPosts));
    } catch (err) {
      setError(err.message);
    } finally {
      setReloading(false);
    }
  }

  function handleLike(id) {
    setPosts(current =>
      current.map(post =>
        post.id === id
          ? updatePostReaction(post, post.liked ? null : "like")
          : post
      )
    );
  }

  function handleReact(id, type) {
    setPosts(current =>
      current.map(post =>
        post.id === id
          ? updatePostReaction(post, post.reaction === type ? null : type)
          : post
      )
    );
  }

  // Buổi 8 - Bài 2 & Nâng cao 7B: POST bài viết lên REST API; lỗi giữ nguyên Form để thử lại
  async function handleCreatePost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);

      const timeStr = new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit"
      });
      const localPost = {
        id: `local-${Date.now()}`,
        author: newPost.author || userProfile.name,
        authorAvatarUrl: userProfile.avatarUrl,
        time: `Vừa xong (${timeStr})`,
        topic: newPost.topic || "Học tập",
        content: newPost.content,
        images: newPost.images || [],
        likes: 0,
        liked: false,
        reactions: { like: 0, love: 0, haha: 0, wow: 0 },
        reaction: null,
        saved: false,
        isOwn: true,
        comments: []
      };

      setPosts(current => [localPost, ...current]);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setOnlySaved(false);
      return true;
    } catch (err) {
      setSendError(err.message);
      return false;
    } finally {
      setSending(false);
    }
  }

  function handleAddComment(postId, text) {
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const newComment = {
      id: Date.now(),
      author: userProfile.name,
      time: timeStr,
      text
    };
    setPosts(prev =>
      prev.map(p =>
        p.id === postId
          ? { ...p, comments: [...(p.comments || []), newComment] }
          : p
      )
    );
  }

  function handleToggleSave(id) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? { ...p, saved: !p.saved } : p))
    );
  }

  function handleDeletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id));
  }

  function handleUpdateUser(updates) {
    const nextName = updates.name || userProfile.name;
    const nextAvatar =
      updates.avatarUrl !== undefined
        ? updates.avatarUrl
        : userProfile.avatarUrl;
    setUserProfile(prev => ({
      ...prev,
      ...updates,
      name: nextName,
      initials: getInitials(nextName)
    }));
    setPosts(prev =>
      prev.map(p =>
        p.isOwn ? { ...p, author: nextName, authorAvatarUrl: nextAvatar } : p
      )
    );
  }

  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setOnlySaved(false);
    setSearchQuery("");
  }

  const filteredPosts = posts.filter(post => {
    const matchTopic =
      selectedTopic === "Tất cả" || post.topic === selectedTopic;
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

  const hasActiveFilter =
    selectedTopic !== "Tất cả" ||
    likedOnly ||
    onlySaved ||
    Boolean(searchQuery.trim());

  // Buổi 8 - Nâng cao 7C: Đếm riêng số lượng bài API và bài cục bộ
  const apiPostsCount = posts.filter(p => String(p.id).startsWith("api-")).length;
  const localPostsCount = posts.length - apiPostsCount;

  const myPosts = posts.filter(p => p.isOwn);
  const savedPosts = posts.filter(p => p.saved);

  return (
    <div className={`app-shell ${darkMode ? "dark" : ""}`}>
      <Header
        currentUser={userProfile}
        currentView={currentView}
        onlySaved={onlySaved}
        searchQuery={searchQuery}
        onSearchChange={q => {
          setSearchQuery(q);
          setCurrentView("feed");
          setShowFeed(true);
        }}
        onGoHome={() => {
          setCurrentView("feed");
          setOnlySaved(false);
          setShowFeed(true);
        }}
        onOpenSaved={() => {
          setCurrentView("feed");
          setOnlySaved(true);
          setSearchQuery("");
          setShowFeed(true);
        }}
        onOpenProfile={() => {
          setEditProfileOnOpen(false);
          setCurrentView("profile");
        }}
        showFeed={showFeed}
        onToggleFeed={() => setShowFeed(prev => !prev)}
        menuOpen={menuOpen}
        onToggleMenu={() => setMenuOpen(prev => !prev)}
      />

      <MenuDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        currentUser={userProfile}
        darkMode={darkMode}
        onToggleDark={() => setDarkMode(prev => !prev)}
        showFeed={showFeed}
        onToggleFeed={() => {
          setCurrentView("feed");
          setShowFeed(prev => !prev);
        }}
        savedCount={savedPosts.length}
        onGoHome={() => {
          setCurrentView("feed");
          setOnlySaved(false);
          setShowFeed(true);
        }}
        onOpenSaved={() => {
          setCurrentView("feed");
          setOnlySaved(true);
          setShowFeed(true);
        }}
        onOpenProfile={() => {
          setEditProfileOnOpen(false);
          setCurrentView("profile");
        }}
        onEditProfile={() => {
          setEditProfileOnOpen(true);
          setCurrentView("profile");
        }}
        onStartNewPost={() => {
          setCurrentView("feed");
          setOnlySaved(false);
          setShowFeed(true);
          setShowForm(true);
          setTimeout(
            () => document.getElementById("fb-composer-textarea")?.focus(),
            60
          );
        }}
        onResetData={() => {
          setPosts([
            { ...INITIAL_OWN_POST, author: userProfile.name },
            ...initialPosts
          ]);
          handleResetFilters();
          setCurrentView("feed");
          setShowFeed(true);
          handleReloadApi();
        }}
      />

      {currentView === "profile" ? (
        <ProfilePage
          key={editProfileOnOpen ? "profile-edit" : "profile-view"}
          currentUser={userProfile}
          isEditingInitial={editProfileOnOpen}
          myPosts={myPosts}
          savedPosts={savedPosts}
          onUpdateUser={handleUpdateUser}
          onBackToFeed={() => setCurrentView("feed")}
          onCreatePost={handleCreatePost}
          sending={sending}
          sendError={sendError}
          onLike={handleLike}
          onReact={handleReact}
          onAddComment={handleAddComment}
          onToggleSave={handleToggleSave}
          onDelete={handleDeletePost}
        />
      ) : (
        <main className="fb-single-column">
          {/* Thanh tác vụ: Nút Tạo bài viết + Nút Tải lại từ API + Thống kê bài Cục bộ / API */}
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

              <button
                type="button"
                className="reload-api-btn"
                disabled={loading || reloading}
                onClick={handleReloadApi}
              >
                {reloading ? "⏳ Đang tải lại..." : "🔄 Tải lại từ API"}
              </button>
            </div>

            {/* Nâng cao 7C: Hiển thị số lượng bài cục bộ & bài API theo Conditional Rendering */}
            <div className="source-stats-row">
              {localPostsCount > 0 && (
                <span className="source-chip local">
                  📌 Cục bộ: {localPostsCount}
                </span>
              )}
              {apiPostsCount > 0 && (
                <span className="source-chip api">
                  🌐 API: {apiPostsCount}
                </span>
              )}
            </div>
          </div>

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
                onOpenProfile={() => setCurrentView("profile")}
                onCreatePost={handleCreatePost}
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
                  value={selectedTopic}
                  onChange={e => setSelectedTopic(e.target.value)}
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
                  onClick={handleResetFilters}
                >
                  Xóa bộ lọc
                </button>
              )}
            </div>
          </section>

          {/* Buổi 8 - Bài 2: Trạng thái Loading & Error khi GET API */}
          {(loading || reloading) && (
            <p className="api-banner loading" role="status">
              {reloading
                ? "Đang tải lại bài viết từ API..."
                : "Đang tải bài viết từ API..."}
            </p>
          )}
          {error && (
            <p className="api-banner error" role="alert">
              {error}. Đang dùng dữ liệu mẫu.
            </p>
          )}

          {showFeed ? (
            <NewsFeed
              posts={filteredPosts}
              onLike={handleLike}
              onReact={handleReact}
              onAddComment={handleAddComment}
              onToggleSave={handleToggleSave}
              onDelete={handleDeletePost}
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
      )}

      <Footer />
    </div>
  );
}

export default App;
