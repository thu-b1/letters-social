import { useRef, useState } from "react";

function CreatePostBox({
  currentUser,
  onOpenProfile,
  onCreatePost,
  sending = false
}) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("Học tập");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  function handleFileChange(e) {
    const files = Array.from(e.target.files || []).filter(f =>
      f.type.startsWith("image/")
    );
    const urls = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...urls]);
    setError("");
    e.target.value = "";
  }

  function removeImage(indexToRemove) {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  }

  // Bài 3 & Nâng cao 7B (Buổi 8): Khai báo async, await callback và chỉ reset khi gửi POST thành công
  async function handleSubmit(e) {
    e.preventDefault();
    const cleanContent = content.trim();

    if (!cleanContent && images.length === 0) {
      setError("Vui lòng nhập nội dung bài viết hoặc chọn ảnh trước khi đăng!");
      return;
    }

    const ok = await onCreatePost({
      author: currentUser.name,
      topic,
      content: cleanContent,
      images
    });

    if (ok !== false) {
      setContent("");
      setTopic("Học tập");
      setImages([]);
      setError("");
    }
  }

  return (
    <section className="fb-composer">
      <form onSubmit={handleSubmit}>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={handleFileChange}
        />

        <div className="composer-top">
          <button
            type="button"
            className="avatar-click-btn"
            onClick={onOpenProfile}
            title="Vào trang cá nhân"
          >
            <div className="fb-user-avatar">
              {currentUser.avatarUrl ? (
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="avatar-img-fill"
                />
              ) : (
                currentUser.initials
              )}
            </div>
          </button>

          <textarea
            id="fb-composer-textarea"
            rows={3}
            value={content}
            disabled={sending}
            onChange={e => {
              setContent(e.target.value);
              if (error) setError("");
            }}
            placeholder={`Bạn đang nghĩ gì thế, ${currentUser.name}?`}
          />
        </div>

        {error && <p className="form-error">{error}</p>}

        {images.length > 0 && (
          <div className="composer-preview-grid">
            {images.map((src, idx) => (
              <div key={idx} className="composer-preview-item">
                <img src={src} alt={`Ảnh chọn ${idx + 1}`} />
                <button
                  type="button"
                  className="remove-media-btn"
                  onClick={() => removeImage(idx)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="composer-actions">
          <div className="composer-left-tools">
            <button
              type="button"
              className="composer-tool-btn photo-btn"
              disabled={sending}
              onClick={() => fileInputRef.current?.click()}
            >
              🖼️ Ảnh
            </button>

            <label className="composer-topic-label">
              Chủ đề:
              <select
                value={topic}
                disabled={sending}
                onChange={e => setTopic(e.target.value)}
              >
                <option value="Học tập">Học tập</option>
                <option value="Công nghệ">Công nghệ</option>
                <option value="Chia sẻ">Chia sẻ</option>
              </select>
            </label>
          </div>

          <button type="submit" className="fb-post-submit" disabled={sending}>
            {sending ? "Đang gửi..." : "Đăng bài"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostBox;
