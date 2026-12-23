# PITA MV KARAOKE PRO

Studio dựng MV và karaoke chạy trên trình duyệt, hướng tới Android, iOS và máy tính.

## Có trong bản hiện tại

- Nhập nhạc MP3/WAV/M4A/OGG bằng file trên thiết bị.
- Nhập lời TXT hoặc LRC; LRC được đọc timestamp tự động.
- Chỉnh câu hát, mốc bắt đầu/kết thúc, nghe thử từ từng câu và lấy thời gian phát hiện tại.
- Xem trước MV với ảnh hoặc video nền.
- Hiển thị sóng nhạc Spectrum hoặc đĩa than xoay.
- Preset âm thanh: Studio sạch, Lo-fi/Vintage, Vinyl ấm, Echo và ambience dạng delay.
- Chọn tỷ lệ 16:9, 9:16 hoặc 1:1.
- Xuất MP4 nếu MediaRecorder của thiết bị hỗ trợ H.264/AAC; tự dùng WebM khi không hỗ trợ.
- Căn thời gian ước lượng theo độ dài câu và tổng thời lượng bài hát để tạo bản nháp timeline.
- Tích hợp endpoint AI tùy chọn cho hai luồng: nhận diện lời từ audio (`/transcribe`) và căn lời TXT/LRC theo audio (`/align`). Hỗ trợ timestamp từng từ nếu máy chủ trả về `words`.
- PWA có thể cài từ trình duyệt tương thích; cấu hình Capacitor để đóng gói Android.

## Yêu cầu

- Node.js 20.19+ hoặc 22.12+.
- npm.
- Chrome/Edge phiên bản mới trên máy tính; Android Chrome mới để thử PWA.

## Chạy website trên máy

```bash
npm install
npm run dev
```

## Build website

```bash
npm run build
npm run preview
```

Thư mục build là `dist/`.

## Tạo Android APK

```bash
npm install
npm run build
npx cap add android
npx cap sync android
npx cap open android
```

Trong Android Studio: **Build → Build Bundle(s) / APK(s) → Build APK(s)**. APK debug thường nằm tại `android/app/build/outputs/apk/debug/`.

Nếu thư mục `android/` đã tồn tại, bỏ qua `npx cap add android` và chạy `npx cap sync android`.

## AI Karaoke Sync (cần máy chủ AI)

Trong mục **AI · Nhận diện & đồng bộ**, nhập URL gốc của máy chủ AI. Ứng dụng sẽ gọi:

- `POST {endpoint}/transcribe`: multipart form-data với trường `audio`.
- `POST {endpoint}/align`: multipart form-data với trường `audio` và `lyrics` (tệp TXT).

Máy chủ cần trả JSON dạng:

```json
{
  "segments": [
    {
      "text": "Lời của câu hát",
      "start": 1.25,
      "end": 4.8,
      "words": [
        { "text": "Lời", "start": 1.25, "end": 1.7 },
        { "text": "của", "start": 1.75, "end": 2.05 }
      ]
    }
  ]
}
```

`words` là tùy chọn; nếu có, canvas sẽ tô sáng từ đang hát theo timestamp. Máy chủ cần bật CORS cho website và xử lý upload an toàn. Không đặt API key bí mật trong frontend. Dự án hiện chưa đi kèm máy chủ/model AI; hai nút AI chỉ hoạt động sau khi bạn triển khai endpoint tương thích.

## Giới hạn cần biết

- TXT không có timestamp. Căn thời gian ước lượng phân bổ theo độ dài câu, không phải nhận diện giọng hát; cần nghe và chỉnh lại.
- AI nhận diện lời và forced alignment thực sự cần máy chủ/model AI bên ngoài. Không có dịch vụ AI mặc định hoặc API key kèm theo.
- Bộ preset hiện tại là xử lý âm thanh cơ bản trong Web Audio API, không phải bộ plugin mastering chuyên nghiệp đầy đủ.
- MP4 chỉ xuất trực tiếp khi trình duyệt hỗ trợ MediaRecorder H.264/AAC; nếu không ứng dụng xuất WebM. Để đảm bảo MP4 trên mọi thiết bị cần pipeline FFmpeg/native encoder.

- Khả năng xuất video dài, độ phân giải cao phụ thuộc RAM, CPU/GPU, trình duyệt và dung lượng trống của thiết bị.

## Triển khai website

Workflow GitHub Actions trong `.github/workflows/deploy.yml` build Vite và deploy GitHub Pages khi push lên nhánh `main`. Bật GitHub Pages dùng **GitHub Actions** trong Settings → Pages.
