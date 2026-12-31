import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MapView from "../components/MapView";

export default function MapPage({ attachedLocation, onChooseLocation }) {
  const [point, setPoint] = useState(attachedLocation || null);
  const navigate = useNavigate();

  function choose(location) {
    setPoint(location);
    onChooseLocation(location);
  }

  const chosenPlaceName = point
    ? point.name || point.address || "TP. Hồ Chí Minh"
    : "";

  return (
    <section className="spa-page-section">
      <div className="map-panel">
        <div className="spa-map-title-row">
          <h2>🗺️ Bản đồ cộng đồng</h2>
          <Link to="/" className="spa-back-link">
            ← Về Trang chủ
          </Link>
        </div>

        <MapView onLocationChange={choose} />

        {point ? (
          <div className="selected-loc-bar">
            <p>
              📍 Đã chọn: <strong>{chosenPlaceName}</strong>
            </p>
            <button
              type="button"
              className="use-location-btn"
              onClick={() => {
                onChooseLocation(point);
                navigate("/create");
              }}
            >
              ✍️ Gắn vị trí này & sang trang Đăng bài
            </button>
          </div>
        ) : (
          <p className="map-hint-line">
            Nhấn bản đồ hoặc tìm địa điểm để chọn vị trí Check-in.
          </p>
        )}
      </div>
    </section>
  );
}
