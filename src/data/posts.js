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
    content: "Cùng nâng cấp Letters Social Mini lên phiên bản 3.0! Mọi người thử lọc Chủ đề, lọc bài Đã thích và Xem thêm nhé.",
    images: [],
    likes: 23,
    liked: false,
    reactions: { like: 14, love: 6, haha: 2, wow: 1 },
    reaction: null,
    saved: false,
    comments: []
  }
];
