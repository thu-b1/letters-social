import { Link } from "react-router-dom";

export default function HelpPage() {
  return (
    <section className="spa-page-section">
      <div className="about-project-card">
        <div className="spa-map-title-row">
          <h2>❓ Trợ giúp & Hướng dẫn sử dụng (SPA 5.0)</h2>
          <Link to="/" className="spa-back-link">
            ← Về Trang chủ
          </Link>
        </div>

        <p className="about-project-sub">
          Hướng dẫn nhanh các tuyến đường (Routes) và cơ chế giữ State trong Letters Social Mini 5.0:
        </p>

        <div className="milestone-list">
          <div className="milestone-item">
            <span className="milestone-ver">Tuyến / (Trang chủ)</span>
            <strong>Bảng tin cộng đồng & Bộ lọc</strong>
            <p>
              Xem danh sách bài viết kết hợp dữ liệu cục bộ và REST API, lọc theo chủ đề, lọc bài
              đã thích, tìm kiếm không dấu, bình luận và thả 4 cảm xúc.
            </p>
          </div>

          <div className="milestone-item">
            <span className="milestone-ver">Tuyến /map → /create</span>
            <strong>Chọn vị trí Check-in liên trang không mất dữ liệu</strong>
            <p>
              Khi chọn một địa điểm ở trang <Link to="/map">Bản đồ (/map)</Link> rồi chuyển sang{" "}
              <Link to="/create">Đăng bài (/create)</Link>, vị trí vừa chọn vẫn được giữ nguyên
              để gắn vào bài viết mới vì State được quản lý tập trung tại Component cha{" "}
              <code>App</code>.
            </p>
          </div>

          <div className="milestone-item">
            <span className="milestone-ver">Tuyến /profile & /about</span>
            <strong>Hồ sơ tài khoản & Trang cá nhân Nhà phát triển</strong>
            <p>
              Xem và chỉnh sửa trang Home của từng tài khoản tại{" "}
              <Link to="/profile">/profile</Link>, hoặc xem thông tin chi tiết về nhà phát triển
              và lộ trình công nghệ của dự án tại <Link to="/about">/about</Link>.
            </p>
          </div>

          <div className="milestone-item">
            <span className="milestone-ver">Lưu ý về SPA & Làm mới trang (F5)</span>
            <strong>Vì sao chuyển trang bằng Menu không mất bài nhưng bấm F5 lại tải lại từ đầu?</strong>
            <p>
              Điều hướng bằng <code>Link</code> / <code>NavLink</code> chỉ thay đổi Component
              hiển thị ngay trên trình duyệt nên <code>posts</code> và trạng thái Like trong
              React State được bảo toàn. Khi bấm F5 (Refresh toàn trang), bộ nhớ JavaScript được
              khởi tạo lại từ đầu do ứng dụng hiện chưa kết nối Database lưu trữ bền vững.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
