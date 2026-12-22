import { useEffect, useState } from "react";
import Header from "./components/Header";
import CreatePostBox from "./components/CreatePostBox";
import NewsFeed from "./components/NewsFeed";
import ProfilePage from "./components/ProfilePage";
import MenuDrawer from "./components/MenuDrawer";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";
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

// Bài 5A: Cập nhật bất biến trạng thái liked (true/false), tổng likes và 4 cảm xúc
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

  // Các State điều kiện của Buổi 5 & Buổi 7
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false); // Bài 2: Ẩn/hiện Form đăng bài
  const [selectedTopic, setSelectedTopic] = useState("Tất cả"); // Bài 4: Lọc chủ đề
  const [likedOnly, setLikedOnly] = useState(false); // Bài 5C: Chỉ xem bài đã thích

  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  console.log("Render App");

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // Bài 5A: Toggle Like hai chiều (Bấm Like tăng 1, bấm lại giảm 1)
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

  // Đăng bài viết mới
  function handleCreatePost({ content, topic = "Học tập", images = [] }) {
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const newPost = {
      id: Date.now(),
      author: userProfile.name,
      authorAvatarUrl: userProfile.avatarUrl,
      time: `Vừa xong (${timeStr})`,
      topic,
      content,
      images,
      likes: 0,
      liked: false,
      reactions: { like: 0, love: 0, haha: 0, wow: 0 },
      reaction: null,
      saved: false,
      isOwn: true,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
    setOnlySaved(false);
    setShowFeed(true);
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

  // Bài tập nâng cao (Mục 10): Xóa bộ lọc
  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setOnlySaved(false);
    setSearchQuery("");
  }

  // Bài 4 + Bài 5C: Một khai báo filteredPosts duy nhất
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
          onLike={handleLike}
          onReact={handleReact}
          onAddComment={handleAddComment}
          onToggleSave={handleToggleSave}
          onDelete={handleDeletePost}
        />
      ) : (
        <main className="fb-single-column">
          {/* Bài 2 (Buổi 7): Ẩn/hiện Form đăng bài bằng toán tử ? : và && */}
          <div className="form-toggle-bar">
            <button
              type="button"
              className={`toggle-form-btn ${showForm ? "open" : ""}`}
              onClick={() => setShowForm(v => !v)}
            >
              {showForm ? "Đóng biểu mẫu" : "Tạo bài viết"}
            </button>
          </div>

          {showForm && (
            <CreatePostBox
              currentUser={userProfile}
              onOpenProfile={() => setCurrentView("profile")}
              onCreatePost={handleCreatePost}
            />
          )}

          {/* Bài 4 + Bài 5C + Mục 10: Lọc Chủ đề, Lọc bài đã thích, Bộ đếm X/Y & Xóa bộ lọc */}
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
