import { useRef, useState } from "react";

function CreatePostBox({ currentUser, onOpenProfile, onCreatePost }) {
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const fileInputRef = useRef(null);

  // Chọn 1 hoặc nhiều ảnh từ máy tính bằng URL.createObjectURL
  function handleFileChange(e) {
    const files = Array.from(e.target.files || []).filter(f =>
      f.type.startsWith("image/")
    );
    const urls = files.map(file => URL.createObjectURL(file));
    setImages(prev => [...prev, ...urls]);
    e.target.value = "";
  }

  function removeImage(indexToRemove) {
    setImages(prev => prev.filter((_, idx) => idx !== indexToRemove));
  }

  // Khi bấm nút "Đăng bài" -> gửi dữ liệu lên App.jsx qua callback onCreatePost
  function handleSubmit(e) {
    e.preventDefault();
    if (!content.trim() && images.length === 0) return;

    onCreatePost({
      content: content.trim(),
      images
    });

    setContent("");
    setImages([]);
  }

  const canSubmit = Boolean(content.trim()) || images.length > 0;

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
                <img src={currentUser.avatarUrl} alt={currentUser.name} className="avatar-img-fill" />
              ) : (
                currentUser.initials
              )}
            </div>
          </button>

          <textarea
            id="fb-composer-textarea"
            rows={2}
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder={`Bạn đang nghĩ gì thế, ${currentUser.name}?`}
          />
        </div>

        {/* Xem trước ảnh đã chọn từ máy */}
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
          <button
            type="button"
            className="composer-tool-btn photo-btn"
            onClick={() => fileInputRef.current?.click()}
          >
            🖼️ Ảnh
          </button>

          <button type="submit" className="fb-post-submit" disabled={!canSubmit}>
            Đăng bài
          </button>
        </div>
      </form>
    </section>
  );
}

export default CreatePostBox;
