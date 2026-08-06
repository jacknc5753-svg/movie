# CineHub - Movie Website

Website phim front-end thuần HTML, CSS và JavaScript, phù hợp để deploy bằng GitHub Pages.

## Cấu trúc

- `index.html` — giao diện chính
- `style.css` — toàn bộ CSS responsive
- `script.js` — dữ liệu phim, tìm kiếm, lọc thể loại, modal xem phim

## Chạy trên máy

Mở trực tiếp file `index.html` bằng trình duyệt.

## Đưa lên GitHub Pages

1. Tạo repository mới trên GitHub.
2. Upload `index.html`, `style.css`, `script.js` vào repository.
3. Vào **Settings → Pages**.
4. Trong **Build and deployment**, chọn:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
5. Bấm **Save**.
6. GitHub sẽ tạo đường dẫn website dạng:
   `https://TEN_GITHUB.github.io/TEN_REPOSITORY/`

## Thay danh sách phim

Mở `script.js`, sửa mảng `movies`.

Ví dụ:

```js
{
  title: "Tên phim",
  year: 2026,
  genre: "action",
  genreName: "Hành động",
  rating: 8.5,
  color: "linear-gradient(145deg,#111,#333)"
}
```

## Thêm video

Trong `index.html`, phần `.video-placeholder` có thể được thay bằng:

```html
<video controls width="100%">
  <source src="assets/movie.mp4" type="video/mp4">
</video>
```

Chỉ sử dụng video, poster và nội dung mà bạn có quyền đăng tải.
