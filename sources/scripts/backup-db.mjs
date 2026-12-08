/**
 * Backup production MySQL bằng mysqldump.
 *
 *   node scripts/backup-db.mjs
 *
 * Đọc DB_* trong .env (DB_NAME mặc định là database production). File dump nằm
 * trong `backups/` và đã được gitignore.
 */
import { spawnSync } from "node:child_process";
import {
  closeSync,
  mkdirSync,
  openSync,
  statSync,
  unlinkSync,
} from "node:fs";
import process from "node:process";

process.loadEnvFile(".env");

const host = process.env.DB_HOST;
const port = process.env.DB_PORT ?? "3306";
const user = process.env.DB_USER;
const password = process.env.DB_PASSWORD;
const database = process.env.DB_NAME;
const caPath = process.env.DB_SSL_CA ?? "prisma/ca.pem";
const dumpBin =
  process.env.MYSQLDUMP_PATH ??
  "C:\\Program Files\\MySQL\\MySQL Server 9.2\\bin\\mysqldump.exe";

if (!host || !user || !password || !database) {
  console.error("Thiếu DB_HOST / DB_USER / DB_PASSWORD / DB_NAME trong .env");
  process.exit(1);
}

const timestamp = new Date()
  .toISOString()
  .replace(/[:.]/g, "-")
  .replace("T", "_")
  .replace("Z", "");
const dir = "backups";
const file = `${dir}/xmsn-${database}-${timestamp}.sql`;

mkdirSync(dir, { recursive: true });

const args = [
  `--host=${host}`,
  `--port=${port}`,
  `--user=${user}`,
  "--protocol=TCP",
  "--ssl-mode=VERIFY_CA",
  `--ssl-ca=${caPath}`,
  "--single-transaction",
  "--quick",
  "--skip-routines",
  "--skip-triggers",
  "--no-tablespaces",
  "--set-gtid-purged=OFF",
  "--default-character-set=utf8mb4",
  "--column-statistics=0",
  database,
];

console.log(`→ Backup ${database} tại ${host}:${port}`);
console.log(`  file: ${file}`);

const fd = openSync(file, "w");
let result;
try {
  result = spawnSync(dumpBin, args, {
    stdio: ["ignore", fd, "inherit"],
    env: { ...process.env, MYSQL_PWD: password },
  });
} finally {
  closeSync(fd);
}

if (result.error) {
  console.error(`✗ Không chạy được mysqldump: ${result.error.message}`);
  try {
    unlinkSync(file);
  } catch {
    // ignore
  }
  process.exit(1);
}

if (result.status !== 0) {
  console.error(`✗ mysqldump thoát với mã ${result.status}`);
  process.exit(result.status ?? 1);
}

const size = statSync(file).size;
if (size < 1024) {
  console.error(`✗ File dump quá nhỏ (${size} bytes), kiểm tra lại kết nối.`);
  process.exit(1);
}

console.log(`✓ Backup xong: ${(size / 1024).toFixed(1)} KB`);
