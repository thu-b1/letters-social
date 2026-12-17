# 📨 Letters Social Mini – Tài Liệu Giải Thích Code & Luồng Chạy (Bản Gọn Dễ Nhớ)

Dự án mạng xã hội mini xây dựng bằng **React + Vite** (Thực hành Buổi 5 – Môn Ứng dụng Web).
Toàn bộ dự án đã được tối giản gọn gàng chỉ còn **7 Component chính**, rất ngắn và dễ giải thích khi vấn đáp.

---

## 1. Lệnh Chạy Dự Án

```bash
cd letters-social
npm install
npm run dev
```

---

## 2. Cấu Trúc File (Chỉ Gồm Các File Cốt Lõi, Rất Dễ Nhớ)

```text
src/
├── main.jsx                    # Gắn <App /> vào thẻ #root trong index.html
├── index.css                   # Giao diện Sáng/Tối (Dark Mode) & bố cục trang
├── App.jsx                     # Trung tâm giữ toàn bộ State & các hàm xử lý sự kiện
├── data/posts.js               # Mảng dữ liệu 5 bài viết mẫu ban đầu (initialPosts)
├── utils/search.js             # Hàm xóa dấu tiếng Việt để tìm tên không dấu
└── components/
    ├── Header.jsx              # Logo máy bay giấy, Ô tìm kiếm, 3 Tab, Nút Ẩn bảng tin, Menu 3 gạch
    ├── CreatePostBox.jsx       # Khung soạn bài: Nút "🖼️ Ảnh" & nút "Đăng bài"
    ├── NewsFeed.jsx            # Vẽ danh sách bài viết bằng map() + useEffect theo dõi Mount/Unmount
    ├── PostCard.jsx            # Hiển thị 1 bài viết: Thả 4 cảm xúc (👍❤️😆😮), Bình luận, Lưu bài
    ├── ProfilePage.jsx         # Trang cá nhân của mình: Đổi avatar từ máy, sửa tên/tiểu sử, xem bài riêng
    ├── MenuDrawer.jsx          # Menu 3 gạch (☰): Lối tắt nhanh, bật Dark Mode, quản lý tài khoản
    └── Footer.jsx              # Chân trang
```

---

## 3. Luồng Đi Của Dữ Liệu (Chỉ Nhớ 1 Quy Tắc Duy Nhất)

> **"Dữ liệu truyền từ Cha xuống Con qua `Props` — Sự kiện bấm nút báo từ Con ngược lên Cha qua hàm `Callback`."**

```text
App.jsx (Giữ State: posts, userProfile, showFeed, searchQuery, darkMode)
   │
   ├──▶ Truyền Props xuống ──▶ Header.jsx / CreatePostBox.jsx / NewsFeed.jsx ──▶ PostCard.jsx
   │
   ▲
   └─── Gọi Callback báo lên ◀── Khi người dùng bấm "Đăng bài", Thả cảm xúc, Bình luận, Tìm kiếm
        (App.jsx cập nhật State bất biến bằng setPosts -> React tự động vẽ lại giao diện!)
```

---

## 4. Nút "Đăng Bài" Ở Đâu & Chạy Như Thế Nào?

- **Vị trí code của nút bấm:** Nằm trong file `src/components/CreatePostBox.jsx`:
  - **Nút chọn `🖼️ Ảnh` từ máy:** dòng `94–100` → mở hộp chọn ảnh `<input type="file" accept="image/*" multiple>` (dòng `41`) → hàm `handleFileChange` (dòng `9`) dùng `URL.createObjectURL(file)` biến ảnh trong máy thành link hiển thị ngay mà không cần Backend.
  - **Nút `Đăng bài`:** dòng `102–104` (`<button type="submit" className="fb-post-submit">Đăng bài</button>`).
