import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Mặc định tại Quận Tân Phú - Cao Đẳng Công Nghệ Thông Tin TP.HCM
const DEFAULT_PLACE = {
  lat: 10.77506,
  lng: 106.62812,
  name: "Cao Đẳng Công Nghệ Thông Tin TP.HCM",
  address: "12 Trịnh Đình Thảo, Hòa Thạnh, Quận Tân Phú, TP.HCM"
};

// Ghim đỏ SVG sắc nét (không phụ thuộc file ảnh ngoài)
const redPinIcon = L.divIcon({
  className: "custom-leaflet-pin",
  html: `<div class="pin-marker-dot"><span>📍</span></div>`,
  iconSize: [36, 36],
  iconAnchor: [18, 34]
});

function formatArcgisReverseName(addr) {
  if (!addr) return "";
  const primary =
    addr.PlaceName || addr.ShortLabel || addr.Address || addr.Neighborhood || "";
  const area = addr.District || addr.City || addr.Subregion || addr.Region || "";
  const parts = [primary, area].filter(Boolean);
  const unique = parts.filter((item, idx) => parts.indexOf(item) === idx);
  if (unique.length > 0) {
    return unique.join(", ");
  }
  return addr.Match_addr || addr.LongLabel || "";
}

function MapView({
  onLocationChange,
  center,
  zoom = 15,
  compactHeight = false
}) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const callbackRef = useRef(onLocationChange);

  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState([]);
  const [searchError, setSearchError] = useState("");
  const [currentPlace, setCurrentPlace] = useState(null);

  const initLng = Array.isArray(center) ? center[0] : DEFAULT_PLACE.lng;
  const initLat = Array.isArray(center) ? center[1] : DEFAULT_PLACE.lat;

  useEffect(() => {
    callbackRef.current = onLocationChange;
  }, [onLocationChange]);

  // Khởi tạo và dọn dẹp bản đồ bằng useRef + useEffect (đúng chuẩn Buổi 9)
  useEffect(() => {
    if (!containerRef.current) return;

    const map = L.map(containerRef.current).setView([initLat, initLng], zoom);
    mapRef.current = map;

    // Dùng nền bản đồ đường phố Google Maps tiếng Việt (kèm dự phòng Carto nếu mạng chặn)
    const primaryTiles = L.tileLayer(
      "https://mt1.google.com/vt/lyrs=m&hl=vi&x={x}&y={y}&z={z}",
      {
        maxZoom: 20,
        attribution: "&copy; Google Maps"
      }
    ).addTo(map);

    let fallbackAdded = false;
    primaryTiles.on("tileerror", () => {
      if (!fallbackAdded && mapRef.current) {
        fallbackAdded = true;
        L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
          {
            maxZoom: 19,
            attribution: "&copy; CARTO"
          }
        ).addTo(mapRef.current);
      }
    });

    const marker = L.marker([initLat, initLng], { icon: redPinIcon }).addTo(map);
    markerRef.current = marker;

    // Đảm bảo tính lại kích thước khung bản đồ khi vừa mở nút Check-in / Hiện bản đồ
    const resizeTimer = setTimeout(() => {
      map.invalidateSize();
    }, 120);

    // Khi người dùng click bất kỳ điểm nào trên bản đồ -> lấy tên địa điểm thật tại đó
    async function handleMapClick(event) {
      const { lat, lng } = event.latlng;
      marker.setLatLng([lat, lng]);

      let placeName = "Vị trí đã chọn trên bản đồ";
      let fullAddress = "";

      try {
        const res = await fetch(
          `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/reverseGeocode?location=${lng},${lat}&langCode=vi&f=json`
        );
        if (res.ok) {
          const data = await res.json();
          const formatted = formatArcgisReverseName(data?.address);
          if (formatted) placeName = formatted;
          fullAddress =
            data?.address?.LongLabel || data?.address?.Match_addr || "";
        }
      } catch {
        // Nếu mất mạng vẫn hiển thị tên mặc định không kèm tọa độ
      }

      const locObj = { lat, lng, name: placeName, address: fullAddress };
      setCurrentPlace(locObj);
      callbackRef.current?.(locObj);
    }

    map.on("click", handleMapClick);

    return () => {
      clearTimeout(resizeTimer);
      map.off("click", handleMapClick);
      map.remove();
      mapRef.current = null;
      markerRef.current = null;
    };
  }, [initLat, initLng, zoom]);

  function applyChosenPlace(place) {
    setCurrentPlace(place);
    setResults([]);
    if (mapRef.current && markerRef.current) {
      mapRef.current.flyTo([place.lat, place.lng], 16, { duration: 0.7 });
      markerRef.current.setLatLng([place.lat, place.lng]);
    }
    callbackRef.current?.(place);
  }

  // Tìm kiếm địa điểm thực tế trên bản đồ (không dùng form lồng nhau để nhúng an toàn trong CreatePostBox)
  async function executeSearch() {
    const keyword = query.trim();
    if (!keyword) return;

    try {
      setSearching(true);
      setSearchError("");
      const res = await fetch(
        `https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates?SingleLine=${encodeURIComponent(
          keyword
        )}&countryCode=VNM&langCode=vi&location=106.62812,10.77506&outFields=PlaceName,Place_addr,Match_addr&maxLocations=5&f=json`
      );
      if (!res.ok) throw new Error("Không tìm được địa điểm");
      const data = await res.json();
      const candidates = Array.isArray(data?.candidates) ? data.candidates : [];

      let mapped = candidates.map(c => {
        const rawAddr =
          c.attributes?.Place_addr || c.attributes?.Match_addr || c.address || "";
        const shortName =
          c.attributes?.PlaceName ||
          (c.address ? c.address.split(",")[0].trim() : keyword);
        return {
          lat: c.location.y,
          lng: c.location.x,
          name: shortName,
          address: rawAddr || c.address || shortName
        };
      });

      // Dự phòng qua Photon nếu từ khóa quá đặc thù
      if (mapped.length === 0) {
        const fbRes = await fetch(
          `https://photon.komoot.io/api/?q=${encodeURIComponent(
            keyword
          )}&lat=10.775&lon=106.628&limit=5`
        );
        if (fbRes.ok) {
          const fbData = await fbRes.json();
          const features = Array.isArray(fbData?.features) ? fbData.features : [];
          mapped = features.map(f => {
            const p = f.properties || {};
            const [lon, lat] = f.geometry?.coordinates || [106.628, 10.775];
            const title = p.name || p.street || p.district || p.city || keyword;
            const addr = [p.name, p.street, p.district, p.city]
              .filter(Boolean)
              .join(", ");
            return { lat, lng: lon, name: title, address: addr || title };
          });
        }
      }

      if (mapped.length === 0) {
        setResults([]);
        setSearchError(`Không tìm thấy địa điểm nào khớp với "${keyword}"`);
        return;
      }

      setResults(mapped);
      // Tự động di chuyển ghim tới kết quả đầu tiên ngay lập tức
      if (mapRef.current && markerRef.current) {
        mapRef.current.flyTo([mapped[0].lat, mapped[0].lng], 16, {
          duration: 0.7
        });
        markerRef.current.setLatLng([mapped[0].lat, mapped[0].lng]);
      }
      setCurrentPlace(mapped[0]);
      callbackRef.current?.(mapped[0]);
    } catch {
      setSearchError("Không thể kết nối dịch vụ tìm kiếm địa điểm.");
    } finally {
      setSearching(false);
    }
  }

  return (
    <div className="map-view-wrapper">
      {/* Thanh tìm kiếm địa điểm Check-in */}
      <div className="map-search-bar">
        <input
          type="text"
          value={query}
          onChange={e => {
            setQuery(e.target.value);
            if (searchError) setSearchError("");
          }}
          onKeyDown={e => {
            if (e.key === "Enter") {
              e.preventDefault();
              executeSearch();
            }
          }}
          placeholder="Tìm"
        />
        <button
          type="button"
          className="fb-primary-btn"
          disabled={searching}
          onClick={executeSearch}
        >
          {searching ? "Đang tìm..." : "Tìm"}
        </button>
      </div>

      {/* Kết quả sau khi bấm Tìm */}
      {results.length > 1 && (
        <ul className="map-search-results">
          {results.map((item, idx) => (
            <li key={`${item.lat}-${item.lng}-${idx}`}>
              <button
                type="button"
                className="map-result-item"
                onClick={() => applyChosenPlace(item)}
              >
                <strong>📍 {item.name}</strong>
                <span>{item.address}</span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {searchError && <p className="map-search-err">{searchError}</p>}

      {/* Khung Bản đồ tương tác (Click bất kỳ đâu để chọn vị trí) */}
      <div
        ref={containerRef}
        className={`map-container ${compactHeight ? "compact-picker" : ""}`}
        aria-label="Bản đồ chọn vị trí"
      />

      {currentPlace && (
        <div className="map-picked-banner">
          <span>
            📍 Đang chọn: <strong>{currentPlace.name}</strong>
          </span>
        </div>
      )}
    </div>
  );
}

export default MapView;
