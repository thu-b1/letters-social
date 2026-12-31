import { useRef, useState } from "react";
import MapView from "./MapView";

function CreatePostBox({
  currentUser,
  attachedLocation = null,
  onSelectLocation,
  onClearAttachedLocation,
  onOpenProfile,
  onCreatePost,
  sending = false
}) {
  const [content, setContent] = useState("");
  const [topic, setTopic] = useState("Học tập");
  const [images, setImages] = useState([]);
  const [showLocationPicker, setShowLocationPicker] = useState(false);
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

  async function handleSubmit(e) {
    e.preventDefault();
    const cleanContent = content.trim();

    if (!cleanContent && images.length === 0 && !attachedLocation) {
      setError("Vui lòng nhập nội dung, chọn ảnh hoặc check-in vị trí trước khi đăng!");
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
      setShowLocationPicker(false);
      setError("");
    }
  }

  const locationDisplayName = attachedLocation
    ? attachedLocation.name || attachedLocation.address || "TP. Hồ Chí Minh"
    : "";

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

        {/* Dòng hiển thị trạng thái Check-in giống hệt Facebook khi đã chọn vị trí */}
        {attachedLocation && (
          <div className="composer-checkin-status">
            <span>
              <strong>{currentUser.name}</strong> đang ở{" "}
              <strong className="checkin-highlight">
                📍 {locationDisplayName}
              </strong>
            </span>
            {onClearAttachedLocation && (
              <button
                type="button"
                className="clear-checkin-btn"
                onClick={onClearAttachedLocation}
                title="Bỏ vị trí check-in"
              >
                ✕
              </button>
            )}
          </div>
        )}

        <div className="composer-top">
          <button
            type="button"
            className="avatar-click-btn"
            onClick={onOpenProfile}
            title={`Home của ${currentUser.name}`}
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

        {/* Khung Bản đồ tìm kiếm & click chọn vị trí Check-in ngay lúc đăng bài */}
        {showLocationPicker && (
          <div className="composer-map-picker">
            <div className="composer-map-head">
              <strong>📍 Tìm kiếm hoặc nhấn vào bản đồ để chọn vị trí Check-in</strong>
              <button
                type="button"
                className="text-link-btn"
                onClick={() => setShowLocationPicker(false)}
              >
                Xong ✓
              </button>
            </div>
            <MapView
              compactHeight={true}
              onLocationChange={loc => onSelectLocation?.(loc)}
            />
          </div>
        )}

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

            <button
              type="button"
              className={`composer-tool-btn checkin-btn ${
                showLocationPicker || attachedLocation ? "active" : ""
              }`}
              disabled={sending}
              onClick={() => setShowLocationPicker(v => !v)}
            >
              📍 Check in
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
