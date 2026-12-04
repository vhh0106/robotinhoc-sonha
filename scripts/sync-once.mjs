import { execSync } from 'child_process';

function run(cmd, allowFail = false) {
  console.log(`\n> ${cmd}`);
  try {
    return execSync(cmd, { stdio: 'inherit' });
  } catch (err) {
    if (!allowFail) throw err;
    return null;
  }
}

function getStatus() {
  return execSync('git status --porcelain', { encoding: 'utf8' }).trim();
}

async function main() {
  const status = getStatus();
  if (!status) {
    console.log('✅ Không có thay đổi mã nguồn mới cần đồng bộ.');
    return;
  }

  console.log('🔍 Phát hiện thay đổi mã nguồn. Đang kiểm tra build trước khi đẩy lên GitHub & Firebase...');
  run('npm run build');

  const now = new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
  const msg = process.argv[2] || `Auto update: ${now}`;

  run('git add -A');
  run(`git commit -m "${msg.replace(/"/g, "'")}"`, true);
  run('git push origin main');

  if (process.argv.includes('--direct')) {
    run('npx -y firebase-tools@latest deploy --only hosting --project gen-lang-client-0677896995 --non-interactive');
  }

  console.log('\n🚀 Đã cập nhật lên GitHub (main)! GitHub Actions sẽ tự động deploy lên https://robotinhoc-sonha.web.app');
}

main().catch((err) => {
  console.error('❌ Lỗi đồng bộ:', err.message);
  process.exit(1);
});
