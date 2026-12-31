export const initialAccounts = [
  {
    id: "acc-0",
    name: "Thư",
    role: "Tài khoản chính",
    district: "Quận Tân Phú, TP.HCM",
    coords: [106.6281, 10.7751],
    bio: "Sinh viên lớp Ứng dụng Web · Yêu thích ReactJS, REST API & Mapbox 🚀",
    avatarColor: "#4f46e5",
    coverBg: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 50%, #ec4899 100%)",
    avatarUrl: null
  },
  {
    id: "acc-1",
    name: "Nguyễn Minh Anh",
    role: "Thành viên tích cực",
    district: "Quận 3, TP.HCM",
    coords: [106.6881, 10.7844],
    bio: "Đam mê Conditional Rendering, chia sẻ kiến thức Frontend mỗi ngày ✨",
    avatarColor: "#2563eb",
    coverBg: "linear-gradient(135deg, #1d4ed8 0%, #0284c7 55%, #06b6d4 100%)",
    avatarUrl: null
  },
  {
    id: "acc-2",
    name: "Trần Quốc Bảo",
    role: "Lớp trưởng",
    district: "TP. Thủ Đức, TP.HCM",
    coords: [106.7718, 10.8506],
    bio: "Khám phá hệ sinh thái Vite, tối ưu Component & kết nối API thực tế ⚡",
    avatarColor: "#7c3aed",
    coverBg: "linear-gradient(135deg, #6d28d9 0%, #9333ea 50%, #db2777 100%)",
    avatarUrl: null
  },
  {
    id: "acc-3",
    name: "Lê Hoài Nam",
    role: "Sinh viên CNTT",
    district: "Quận Bình Thạnh, TP.HCM",
    coords: [106.7109, 10.8015],
    bio: "Thiết kế giao diện tái sử dụng bằng Props và bố cục linh hoạt 🧩",
    avatarColor: "#db2777",
    coverBg: "linear-gradient(135deg, #be185d 0%, #e11d48 50%, #f97316 100%)",
    avatarUrl: null
  },
  {
    id: "acc-4",
    name: "Phạm Thu Hà",
    role: "Đóng góp nổi bật",
    district: "Quận 7, TP.HCM",
    coords: [106.7218, 10.734],
    bio: "Giữ chuẩn State bất biến, luồng dữ liệu một chiều & tích hợp bản đồ số 🗺️",
    avatarColor: "#059669",
    coverBg: "linear-gradient(135deg, #047857 0%, #059669 50%, #0284c7 100%)",
    avatarUrl: null
  },
  {
    id: "acc-5",
    name: "Võ Gia Huy",
    role: "Admin nhóm học tập",
    district: "Quận 10, TP.HCM",
    coords: [106.6679, 10.7726],
    bio: "Đồng hành phát triển Letters Social Mini từ phiên bản 1.0 lên 4.1 🎯",
    avatarColor: "#d97706",
    coverBg: "linear-gradient(135deg, #b45309 0%, #ea580c 50%, #dc2626 100%)",
    avatarUrl: null
  }
];

export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    time: "08:30",
    topic: "Học tập",
    content:
      "Hôm nay bắt đầu học Conditional Rendering trong React! Phân biệt rõ khi nào dùng câu lệnh if trước return, khi nào dùng toán tử ba ngôi (? :) và toán tử && trong JSX giúp code gọn gàng, dễ đọc hơn rất nhiều.",
    images: [],
    likes: 14,
    liked: false,
    reactions: { like: 10, love: 3, haha: 1, wow: 0 },
    reaction: null,
    saved: false,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:35", text: "Chuẩn luôn, bài dài còn có thêm nút Xem thêm / Thu gọn nữa!" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    time: "09:15",
    topic: "Công nghệ",
    content: "Mình vừa kết hợp Vite với React Component và truyền dữ liệu qua Props thành công.",
    images: [],
    likes: 27,
    liked: false,
    reactions: { like: 18, love: 6, haha: 2, wow: 1 },
    reaction: null,
    saved: true,
    comments: []
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    time: "10:00",
    topic: "Học tập",
    content: "Props giúp tái sử dụng giao diện: chỉ viết một PostCard mà hiển thị được cả danh sách.",
    images: [],
    likes: 12,
    liked: false,
    reactions: { like: 9, love: 2, haha: 0, wow: 1 },
    reaction: null,
    saved: false,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    time: "11:20",
    topic: "Công nghệ",
    content:
      "Khi quản lý trạng thái Like và bộ lọc chủ đề, việc đặt State ở component cha App giúp đồng bộ dữ liệu một chiều xuống cả thanh lọc lẫn từng thẻ bài viết bên dưới mà không bao giờ bị lệch số liệu.",
    images: [],
    likes: 39,
    liked: false,
    reactions: { like: 22, love: 11, haha: 4, wow: 2 },
    reaction: null,
    saved: false,
    comments: [
      { id: 102, author: "Võ Gia Huy", time: "11:28", text: "Dùng map() và filter() với State bất biến là chuẩn bài luôn!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    time: "13:45",
    topic: "Chia sẻ",
    content: "Cùng nâng cấp Letters Social Mini lên phiên bản 4.1 tích hợp bản đồ Mapbox và trang Home riêng cho từng tài khoản nhé!",
    images: [],
    likes: 23,
    liked: false,
    reactions: { like: 14, love: 6, haha: 2, wow: 1 },
    reaction: null,
    saved: false,
    comments: []
  }
];
