// Service worker: giúp chơi được khi mất mạng. Cách lưu file giống app flashcard và dùng chung kho với app đó.
// Đăng ký từ trang này, và từ app flashcard (pwa.js) để người chưa mở trò chơi lần nào vẫn chơi được khi mất mạng.
// Thêm file mới vào trò chơi thì thêm vào danh sách dưới đây.
importScripts('../flashcard/sw-cache.js');

gameWorker([
  './', 'icon.png', 'style.css', 'art.js', 'game.js', '../flashcard/audio/index.js', '../flashcard/link.js', '../flashcard/i18n.js', '../flashcard/en/ui.js',
  'audio/pan2.mp3', 'audio/bei1.mp3', 'audio/ping2.mp3', 'audio/yi2.mp3', 'audio/yi4.mp3', 'audio/ni2.mp3'
]);
