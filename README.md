# toroieno.github.io

Tổng hợp các dự án cá nhân, chạy trên GitHub Pages: <https://toroieno.github.io>

| Dự án | Nội dung | Link |
|---|---|---|
| `hsk1/flashcard` | Học từ vựng HSK 1, 2, 3 (chuẩn HSK 3.0) bằng thẻ, bài tập và trò chơi | [Mở](https://toroieno.github.io/hsk1/flashcard/) |
| `hsk1/restaurant` | Trò chơi luyện nghe: khách gọi món bằng tiếng Trung, bạn mang món và tính tiền, 6 ngày khó dần. Dùng chung bản thu âm với `hsk1/flashcard` | [Mở](https://toroieno.github.io/hsk1/restaurant/) |
| `hsk1/journey` | Trò nhập vai: Ngộ Không đánh yêu quái bằng nghĩa, thanh điệu và câu, có 2 khu (Bạch Hổ Lĩnh, Hỏa Diệm Sơn). Dùng từ vựng và bản thu của `hsk1/flashcard` | [Mở](https://toroieno.github.io/hsk1/journey/) |
| `hsk1/exam/tiengtrungnhatanh` | Bài luyện HSK 1 (3.0), 15 bài. [Nguồn và ghi chú](hsk1/exam/tiengtrungnhatanh/README.md) | [Mở](https://toroieno.github.io/hsk1/exam/tiengtrungnhatanh/) |
| `wedding/bau-kieu` | Trang cưới Báu & Kiều | [Mở](https://toroieno.github.io/wedding/bau-kieu/) |

Mọi trang đều là HTML, CSS và JavaScript thuần, không cần cài thư viện hay build.

## Chạy trên máy

```
python -m http.server 8000
```

Mở <http://localhost:8000>. Có thể mở thẳng file `index.html`, nhưng khi đó flashcard không đăng nhập được và không dùng được khi mất mạng.

## Thêm dự án mới

1. Tạo thư mục, ví dụ `ten-nhom/ten-du-an/`, có file `index.html` bên trong.
2. Thêm vào danh sách `ROOT` trong [index.html](index.html) ở thư mục gốc:

   ```js
   { name: 'ten-nhom', note: 'Mô tả nhóm', items: [
     { name: 'ten-du-an', note: 'Mô tả dự án', icon: 'ten-nhom/ten-du-an/icon.png' },
   ] },
   ```

   `name` phải trùng tên thư mục. Muốn hiện tên khác thì thêm `title: 'Tên hiển thị'`. Không có ảnh thì thay `icon` bằng `text: 'A'` để dùng một chữ làm biểu tượng.
3. Commit và push. GitHub Pages tự cập nhật.

## Flashcard

- **Từ vựng:** sửa trong `words.js` (HSK 1), `words2.js` (HSK 2) và `words3.js` (HSK 3). Cách ghi mỗi dòng có ở đầu file `words.js`.
- **Bộ thủ:** sửa trong `radicals.js`.
- **Hán Việt, cấu tạo chữ, mẹo nhớ:** sửa trong `chars.js`, mỗi chữ Hán một dòng. Từ có âm riêng (như 爱好 là "ái hiếu") sửa trong bảng `HANVIET` của `detail.js`.
- **Cách dùng (ngữ pháp):** sửa trong `grammar.js`, mỗi từ một dòng. Từ nào không có dòng thì trang chi tiết tự bỏ phần này.
- Thêm từ có chữ Hán mới thì thêm một dòng cho chữ đó vào `chars.js`.
- **Đánh giá trình độ:** mốc đạt cấp và số câu của bài kiểm tra nằm ở đầu `dashboard.js`.
- **Tiến độ:** lưu trong trình duyệt. Nếu đăng nhập thì đồng bộ qua Firebase, quy tắc truy cập nằm trong `firestore.rules`.
- **Dùng khi mất mạng:** do `sw.js` xử lý. Thêm file mới vào app thì thêm tên file vào danh sách `CORE`. Hai trò `restaurant` và `journey` có `sw.js` riêng, dùng chung phần lưu file `sw-cache.js`.
- **Mã dùng chung:** `lang.js` (từ vựng, pinyin, âm thanh, tách câu) dùng cho flashcard và `journey`. `link.js` giúp hai trò đọc và ghi dữ liệu học của flashcard.
- **Từ trên màn hình khóa:** `push.js` đăng ký nhận thông báo, `push/send.mjs` gửi theo giờ. Xem phần bên dưới.

### Cài đặt gửi thông báo

GitHub Actions chạy [flashcard-push.yml](.github/workflows/flashcard-push.yml) mỗi 30 phút. Làm một lần:

1. Dán nội dung `hsk1/flashcard/firestore.rules` vào Firebase Console > Firestore > Rules, bấm Publish.
2. Trong GitHub, mở Settings > Secrets and variables > Actions, thêm hai secret:
   - `VAPID_PRIVATE_KEY`: khóa bí mật đi cùng `PUSH_PUBLIC` trong `push.js`.
   - `FIREBASE_SERVICE_ACCOUNT`: toàn bộ nội dung file JSON lấy ở Firebase Console > Project settings > Service accounts > Generate new private key.
3. Mở tab Actions, chọn "Gửi từ vựng", bấm Run workflow để thử.

Không đưa hai khóa này vào mã nguồn. GitHub tự tắt lịch chạy nếu kho không có thay đổi nào trong 60 ngày, khi đó vào tab Actions để bật lại.

## Giấy phép dữ liệu

- Giọng đọc: [Audio-CMN](https://github.com/hugolpz/audio-cmn), CC BY-SA 4.0. Chi tiết trong [LICENSE.txt](hsk1/flashcard/audio/LICENSE.txt).
- Nét chữ: [Hanzi Writer](https://hanziwriter.org) (MIT) và Make Me a Hanzi ([Arphic Public License](hsk1/flashcard/vendor/strokes.LICENSE.txt)).
- Cấu tạo chữ: tham khảo [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) (LGPL 3.0), đã rút gọn và sửa đổi. Hán Việt: đối chiếu với [hanviet-pinyin-wordlist](https://github.com/ph0ngp/hanviet-pinyin-wordlist) (MIT).
- Bài luyện HSK 1: nội dung, tranh và âm thanh gốc thuộc về Trung tâm Hán ngữ Nhật Anh.
