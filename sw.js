// alamat lama: penyimpan luring melepas diri; simpanan gambar dibiarkan, dipakai alamat baru
addEventListener('install', () => skipWaiting()); addEventListener('activate', e => e.waitUntil(registration.unregister().then(() => clients.matchAll({ type: 'window' })).then(c => c.forEach(x => x.navigate(x.url).catch(() => { })))));
