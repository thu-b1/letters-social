import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  ["/", "🏠 Trang chủ"],
  ["/create", "✍️ Đăng bài"],
  ["/map", "🗺️ Bản đồ"],
  ["/profile", "👤 Hồ sơ"],
  ["/about", "👩‍💻 Giới thiệu"],
  ["/help", "❓ Trợ giúp"]
];

export default function Navigation() {
  return (
    <nav className="nav" aria-label="Điều hướng chính">
      <div className="nav-inner">
        {NAV_ITEMS.map(([to, label]) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
