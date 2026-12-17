export const initialPosts = [
  {
    id: 1,
    author: "Nguyễn Minh Anh",
    time: "08:30",
    content: "Hôm nay bắt đầu học React! Chia giao diện theo từng Component nhìn rất gọn và dễ hiểu.",
    images: [],
    likes: 14,
    reactions: { like: 10, love: 3, haha: 1, wow: 0 },
    reaction: null,
    saved: false,
    comments: [
      { id: 101, author: "Trần Quốc Bảo", time: "08:35", text: "Chuẩn luôn, chạy với Vite nhanh cực!" }
    ]
  },
  {
    id: 2,
    author: "Trần Quốc Bảo",
    time: "09:15",
    content: "Mình vừa tạo Component đầu tiên và truyền dữ liệu qua Props thành công.",
    images: [],
    likes: 27,
    reactions: { like: 18, love: 6, haha: 2, wow: 1 },
    reaction: null,
    saved: true,
    comments: []
  },
  {
    id: 3,
    author: "Lê Hoài Nam",
    time: "10:00",
    content: "Props giúp tái sử dụng giao diện: chỉ viết một PostCard mà hiển thị được cả danh sách.",
    images: [],
    likes: 12,
    reactions: { like: 9, love: 2, haha: 0, wow: 1 },
    reaction: null,
    saved: false,
    comments: []
  },
  {
    id: 4,
    author: "Phạm Thu Hà",
    time: "11:20",
    content: "State thay đổi thì giao diện tự động cập nhật ngay lập tức, nhớ giữ tính bất biến của State nhé!",
    images: [],
    likes: 39,
    reactions: { like: 22, love: 11, haha: 4, wow: 2 },
    reaction: null,
    saved: false,
    comments: [
      { id: 102, author: "Võ Gia Huy", time: "11:28", text: "Dùng map() và spread (...) là chuẩn bài Buổi 5 luôn!" }
    ]
  },
  {
    id: 5,
    author: "Võ Gia Huy",
    time: "13:45",
    content: "Cùng hoàn thiện mạng xã hội Letters Social Mini! Mọi người thử Tìm kiếm không dấu, Đăng ảnh và Thả cảm xúc nhé.",
    images: [],
    likes: 23,
    reactions: { like: 14, love: 6, haha: 2, wow: 1 },
    reaction: null,
    saved: false,
    comments: []
  }
];
