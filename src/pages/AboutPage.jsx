import { Link } from "react-router-dom";

const GITHUB_URL = "https://github.com/thu-b1/react-helloworld";

export default function AboutPage({ developer }) {
  const devName = developer?.name || "Thư";
  const devDistrict = developer?.district || "Quận Tân Phú, TP.HCM";

  return (
    <section className="spa-page-section">
      <article className="dev-profile-card">
        <div className="dev-cover-banner">
          <span className="dev-badge-pill">👩‍💻 Giới thiệu</span>
          <Link to="/" className="cover-back-btn">
            ← Về Trang chủ
          </Link>
        </div>

        <div className="dev-profile-body">
          <div className="dev-header-row">
            <div className="dev-avatar-circle">
              {developer?.avatarUrl ? (
                <img
                  src={developer.avatarUrl}
                  alt={devName}
                  className="avatar-img-fill"
                />
              ) : (
                "TH"
              )}
            </div>

            <div className="dev-title-block">
              <h2>{devName}</h2>
              <p className="dev-role-line">Nhà phát triển · Sinh viên CNTT</p>
              <div className="dev-info-chips">
                <span>🏫 Cao Đẳng Công Nghệ Thông Tin TP.HCM (ITC)</span>
                <span>📍 {devDistrict}</span>
              </div>
            </div>
          </div>

          <p className="dev-intro-paragraph">
            <strong>Letters Social Mini 5.0</strong> là dự án thực hành môn Ứng dụng Web
            bằng React, kết hợp Component, State, Form, REST API, Bản đồ Check-in và
            React Router (SPA).
          </p>

          <div className="dev-github-box">
            <span>🔗 GitHub dự án:</span>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="dev-github-link"
            >
              {GITHUB_URL}
            </a>
          </div>
        </div>
      </article>
    </section>
  );
}
