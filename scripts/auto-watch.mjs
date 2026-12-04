import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT = process.cwd();
const WATCH_TARGETS = ['src', 'index.html', 'firebase.json', 'firestore.rules', 'package.json'];
const DEBOUNCE_MS = 5000;

let timer = null;
let syncing = false;
let pendingAgain = false;

function triggerSync() {
  if (syncing) {
    pendingAgain = true;
    return;
  }
  syncing = true;
  console.log('\n======================================================');
  console.log('🔄 Phát hiện thay đổi mã nguồn — Bắt đầu tự động cập nhật...');
  try {
    const status = execSync('git status --porcelain', { encoding: 'utf8' }).trim();
    if (!status) {
      console.log('✅ Không có thay đổi thực tế.');
    } else {
      const rulesChanged = status.includes('firestore.rules');
      console.log('🔨 Bước 1/3: Kiểm tra build sản phẩm (npm run build)...');
      execSync('npm run build', { stdio: 'inherit' });

      const now = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
      console.log('📤 Bước 2/3: Đẩy mã nguồn lên GitHub (origin main)...');
      execSync('git add -A', { stdio: 'inherit' });
      execSync(`git commit -m "Auto update: ${now}"`, { stdio: 'inherit' });
      execSync('git push origin main', { stdio: 'inherit' });

      console.log('🚀 Bước 3/3: Đã đẩy lên GitHub! GitHub Actions đang tự động deploy lên https://robotinhoc-sonha.web.app');
      if (rulesChanged) {
        console.log('🛡️ Phát hiện thay đổi firestore.rules — đang cập nhật rules lên Firebase...');
        execSync('npx -y firebase-tools@latest deploy --only firestore:rules --project gen-lang-client-0677896995 --non-interactive', { stdio: 'inherit' });
      }
      console.log('✅ Hoàn tất đồng bộ tự động!');
    }
  } catch (err) {
    console.error('❌ Lỗi khi tự động đồng bộ (mã nguồn chưa được đẩy nếu build lỗi):', err.message);
  } finally {
    syncing = false;
    if (pendingAgain) {
      pendingAgain = false;
      scheduleSync('thay đổi đang chờ');
    }
  }
}

function scheduleSync(file) {
  console.log(`📝 Đã lưu: ${file} — sẽ tự động cập nhật sau ${DEBOUNCE_MS / 1000}s...`);
  if (timer) clearTimeout(timer);
  timer = setTimeout(triggerSync, DEBOUNCE_MS);
}

console.log('👀 Đang bật chế độ TỰ ĐỘNG CẬP NHẬT lên GitHub & Firebase Hosting!');
console.log('   Theo dõi: src/, index.html, firebase.json, firestore.rules, package.json');
console.log('   Bất cứ khi nào bạn sửa & lưu mã nguồn, hệ thống sẽ tự build -> push GitHub -> deploy https://robotinhoc-sonha.web.app');
console.log('   Nhấn Ctrl+C để dừng.\n');

WATCH_TARGETS.forEach((target) => {
  const fullPath = path.join(ROOT, target);
  if (!fs.existsSync(fullPath)) return;
  const stat = fs.statSync(fullPath);
  fs.watch(fullPath, { recursive: stat.isDirectory() }, (eventType, filename) => {
    const label = filename ? `${target}/${filename}` : target;
    if (label.includes('node_modules') || label.includes('.git')) return;
    scheduleSync(label);
  });
});
