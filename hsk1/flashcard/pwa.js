// Cài app lên màn hình chính và mở được khi mất mạng. File này chỉ khai báo, app.js gọi initPwa().
let installEvent = null;

function renderInstall() {
  const installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = isIos();
  $('installBox').hidden = installed || !(installEvent || ios);
  $('install').hidden = !installEvent;
  $('installIos').hidden = !!installEvent || !ios;
}
function initPwa() {
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; renderInstall(); });
  addEventListener('appinstalled', () => { installEvent = null; renderInstall(); note(tr('Đã cài app lên máy.')); });
  $('install').onclick = async () => {
    const e = installEvent;
    installEvent = null; // mỗi sự kiện chỉ dùng được một lần
    await e.prompt();
    renderInstall();
  };
  renderInstall();
  if (!('serviceWorker' in navigator) || !location.protocol.startsWith('http')) return;
  navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
  navigator.serviceWorker.ready.then(r => {
    if (!navigator.connection?.saveData) r.active.postMessage('audio'); // người dùng bật tiết kiệm dữ liệu thì không tải trước
    // Lưu sẵn các trò chơi ở thư mục riêng
    for (const game of ['restaurant', 'journey']) navigator.serviceWorker.register(`../${game}/sw.js`).catch(e => console.warn('SW', e));
  });
}
