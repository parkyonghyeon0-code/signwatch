// 알림 전용 서비스 워커. 아무것도 저장(캐시)하지 않는다: fetch 처리기를 넣으면 예전 결과가 최신처럼 보일 수 있다.
self.addEventListener('push', (event) => {
  let data = {}
  try {
    data = event.data.json()
  } catch {
    // 내용이 없거나 깨져도 알림은 보여야 한다
  }
  event.waitUntil(
    self.registration.showNotification(data.title || '징후관측소', {
      body: data.body || '사이트에서 내용을 확인해 주세요.',
      icon: 'icon-192.png',
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(self.clients.openWindow(self.registration.scope))
})
