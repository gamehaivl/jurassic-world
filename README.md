# GameHaiVL Jurassic World - GitHub Pages Static Export

Bộ code này được tối ưu để chạy trên GitHub Pages từ file HTML WordPress/Flatsome gốc.

## Cấu trúc

```text
.
├── index.html
├── 404.html
├── robots.txt
├── .nojekyll
└── assets/
    ├── css/github-fix.css
    └── js/github-fix.js
```

## Cách deploy lên GitHub Pages

1. Giải nén file ZIP.
2. Upload toàn bộ file/thư mục lên repository GitHub.
3. Vào **Settings → Pages**.
4. Chọn branch `main` và thư mục `/root`.
5. Chờ GitHub Pages build xong rồi mở link.

## Những phần đã fix

- Xóa WordPress admin bar, edit block, wpDiscuz/comment, script admin và script động dễ lỗi.
- Giữ CSS Flatsome/child theme gốc để giao diện sát bản gốc.
- Fix URL `/wp-content/...` và `/wp-includes/...` thành URL đầy đủ `https://gamehaivl.com/...`.
- Thêm CSS fallback để hạn chế vỡ layout khi chạy trên GitHub Pages.
- Thêm JS tĩnh cho menu mobile, mục lục/hash scroll và nút lên đầu trang.
- Nút tải chuyển sang link tĩnh để không phụ thuộc `admin-ajax.php`.
- Có `.nojekyll` để GitHub Pages không xử lý sai file/thư mục.

## Lưu ý

Bản này là HTML tĩnh. Các tính năng cần backend WordPress như bình luận, đăng nhập, Ajax download counter, live search sẽ không chạy trên GitHub Pages.