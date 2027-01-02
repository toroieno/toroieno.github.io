# toroieno.github.io

Tổng hợp các dự án cá nhân, chạy trên GitHub Pages: <https://toroieno.github.io>

| Dự án | Nội dung | Link |
|---|---|---|
| `hsk1/flashcard` | Học từ vựng HSK 1, 2, 3 (chuẩn HSK 3.0) bằng thẻ, bài tập và trò chơi | [Mở](https://toroieno.github.io/hsk1/flashcard/) |
| `hsk1/restaurant` | Trò chơi luyện nghe: khách gọi món bằng tiếng Trung, bạn mang món và tính tiền, 6 ngày khó dần. Dùng chung bản thu âm với `hsk1/flashcard` | [Mở](https://toroieno.github.io/hsk1/restaurant/) |
| `hsk1/journey` | Trò nhập vai: Ngộ Không đánh yêu quái bằng nghĩa, thanh điệu và câu, có 3 khu (Bạch Hổ Lĩnh, Hỏa Diệm Sơn, Động Bàn Tơ). Dùng từ vựng và bản thu của `hsk1/flashcard` | [Mở](https://toroieno.github.io/hsk1/journey/) |
| `hsk1/exam/tiengtrungnhatanh` | Bài luyện HSK 1 (3.0), 15 bài. [Nguồn và ghi chú](hsk1/exam/tiengtrungnhatanh/README.md) | [Mở](https://toroieno.github.io/hsk1/exam/tiengtrungnhatanh/) |
| `games/vgvd` | Tỷ lệ thắng, chọn, cấm của tướng Vương Giả Vinh Diệu, tự cập nhật hằng ngày | [Mở](https://toroieno.github.io/games/vgvd/) |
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

## Vương Giả Vinh Diệu

- **Số liệu:** `data.js` do `update.mjs` tạo ra, đừng sửa tay. Workflow `vgvd-data.yml` chạy lúc 9:17 và 12:47 mỗi ngày, có số liệu mới thì commit thẳng vào `main`. Muốn chạy ngay thì vào tab Actions, chọn workflow rồi bấm Run workflow.
- **Mức rank:** 5 mức theo nguồn. Khóa nằm ở `MODES` trong `update.mjs`, tên và mô tả ở `SEGS` trong `app.js`.
- **Cấm chọn:** cách tính và các mốc nằm ở đầu `draft.js`. Khắc chế ở `matchups.js` do `matchups.mjs` tạo ra, workflow lấy lại mỗi 7 ngày.
- **Phiên bản:** thay đổi tướng và trang bị ở `updates.js` do `updates.mjs` tạo ra, lấy lại mỗi 3 ngày. Bản dịch ở `terms.js`, câu chưa có trong đó thì trang hiện nguyên văn tiếng Trung.
- **Của tôi:** hồ tướng và nhật ký trận nằm trong `me.js`, lưu ở trình duyệt của người dùng (khóa `vgvd-me`). Lý do thua và lời khuyên sửa trong `WHY`, các mốc nhắc nhở ở đầu file.
- **Tên tướng:** sửa trong `names.js`. Tướng chưa có trong đó thì trang hiện tên Trung.
- **Nguồn:** 天元之弈数据站 (yêu cầu ghi rõ nguồn) và pvp.qq.com. Nguồn lỗi thì workflow báo lỗi và trang giữ số liệu cũ.

## Flashcard

- **Từ vựng:** sửa trong `words.js` (HSK 1), `words2.js` (HSK 2) và `words3.js` (HSK 3). Từ ngoài HSK (như tên nước, câu chúc Tết) thêm vào `TOPICS_EXTRA` ở cuối `words2.js`, app sẽ gắn nhãn "Mở rộng". Từ trong game Vương Giả Vinh Diệu ở `words4.js`, nhãn "Game". Cách ghi mỗi dòng có ở đầu file `words.js`.
- **Bộ thủ:** sửa trong `radicals.js`.
- **Hán Việt, cấu tạo chữ, mẹo nhớ:** sửa trong `chars.js`, mỗi chữ Hán một dòng. Từ có âm riêng (như 爱好 là "ái hiếu") sửa trong bảng `HANVIET` của `detail.js`.
- **Cách dùng (ngữ pháp):** sửa trong `grammar.js`, mỗi từ một dòng. Từ nào không có dòng thì trang chi tiết tự bỏ phần này.
- Thêm từ có chữ Hán mới thì thêm một dòng cho chữ đó vào `chars.js`.
- **Đánh giá trình độ:** mốc đạt cấp và số câu của bài kiểm tra nằm ở đầu `dashboard.js`.
- **Mục tiêu theo ngày:** cách chia số từ mới nằm trong `goal.js`.
- **Đọc đoạn ngắn:** bài đọc nằm trong `stories.js`. Sau khi sửa, gõ `storyErrors()` trong Console của trình duyệt, kết quả rỗng là đúng.
- **Ôn từ hay sai:** cách chọn từ dễ nhầm và số từ mỗi lượt nằm trong `hard.js`. Từ vào danh sách khi số lượt sai đạt `HARD` trong `app.js`.
- **Thi thử HSK 1:** đề nằm trong `exams.js`, bản tiếng Anh trong `en/exams.js`. Sau khi sửa, gõ `examErrors()` trong Console, kết quả rỗng là đúng. Thời gian và điểm đạt nằm ở đầu `exam.js`.
- **Màu giao diện:** `theme.js` có giao diện mặc định và giao diện năm con Dê 2027 (đổi trong Cài đặt, ai chưa chọn thì dùng giao diện cuối cùng trong `THEMES`), ngày Tết và ngọn lửa của chuỗi ngày học. Bảng màu nằm ở cuối `style.css`. Trong CSS, `--green` là màu chính (có thể là đỏ), `--ok` là màu của đáp án đúng.
- **Tập đặt câu:** 30 khung câu HSK 1 nằm trong `frames.js`, gồm cả bản tiếng Anh. Sau khi sửa, gõ `frameErrors()` trong Console, kết quả rỗng là đúng. Cách chấm và mốc "dùng được" nằm trong `compose.js`.
- **Câu của tôi:** các mục và câu mẫu nằm trong `mine.js`. Thông tin người học nhập chỉ lưu trên máy họ. Kiểm tra bằng `mineErrors()`.
- **Câu cứu nguy:** sửa trong `rescue.js`, kiểm tra bằng `rescueErrors()`.
- **Nói theo và nghe lại:** `talk.js`. Bản ghi âm không lưu và không gửi đi.
- **Tình huống thật:** các hội thoại nằm trong `SCENES` của `scenes.js`, phần chạy ở `scene.js`. Kiểm tra bằng `sceneErrors()`.
- **Phản xạ 8 giây:** câu hỏi nằm trong `QUICK` của `scenes.js`, phần chạy ở `quick.js`. Kiểm tra cũng bằng `sceneErrors()`.
- **Bài hôm nay:** 3 bước trên trang chính (học từ, dùng từ, nói) và cách chọn nội dung mỗi ngày nằm trong `lesson.js`.
- **Tab Luyện tập:** danh sách `PRACTICE` trong `practice.js`. Thêm phần học mới thì thêm một dòng.
- **Mốc chuỗi ngày:** các mốc 7, 30, 100, 365 ngày và câu chúc nằm ở đầu `milestone.js`.
- **Tiến độ:** lưu trong trình duyệt. Nếu đăng nhập thì đồng bộ qua Firebase, quy tắc truy cập nằm trong `firestore.rules`.
- **Dùng khi mất mạng:** do `sw.js` xử lý. Thêm file mới vào app thì thêm tên file vào danh sách `CORE`. Hai trò `restaurant` và `journey` có `sw.js` riêng, dùng chung phần lưu file `sw-cache.js`.
- **Mã dùng chung:** `lang.js` (từ vựng, pinyin, âm thanh, tách câu) dùng cho flashcard và `journey`. `link.js` giúp hai trò đọc và ghi dữ liệu học của flashcard.
- **Từ trên màn hình khóa:** `push.js` đăng ký nhận thông báo, `push/send.mjs` gửi theo giờ. Xem phần bên dưới.

### Cài đặt gửi thông báo

GitHub Actions chạy [flashcard-push.yml](.github/workflows/flashcard-push.yml) để gửi. Làm một lần:

1. Dán nội dung `hsk1/flashcard/firestore.rules` vào Firebase Console > Firestore > Rules, bấm Publish.
2. Trong GitHub, mở Settings > Secrets and variables > Actions, thêm hai secret:
   - `VAPID_PRIVATE_KEY`: khóa bí mật đi cùng `PUSH_PUBLIC` trong `push.js`.
   - `FIREBASE_SERVICE_ACCOUNT`: toàn bộ nội dung file JSON lấy ở Firebase Console > Project settings > Service accounts > Generate new private key.
3. Mở tab Actions, chọn "Gửi từ vựng", bấm Run workflow để thử.

Không đưa hai khóa này vào mã nguồn.

### Nhận góp ý qua mail

Góp ý lưu trong Firestore (`feedback`). `push/feedback.mjs` chạy cùng workflow ở trên, gom các góp ý mới và gửi về Gmail của chủ app, chậm nhất khoảng 30 phút. Làm một lần:

1. Bật xác minh 2 bước cho tài khoản Google, rồi tạo mật khẩu ứng dụng tại <https://myaccount.google.com/apppasswords>.
2. Trong GitHub, mở Settings > Secrets and variables > Actions, thêm hai secret:
   - `FEEDBACK_GMAIL`: địa chỉ Gmail, vừa để gửi vừa để nhận.
   - `FEEDBACK_GMAIL_PASSWORD`: mật khẩu ứng dụng 16 ký tự, không phải mật khẩu Gmail.
3. Gửi thử một góp ý trong app, rồi chạy workflow "Gửi từ vựng".

Lần chạy đầu gửi cả các góp ý cũ. Mốc đã gửi nằm ở `system/feedback` trong Firestore, xóa tài liệu này thì app gửi lại từ đầu.

### Gửi đúng giờ

Lịch hẹn của GitHub hay chậm hoặc bỏ lượt, nên dùng một Cloudflare Worker (gói miễn phí) gọi mỗi 30 phút. Lịch của GitHub chỉ để dự phòng.

1. Trong GitHub, tạo fine-grained token: chỉ chọn kho này, quyền **Actions: Read and write**.
2. Trong Cloudflare, tạo một Worker và dán nội dung [clock.js](hsk1/flashcard/push/clock.js).
3. Trong Settings của Worker, thêm secret `GITHUB_TOKEN` và Cron Trigger `*/30 * * * *`.
4. Sau tối đa 15 phút cộng một lượt hẹn, tab Actions có lần chạy mới. Lỗi xem ở Settings > Trigger Events > View events.

Khi token hết hạn, tạo token mới và thay secret trong Cloudflare. Worker tự bật lại workflow nếu GitHub tắt vì kho không có thay đổi trong 60 ngày.

## Giấy phép dữ liệu

- Giọng đọc: [Audio-CMN](https://github.com/hugolpz/audio-cmn), CC BY-SA 4.0. Chi tiết trong [LICENSE.txt](hsk1/flashcard/audio/LICENSE.txt).
- Nét chữ: [Hanzi Writer](https://hanziwriter.org) (MIT) và Make Me a Hanzi ([Arphic Public License](hsk1/flashcard/vendor/strokes.LICENSE.txt)). Tên nét: [cnchar-order](https://github.com/theajack/cnchar) ([MIT](hsk1/flashcard/vendor/cnchar.LICENSE.txt)), đã sửa đổi.
- Cấu tạo chữ: tham khảo [Make Me a Hanzi](https://github.com/skishore/makemeahanzi) (LGPL 3.0), đã rút gọn và sửa đổi. Hán Việt: đối chiếu với [hanviet-pinyin-wordlist](https://github.com/ph0ngp/hanviet-pinyin-wordlist) (MIT).
- Bài luyện HSK 1: nội dung, tranh và âm thanh gốc thuộc về Trung tâm Hán ngữ Nhật Anh.

## Tiếng Việt và tiếng Anh

App flashcard và hai trò chơi dùng chung một cài đặt ngôn ngữ (nút Cài đặt, hoặc ở màn hình đầu của trò chơi).

- Trong code viết tiếng Việt: `tr('Đóng')` hoặc ``tr`Học ${n} từ` ``. Thêm bản tiếng Anh vào `hsk1/flashcard/en/ui.js`, khóa là câu tiếng Việt.
- Thêm hoặc sửa từ, chữ, ngữ pháp, đoạn văn thì sửa cả file cùng loại trong `hsk1/flashcard/en/`.
- Phần nào chưa có bản tiếng Anh thì vẫn hiện tiếng Việt.
