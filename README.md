# RoboTin Học & Công Nghệ 3D Realtime — Trường Tiểu học Sơn Hạ

Web app trò chơi học tập đồ họa 3D phong cách Roblox bám sát 6 cuốn SGK **Kết nối tri thức với cuộc sống** (Tin học 3, 4, 5 & Công nghệ 3, 4, 5 — 82 bài học + 6 Đấu trường Nâng cao = 282 câu hỏi), đồng bộ **100% Realtime** trực tiếp trên Firebase Firestore (không lưu bộ nhớ đệm).

- **Trang web đang chạy cho Học sinh & Giáo viên:** https://robotinhoc-sonha.web.app
- **GitHub Repository:** https://github.com/vhh0106/robotinhoc-sonha

## Tự động cập nhật lên GitHub & Firebase Hosting

1. **Tự động khi sửa mã nguồn (Watcher):**
   Bấm đúp tệp `bat-tu-dong-cap-nhat.bat` (hoặc chạy `npm run watch-sync`). Mỗi khi bạn sửa và lưu mã nguồn trong `src/`, `index.html`, `firebase.json` hoặc `firestore.rules`, hệ thống tự động:
   - Kiểm tra build (`npm run build`)
   - Commit & đẩy lên nhánh `main` trên GitHub
   - **GitHub Actions** (`.github/workflows/firebase-hosting-merge.yml`) tự động build và phát hành bản mới lên **https://robotinhoc-sonha.web.app**!
2. **Đẩy nhanh 1 lệnh bất cứ lúc nào:**
   ```bash
   npm run sync
   ```
3. **Chạy thử cục bộ (không cache):**
   ```bash
   npm run dev
   ```
