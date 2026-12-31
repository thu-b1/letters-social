import { useEffect, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import LeftNavigator from "./components/LeftNavigator";
import RightAccountsSidebar from "./components/RightAccountsSidebar";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import CreatePostPage from "./pages/CreatePostPage";
import MapPage from "./pages/MapPage";
import ProfilePage from "./pages/ProfilePage";
import AboutPage from "./pages/AboutPage";
import HelpPage from "./pages/HelpPage";
import { initialAccounts, initialPosts } from "./data/posts";
import { getPosts, sendPost } from "./services/postService";

function getInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return (parts[0] || "SV").slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const INITIAL_OWN_POST = {
  id: 100,
  author: "Thư",
  time: "07:45",
  topic: "Chia sẻ",
  content:
    "Chào mừng mọi người đến với Letters Social Mini 5.0 — phiên bản tích hợp React Router & SPA!",
  location: {
    name: "Cao Đẳng Công Nghệ Thông Tin TP.HCM",
    address: "12 Trịnh Đình Thảo, Quận Tân Phú, TP.HCM",
    lat: 10.77506,
    lng: 106.62812
  },
  images: [],
  likes: 15,
  liked: false,
  reactions: { like: 10, love: 4, haha: 1, wow: 0 },
  reaction: null,
  saved: false,
  isOwn: true,
  comments: []
};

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
  const navigate = useNavigate();
  const routerLocation = useLocation();

  // Quản lý danh sách từng tài khoản & Home riêng của mỗi tài khoản
  const [accounts, setAccounts] = useState(initialAccounts);
  const [activeAccountName, setActiveAccountName] = useState(
    initialAccounts[0].name
  );
  const [viewedAccountName, setViewedAccountName] = useState(
    initialAccounts[0].name
  );

  // State bài viết đặt tại App để chuyển trang SPA không mất dữ liệu (Buổi 10)
  const [posts, setPosts] = useState([INITIAL_OWN_POST, ...initialPosts]);
  const [editProfileOnOpen, setEditProfileOnOpen] = useState(false);

  // State điều kiện & bộ lọc
  const [showFeed, setShowFeed] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState("Tất cả");
  const [likedOnly, setLikedOnly] = useState(false);

  // State kết nối REST API
  const [loading, setLoading] = useState(true);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  // State Bản đồ & vị trí đính kèm bài đăng (giữ xuyên suốt /map -> /create)
  const [showMap, setShowMap] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [attachedLocation, setAttachedLocation] = useState(null);

  const [onlySaved, setOnlySaved] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const activeAccount =
    accounts.find(a => a.name === activeAccountName) || accounts[0];
  const userProfile = {
    ...activeAccount,
    initials: getInitials(activeAccount.name)
  };

  const viewedAccount =
    accounts.find(a => a.name === viewedAccountName) || {
      id: `dynamic-${viewedAccountName}`,
      name: viewedAccountName,
      role: "Thành viên API",
      district: "TP. Hồ Chí Minh",
      coords: [106.7009, 10.7769],
      bio: `Trang Home của ${viewedAccountName} trên Letters Social Mini 5.0.`,
      avatarColor: "#059669",
      coverBg: "linear-gradient(135deg, #047857 0%, #0284c7 100%)",
      avatarUrl: null
    };

  // GET danh sách bài viết từ REST API một lần khi khởi chạy App
  useEffect(() => {
    const controller = new AbortController();
    async function loadPosts() {
      try {
        setLoading(true);
        setError("");
        const apiPosts = await getPosts(controller.signal);
        if (!controller.signal.aborted) {
          setPosts(current => mergeUniquePosts(current, apiPosts));
        }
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
    if (routerLocation.pathname === "/profile") {
      document.title = `Hồ sơ: ${viewedAccount.name} | Letters Social Mini 5.0`;
    } else if (routerLocation.pathname === "/about") {
      document.title = `Nhà phát triển: ${accounts[0].name} | Letters Social Mini 5.0`;
    } else {
      document.title = `Letters Social Mini 5.0 - ${posts.length} bài viết`;
    }
  }, [posts.length, routerLocation.pathname, viewedAccount.name, accounts]);

  useEffect(() => {
    document.body.classList.toggle("dark-mode", darkMode);
  }, [darkMode]);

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

  // Mở trang Hồ sơ / Home riêng của bất kỳ tài khoản nào bằng tuyến /profile
  function handleOpenAccountHome(accountName, startEditing = false) {
    setViewedAccountName(accountName);
    setEditProfileOnOpen(startEditing);
    navigate("/profile");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleCreateAccount({ name, district }) {
    const exists = accounts.find(
      a => a.name.toLowerCase() === name.toLowerCase()
    );
    if (exists) {
      handleOpenAccountHome(exists.name);
      return;
    }
    const colors = ["#4f46e5", "#2563eb", "#059669", "#db2777", "#d97706"];
    const covers = [
      "linear-gradient(135deg, #4f46e5 0%, #9333ea 50%, #ec4899 100%)",
      "linear-gradient(135deg, #0284c7 0%, #2563eb 50%, #4f46e5 100%)",
      "linear-gradient(135deg, #059669 0%, #0d9488 50%, #0284c7 100%)"
    ];
    const newAcc = {
      id: `acc-${Date.now()}`,
      name,
      role: "Thành viên mới",
      district,
      coords: [106.7009, 10.7769],
      bio: `Chào mừng đến với trang Home của ${name}! ✨`,
      avatarColor: colors[accounts.length % colors.length],
      coverBg: covers[accounts.length % covers.length],
      avatarUrl: null
    };
    setAccounts(prev => [...prev, newAcc]);
    setActiveAccountName(newAcc.name);
    handleOpenAccountHome(newAcc.name);
  }

  function handleUpdateAccount(targetOldName, updates) {
    const nextName = updates.name || targetOldName;
    setAccounts(prev => {
      const exists = prev.some(a => a.name === targetOldName);
      if (!exists) {
        return [...prev, { ...viewedAccount, ...updates, name: nextName }];
      }
      return prev.map(a =>
        a.name === targetOldName ? { ...a, ...updates, name: nextName } : a
      );
    });

    if (activeAccountName === targetOldName) {
      setActiveAccountName(nextName);
    }
    if (viewedAccountName === targetOldName) {
      setViewedAccountName(nextName);
    }

    setPosts(prev =>
      prev.map(p =>
        p.author === targetOldName
          ? {
              ...p,
              author: nextName,
              authorAvatarUrl:
                updates.avatarUrl !== undefined
                  ? updates.avatarUrl
                  : p.authorAvatarUrl
            }
          : p
      )
    );
  }

  function handleUseLocationForPost(coords) {
    if (!coords) return;
    setAttachedLocation(coords);
    if (routerLocation.pathname === "/") {
      setShowForm(true);
      setTimeout(
        () => document.getElementById("fb-composer-textarea")?.focus(),
        80
      );
    }
  }

  // POST bài viết mới & điều hướng về "/" khi đăng từ trang "/create" (Bước 4 - Buổi 10)
  async function handleCreatePost(newPost) {
    try {
      setSending(true);
      setSendError("");
      await sendPost(newPost);

      const authorName = newPost.author || activeAccount.name;
      const authorAcc = accounts.find(a => a.name === authorName);
      const timeStr = new Date().toLocaleTimeString("vi-VN", {
        hour: "2-digit",
        minute: "2-digit"
      });

      const localPost = {
        id: `local-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        author: authorName,
        authorAvatarUrl: authorAcc?.avatarUrl || null,
        time: `Vừa xong (${timeStr})`,
        topic: newPost.topic || "Học tập",
        content: newPost.content,
        images: newPost.images || [],
        location: attachedLocation ? { ...attachedLocation } : null,
        likes: 0,
        liked: false,
        reactions: { like: 0, love: 0, haha: 0, wow: 0 },
        reaction: null,
        saved: false,
        isOwn: true,
        comments: []
      };

      setPosts(current => [localPost, ...current]);
      setAttachedLocation(null);
      setShowForm(false);
      setShowFeed(true);
      setSelectedTopic("Tất cả");
      setLikedOnly(false);
      setOnlySaved(false);

      if (routerLocation.pathname !== "/profile") {
        navigate("/");
      }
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
      author: activeAccount.name,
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

  function handleResetFilters() {
    setSelectedTopic("Tất cả");
    setLikedOnly(false);
    setOnlySaved(false);
    setSearchQuery("");
  }

  const hasActiveFilter =
    selectedTopic !== "Tất cả" ||
    likedOnly ||
    onlySaved ||
    Boolean(searchQuery.trim());

  const viewedAccountPosts = posts.filter(p => p.author === viewedAccount.name);
  const savedPosts = posts.filter(p => p.saved);
  const isProfileRoute = routerLocation.pathname === "/profile";

  return (
    <div className={`app-shell ${darkMode ? "dark" : ""}`}>
      <Header
        currentUser={userProfile}
        currentView={
          isProfileRoute && viewedAccount.name === activeAccount.name
            ? "profile"
            : routerLocation.pathname === "/"
            ? "feed"
            : "other"
        }
        searchQuery={searchQuery}
        onSearchChange={q => {
          setSearchQuery(q);
          setShowFeed(true);
          if (routerLocation.pathname !== "/") {
            navigate("/");
          }
        }}
        onGoHome={() => {
          setOnlySaved(false);
          setShowFeed(true);
          navigate("/");
        }}
        onOpenProfile={() => handleOpenAccountHome(activeAccount.name, false)}
        showFeed={showFeed}
        onToggleFeed={() => {
          if (routerLocation.pathname !== "/") navigate("/");
          setShowFeed(prev => !prev);
        }}
      />

      {/* Bước 2 & 4 (Buổi 10): Thanh điều hướng SPA bằng NavLink */}
      <Navigation />

      {/* BỐ CỤC 3 CỘT: BÊN TRÁI MENU TỔNG HỢP, CHÍNH GIỮA ROUTES SPA, BÊN PHẢI HOME TỪNG TÀI KHOẢN */}
      <div className="workspace-split-layout">
        <LeftNavigator
          currentUser={userProfile}
          postsCount={posts.length}
          activeAccountName={activeAccount.name}
          pathname={routerLocation.pathname}
          viewedAccountName={viewedAccount.name}
          onlySaved={onlySaved}
          showFeed={showFeed}
          darkMode={darkMode}
          savedCount={savedPosts.length}
          onGoFeed={() => {
            setOnlySaved(false);
            setShowFeed(true);
            navigate("/");
          }}
          onOpenSaved={() => {
            setOnlySaved(true);
            setSearchQuery("");
            setShowFeed(true);
            navigate("/");
          }}
          onToggleFeed={() => {
            if (routerLocation.pathname !== "/") navigate("/");
            setShowFeed(prev => !prev);
          }}
          onOpenMyHome={() => handleOpenAccountHome(activeAccount.name, false)}
          onEditProfile={() => handleOpenAccountHome(activeAccount.name, true)}
          onToggleDark={() => setDarkMode(prev => !prev)}
          onResetData={() => {
            setAccounts(initialAccounts);
            setActiveAccountName(initialAccounts[0].name);
            setViewedAccountName(initialAccounts[0].name);
            setPosts([INITIAL_OWN_POST, ...initialPosts]);
            setAttachedLocation(null);
            handleResetFilters();
            setShowFeed(true);
            navigate("/");
            handleReloadApi();
          }}
        />

        {/* CHÍNH GIỮA: CÁC ROUTE SPA (/, /create, /map, /profile, /about, /help, *) */}
        <div className="right-page-pane">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  posts={posts}
                  userProfile={userProfile}
                  topic={selectedTopic}
                  setTopic={setSelectedTopic}
                  likedOnly={likedOnly}
                  setLikedOnly={setLikedOnly}
                  onlySaved={onlySaved}
                  searchQuery={searchQuery}
                  hasActiveFilter={hasActiveFilter}
                  onResetFilters={handleResetFilters}
                  showFeed={showFeed}
                  setShowFeed={setShowFeed}
                  showForm={showForm}
                  setShowForm={setShowForm}
                  showMap={showMap}
                  setShowMap={setShowMap}
                  selectedLocation={selectedLocation}
                  setSelectedLocation={setSelectedLocation}
                  attachedLocation={attachedLocation}
                  setAttachedLocation={setAttachedLocation}
                  onUseLocationForPost={handleUseLocationForPost}
                  loading={loading}
                  reloading={reloading}
                  error={error}
                  onReloadApi={handleReloadApi}
                  sending={sending}
                  sendError={sendError}
                  setSendError={setSendError}
                  onCreatePost={handleCreatePost}
                  onLike={handleLike}
                  onReact={handleReact}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onDelete={handleDeletePost}
                  onOpenAuthorHome={accName =>
                    handleOpenAccountHome(accName, false)
                  }
                  onOpenMyProfile={() =>
                    handleOpenAccountHome(activeAccount.name, false)
                  }
                />
              }
            />

            <Route
              path="/create"
              element={
                <CreatePostPage
                  currentUser={userProfile}
                  attachedLocation={attachedLocation}
                  onSelectLocation={setAttachedLocation}
                  onClearAttachedLocation={() => setAttachedLocation(null)}
                  onOpenProfile={() =>
                    handleOpenAccountHome(activeAccount.name, false)
                  }
                  onAddPost={handleCreatePost}
                  sending={sending}
                  sendError={sendError}
                />
              }
            />

            <Route
              path="/map"
              element={
                <MapPage
                  attachedLocation={attachedLocation}
                  onChooseLocation={setAttachedLocation}
                />
              }
            />

            <Route
              path="/profile"
              element={
                <ProfilePage
                  key={`${viewedAccount.name}-${
                    editProfileOnOpen ? "edit" : "view"
                  }`}
                  viewedAccount={viewedAccount}
                  isCurrentActiveAccount={
                    viewedAccount.name === activeAccount.name
                  }
                  isEditingInitial={editProfileOnOpen}
                  accountPosts={viewedAccountPosts}
                  savedPosts={savedPosts}
                  attachedLocation={attachedLocation}
                  onSelectLocation={setAttachedLocation}
                  onClearAttachedLocation={() => setAttachedLocation(null)}
                  onUseLocationForPost={handleUseLocationForPost}
                  onSwitchActiveAccount={name => setActiveAccountName(name)}
                  onUpdateAccount={handleUpdateAccount}
                  onBackToFeed={() => navigate("/")}
                  onCreatePost={handleCreatePost}
                  sending={sending}
                  sendError={sendError}
                  onLike={handleLike}
                  onReact={handleReact}
                  onAddComment={handleAddComment}
                  onToggleSave={handleToggleSave}
                  onDelete={handleDeletePost}
                  onOpenAuthorHome={accName =>
                    handleOpenAccountHome(accName, false)
                  }
                />
              }
            />

            <Route
              path="/about"
              element={<AboutPage developer={accounts[0]} />}
            />

            <Route path="/help" element={<HelpPage />} />
            <Route path="/letters-social/*" element={<Navigate to="/" replace />} />

            <Route
              path="*"
              element={
                <div className="empty-state not-found-card">
                  <h3>Không tìm thấy trang.</h3>
                  <p>
                    Đường dẫn URL này không tồn tại trên Letters Social Mini 5.0.
                  </p>
                  <Link to="/" className="fb-primary-btn spa-btn-link">
                    ← Quay về Trang chủ
                  </Link>
                </div>
              }
            />
          </Routes>
        </div>

        {/* BÊN PHẢI: HOME TỪNG TÀI KHOẢN */}
        <RightAccountsSidebar
          accounts={accounts}
          posts={posts}
          activeAccount={activeAccount}
          currentView={isProfileRoute ? "account-home" : "feed"}
          viewedAccountName={viewedAccount.name}
          onOpenAccountHome={accName => handleOpenAccountHome(accName, false)}
          onCreateAccount={handleCreateAccount}
        />
      </div>

      {/* FOOTER CÓ BẢN ĐỒ */}
      <Footer />
    </div>
  );
}

export default App;
