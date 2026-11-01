import { exec } from 'child_process';
import { mkdir, readdir, unlink } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const BACKUP_DIR = join(__dirname, '..', 'backups');
const DB_NAME = process.env.DB_NAME || 'ilphotex_db';
const DB_USER = process.env.DB_USER || 'root';
const DB_PASSWORD = process.env.DB_PASSWORD || '';
const DB_HOST = process.env.DB_HOST || 'localhost';

// Keep only last 7 backups
const MAX_BACKUPS = 7;

const backup = async () => {
  try {
    // Create backup directory if not exists
    await mkdir(BACKUP_DIR, { recursive: true });

    // Generate filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `backup_${DB_NAME}_${timestamp}.sql`;
    const filepath = join(BACKUP_DIR, filename);

    console.log(`🔄 Creating database backup: ${filename}`);

    // Build mysqldump command
    const passwordPart = DB_PASSWORD ? `-p${DB_PASSWORD}` : '';
    const command = `mysqldump -h ${DB_HOST} -u ${DB_USER} ${passwordPart} ${DB_NAME} > "${filepath}"`;

    exec(command, async (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Backup failed: ${error.message}`);
        process.exit(1);
      }

      console.log(`✅ Backup created: ${filename}`);

      // Clean old backups
      await cleanOldBackups();

      process.exit(0);
    });
  } catch (error) {
    console.error(`❌ Backup error: ${error.message}`);
    process.exit(1);
  }
};

const cleanOldBackups = async () => {
  try {
    const files = await readdir(BACKUP_DIR);
    const backupFiles = files
      .filter(f => f.startsWith('backup_') && f.endsWith('.sql'))
      .sort()
      .reverse();

    if (backupFiles.length > MAX_BACKUPS) {
      const filesToDelete = backupFiles.slice(MAX_BACKUPS);
      for (const file of filesToDelete) {
        await unlink(join(BACKUP_DIR, file));
        console.log(`🗑️  Deleted old backup: ${file}`);
      }
    }
  } catch (error) {
    console.error(`⚠️  Cleanup error: ${error.message}`);
  }
};

backup();