- **Khung đăng bài này xuất hiện ở 2 nơi trên màn hình:**
  1. Ngay đầu **Bảng tin Trang chủ** (`src/App.jsx`, dòng `255`).
  2. Ngay trong **Trang cá nhân của mình** (`src/components/ProfilePage.jsx`, dòng `133`).
  *(Ngoài ra trong **Menu 3 gạch** `MenuDrawer.jsx` dòng `75` có lối tắt `✍️ Đăng bài mới` tự cuộn và trỏ chuột vào ô nhập bài).*
- **3 bước diễn ra khi bấm nút `Đăng bài`:**
  1. Form gọi hàm `handleSubmit` tại `CreatePostBox.jsx` (dòng `23`).
  2. `handleSubmit` gửi `{ content, images }` ngược lên `App.jsx` thông qua prop `onCreatePost`.
  3. Hàm `handleCreatePost` trong `App.jsx` (dòng `89`) tạo object `newPost` mới rồi thêm vào đầu danh sách bằng State bất biến:
     ```js
     setPosts(prev => [newPost, ...prev]);
     ```
     → Bài mới hiện ngay lên đầu bảng tin, đồng thời tiêu đề tab trình duyệt tự cộng thêm 1 bài viết!

---

## 5. Giải Thích Ngắn Gọn 4 Chức Năng Giảng Viên Chắc Chắn Hỏi

### ① Vòng đời Component & `useEffect` (Trọng tâm đề Buổi 5)
- **Trong `App.jsx` (dòng `67`):**
  ```js
  useEffect(() => {
    document.title = `Letters Social - ${posts.length} bài viết`;
  }, [posts.length]);
  ```
  → Chỉ chạy khi số lượng bài viết `posts.length` thay đổi để cập nhật tên tab trình duyệt.
- **Trong `NewsFeed.jsx` (dòng `19`):**
  ```js
  useEffect(() => {
    console.log("NewsFeed: effect setup");
    return () => console.log("NewsFeed: effect cleanup");
  }, []);
  ```
  → Khi bấm nút **`Ẩn bảng tin`** trên `Header`, biến `showFeed` thành `false`, `NewsFeed` bị gỡ khỏi màn hình (**Unmount**) và Console in ra `effect cleanup`. Bấm **`Hiện bảng tin`** thì gắn lại (**Mount**) và in `effect setup`.

### ② Thả 4 Cảm Xúc Bất Biến (`👍 Thích`, `❤️ Yêu thích`, `😆 Haha`, `😮 Wow`)
- Giao diện chọn 4 icon nằm ở `PostCard.jsx` (dòng `141–195`).
- Khi chọn 1 cảm xúc, hàm `updatePostReaction` ở `App.jsx` (dòng `39`) tạo bản sao `{ ...post.reactions }`, trừ 1 ở cảm xúc cũ (nếu có), cộng 1 vào cảm xúc mới và dùng `prev.map(...)` trả về mảng mới (**tuyệt đối không sửa trực tiếp `post.likes++`** vì State trong React phải bất biến).

### ③ Tìm Tên Tiếng Việt Không Dấu (`src/utils/search.js`)
- Dùng `.normalize("NFD").replace(/[\u0300-\u036f]/g, "")` để tách và xóa dấu tiếng Việt, kết hợp đổi `đ → d`.
- Tách từ khóa thành từng từ rời nên gõ **`tran bao`** hay **`quoc bao`** đều lọc ra đúng bài của **`Trần Quốc Bảo`**.

### ④ Trang Cá Nhân & Menu 3 Gạch (`ProfilePage.jsx` & `MenuDrawer.jsx`)
- Dùng biến State `currentView` (`"feed"` hoặc `"profile"`) trong `App.jsx` để chuyển qua lại giữa **Bảng tin** và **Trang cá nhân** ngay tức thì không cần tải lại trang.
- Trên **Trang cá nhân**, lọc riêng bài của mình bằng `posts.filter(p => p.isOwn)`, cho phép đổi ảnh đại diện từ máy (`📷`) và sửa Tên / Tiểu sử (tự đồng bộ tên mới lên mọi bài viết của mình).
