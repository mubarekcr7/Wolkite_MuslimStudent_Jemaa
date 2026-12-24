$ErrorActionPreference = 'Stop'

if (-not (Test-Path 'package.json') -or -not (Test-Path 'node_modules/mysql2')) {
  throw 'Run this script from the project root after dependencies are installed.'
}
if (-not (Test-Path 'dist/index.js')) {
  throw 'The production build is missing. Run npm.cmd run build from the project root first.'
}

$adminUser = Read-Host 'MySQL admin username (default root)'
if ([string]::IsNullOrWhiteSpace($adminUser)) { $adminUser = 'root' }
$securePassword = Read-Host 'MySQL admin password (input hidden)' -AsSecureString
$passwordPointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)

try {
  $env:MYSQL_ADMIN_USER = $adminUser
  $env:MYSQL_ADMIN_PASSWORD = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($passwordPointer)
  @'
import mysql from 'mysql2/promise';
import { randomBytes } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const appPassword = randomBytes(32).toString('hex');
let connection;
try {
  connection = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: process.env.MYSQL_ADMIN_USER,
    password: process.env.MYSQL_ADMIN_PASSWORD,
    connectTimeout: 5000,
  });
  await connection.query('CREATE DATABASE IF NOT EXISTS wolkitejema CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
  await connection.query(`CREATE USER IF NOT EXISTS 'wolkitejema_app'@'127.0.0.1' IDENTIFIED BY '${appPassword}'`);
  await connection.query(`ALTER USER 'wolkitejema_app'@'127.0.0.1' IDENTIFIED BY '${appPassword}'`);
  await connection.query("GRANT ALL PRIVILEGES ON wolkitejema.* TO 'wolkitejema_app'@'127.0.0.1'");
  writeFileSync('.env', `DATABASE_URL=mysql://wolkitejema_app:${appPassword}@127.0.0.1:3306/wolkitejema\n`, { mode: 0o600 });
  console.log('Created the wolkitejema database and local app account.');
} catch (error) {
  console.error('Database setup failed:', error.code || error.message);
  process.exitCode = 1;
} finally {
  if (connection) await connection.end();
}
'@ | node --input-type=module
  if ($LASTEXITCODE -ne 0) { throw 'Could not create the database. Check the MySQL service and admin credentials.' }
} finally {
  [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($passwordPointer)
  Remove-Item Env:MYSQL_ADMIN_PASSWORD -ErrorAction SilentlyContinue
}

$databaseLine = Get-Content '.env' | Where-Object { $_ -like 'DATABASE_URL=*' } | Select-Object -First 1
if (-not $databaseLine) { throw 'DATABASE_URL was not written to .env.' }
$env:DATABASE_URL = $databaseLine.Substring('DATABASE_URL='.Length)
@'
import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import { migrate } from 'drizzle-orm/mysql2/migrator';

const pool = mysql.createPool({ uri: process.env.DATABASE_URL, connectionLimit: 5 });
try {
  await migrate(drizzle(pool), { migrationsFolder: './drizzle' });
  console.log('Database migrations applied successfully.');
} catch (error) {
  console.error('Database migration failed:', error.code || error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
'@ | node --input-type=module
if ($LASTEXITCODE -ne 0) { throw 'Database migrations failed; see the migration output above.' }

$env:NODE_ENV = 'production'
Write-Host 'Migrations are complete. Starting the site on http://localhost:3000 ...'
node 'dist/index.js'
