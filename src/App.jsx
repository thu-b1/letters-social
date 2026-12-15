import { useEffect, useState } from "react";
import Header from "./components/Header";
import NewsFeed from "./components/NewsFeed";
import Footer from "./components/Footer";
import { initialPosts } from "./data/posts";

function App() {
  const [posts, setPosts] = useState(initialPosts);
  const [showFeed, setShowFeed] = useState(true);
  console.log("Render App");

  function handleLike(id) {
    setPosts(prev => prev.map(post =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  }

  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);

  const totalLikes = posts.reduce((sum, post) => sum + post.likes, 0);

  return (
    <div className="app-shell">
      <Header />
      <main className="page">
        <div className="toolbar">
          <div className="stats-bar">
            <span className="stat-chip">📝 {posts.length} bài viết</span>
            <span className="stat-chip">❤️ {totalLikes} tổng lượt thích</span>
          </div>
          <button
            className={`toggle-btn ${showFeed ? "" : "is-hidden"}`}
            onClick={() => setShowFeed(prev => !prev)}
          >
            {showFeed ? "Ẩn bảng tin" : "Hiện bảng tin"}
          </button>
        </div>

        {showFeed ? (
          <NewsFeed posts={posts} onLike={handleLike} />
        ) : (
          <div className="empty-state">
            <p>Bảng tin đang được ẩn. Nhấn <strong>Hiện bảng tin</strong> để xem lại các bài viết.</p>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
export default App;
