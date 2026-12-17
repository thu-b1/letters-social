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
  content: "Chào mừng mọi người đến với trang cá nhân của mình trên Letters Social!",
  images: [],
  likes: 15,
  reactions: { like: 10, love: 4, haha: 1, wow: 0 },
  reaction: null,
  saved: false,
  isOwn: true,
  comments: []
};

// Cập nhật bất biến bộ đếm 4 cảm xúc (like, love, haha, wow)
function updatePostReaction(post, nextType) {
  const nextCounts = {
    ...(post.reactions || { like: post.likes || 0, love: 0, haha: 0, wow: 0 })
  };
  if (post.reaction) {
    nextCounts[post.reaction] = Math.max(0, (nextCounts[post.reaction] || 0) - 1);
  }
  if (nextType) {
    nextCounts[nextType] = (nextCounts[nextType] || 0) + 1;
  }
  const total = Object.values(nextCounts).reduce((sum, n) => sum + n, 0);
  return { ...post, reaction: nextType, reactions: nextCounts, likes: total };
}

function App() {
  const [userProfile, setUserProfile] = useState(DEFAULT_USER);
  const [posts, setPosts] = useState([INITIAL_OWN_POST, ...initialPosts]);
  const [currentView, setCurrentView] = useState("feed"); // "feed" | "profile"
  const [editProfileOnOpen, setEditProfileOnOpen] = useState(false);
  const [showFeed, setShowFeed] = useState(true);
  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  console.log("Render App");

  // Đồng bộ tiêu đề tab trình duyệt khi số lượng bài viết thay đổi (Buổi 5)
  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

  // 1. Nút Thích mặc định & Thả 4 cảm xúc
  function handleLike(id) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? updatePostReaction(p, p.reaction ? null : "like") : p))
    );
  }

  function handleReact(id, type) {
    setPosts(prev =>
      prev.map(p => (p.id === id ? updatePostReaction(p, p.reaction === type ? null : type) : p))
    );
  }

  // 2. Đăng bài viết mới (có thể kèm ảnh chọn từ máy)
  function handleCreatePost({ content, images = [] }) {
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const newPost = {
      id: Date.now(),
      author: userProfile.name,
      authorAvatarUrl: userProfile.avatarUrl,
      time: `Vừa xong (${timeStr})`,
      content,
      images,
      likes: 0,
      reactions: { like: 0, love: 0, haha: 0, wow: 0 },
      reaction: null,
      saved: false,
      isOwn: true,
      comments: []
    };
    setPosts(prev => [newPost, ...prev]);
    setOnlySaved(false);
    setSearchQuery("");
    setShowFeed(true);
  }

  // 3. Bình luận, Lưu bài, Xóa bài
  function handleAddComment(postId, text) {
    const timeStr = new Date().toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit"
    });
    const newComment = { id: Date.now(), author: userProfile.name, time: timeStr, text };
    setPosts(prev =>
      prev.map(p =>
        p.id === postId ? { ...p, comments: [...(p.comments || []), newComment] } : p
      )
    );
  }

  function handleToggleSave(id) {
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, saved: !p.saved } : p)));
  }

  function handleDeletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id));
  }

  // 4. Cập nhật thông tin hồ sơ cá nhân
  function handleUpdateUser(updates) {
    const nextName = updates.name || userProfile.name;
    const nextAvatar =
      updates.avatarUrl !== undefined ? updates.avatarUrl : userProfile.avatarUrl;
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

  // 5. Lọc danh sách bài viết (hỗ trợ tìm tên tiếng Việt không dấu)
  const filteredPosts = posts.filter(post => {
    if (searchQuery.trim()) {
      return matchViQuery(`${post.author} ${post.content}`, searchQuery);
    }
    if (onlySaved) return post.saved;
    return true;
  });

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
          setTimeout(() => document.getElementById("fb-composer-textarea")?.focus(), 60);
        }}
        onResetData={() => {
          setPosts([{ ...INITIAL_OWN_POST, author: userProfile.name }, ...initialPosts]);
          setSearchQuery("");
          setOnlySaved(false);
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
          <CreatePostBox
            currentUser={userProfile}
            onOpenProfile={() => setCurrentView("profile")}
            onCreatePost={handleCreatePost}
          />

          {showFeed ? (
            <NewsFeed
              posts={filteredPosts}
              totalCount={posts.length}
              searchQuery={searchQuery}
              onlySaved={onlySaved}
              onClearFilters={() => {
                setSearchQuery("");
                setOnlySaved(false);
              }}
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
