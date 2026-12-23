import React from 'react';

export default function App() {
  return (
    <div className="app">
      <header>
        <h1>🎵 PITA MV KARAOKE PRO</h1>
        <p>STUDIO SÁNG TẠO ÂM NHẠC</p>
      </header>

      <main>
        <h2>Xin chào! 👋</h2>
        <p>Hãy bắt đầu sáng tạo MV và Karaoke của bạn.</p>

        <section className="tools">
          <div className="tool">🎬<h3>Dựng MV</h3><p>Ghép ảnh và video</p></div>
          <div className="tool">🎤<h3>Karaoke AI</h3><p>Đồng bộ lời bài hát</p></div>
          <div className="tool">🎧<h3>Hiệu ứng âm thanh</h3><p>Lofi, Echo, Reverb</p></div>
          <div className="tool">💿<h3>Sóng nhạc</h3><p>Đĩa nhạc chuyển động</p></div>
        </section>

        <button onClick={() => alert('Chức năng đang được phát triển!')}>
          BẮT ĐẦU SÁNG TẠO
        </button>
      </main>

      <footer>© PITA MV KARAOKE PRO</footer>
    </div>
  );
}
