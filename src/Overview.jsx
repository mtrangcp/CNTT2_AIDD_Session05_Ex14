import {useEffect, useState} from 'react';

function todayInVietnam() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({type, value}) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export default function Overview() {
  const [date, setDate] = useState(todayInVietnam);
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const responses = await Promise.all(
          ['/api/rooms', '/api/bookings'].map((url) =>
            fetch(url, {signal: controller.signal}),
          ),
        );
        if (responses.some((response) => !response.ok)) throw new Error('API error');
        const [rooms, bookings] = await Promise.all(
          responses.map((response) => response.json()),
        );
        setData({rooms, bookings});
      } catch (err) {
        if (err.name !== 'AbortError') setError(true);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const bookings = data?.bookings
    .filter((booking) => booking.date === date)
    .sort((a, b) => a.startTime.localeCompare(b.startTime) || a.id - b.id) ?? [];

  return (
    <section>
      <label className="overview-date">
        Ngày đang xem
        <input
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value || todayInVietnam())}
        />
        <small>Giờ Việt Nam (UTC+7)</small>
      </label>
      {error ? (
        <p className="error-text" role="alert">
          Không thể tải dữ liệu tổng quan. Vui lòng thử lại sau.
        </p>
      ) : !data ? (
        <p className="status-text" role="status">Đang tải dữ liệu...</p>
      ) : (
        <>
          <div className="overview-stats">
            <article className="room-card">
              <span>Tổng số phòng</span>
              <strong>{data.rooms.length}</strong>
            </article>
            <article className="room-card">
              <span>Lịch đặt trong ngày</span>
              <strong>{bookings.length}</strong>
            </article>
            <article className="room-card">
              <span>Phòng có lịch</span>
              <strong>{new Set(bookings.map((booking) => booking.roomId)).size}</strong>
            </article>
          </div>
          <h2 className="overview-heading">Danh sách khung giờ</h2>
          {bookings.length === 0 ? (
            <div className="empty-state">Không có lịch đặt trong ngày này.</div>
          ) : (
            <div className="booking-list">
              {bookings.map((booking) => (
                <article className="booking-card" key={booking.id}>
                  <div>
                    <h3 className="booking-title">{booking.title}</h3>
                    <p className="booking-room">{booking.roomName}</p>
                    <p className="booking-time">{booking.startTime} – {booking.endTime}</p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
