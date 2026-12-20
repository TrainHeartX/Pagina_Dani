import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE_PATH = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(DB_FILE_PATH, (err) => {
  if (err) {
    console.error('Error al abrir la base de datos:', err);
    process.exit(1);
  }
});

console.log('Iniciando limpieza de la base de datos...');

db.serialize(() => {
  db.run('DELETE FROM chat_messages', (err) => {
    if (err) console.error('Error al vaciar chat_messages:', err);
    else console.log('[OK] Historial de mensajes de chat eliminado.');
  });

  db.run('DELETE FROM chat_threads', (err) => {
    if (err) console.error('Error al vaciar chat_threads:', err);
    else console.log('[OK] Hilos de conversación de chat eliminados.');
  });

  db.run('DELETE FROM financial_reports', (err) => {
    if (err) console.error('Error al vaciar financial_reports:', err);
    else console.log('[OK] Caché de reportes financieros eliminado.');
  });

  db.run('DELETE FROM promotions', (err) => {
    if (err) console.error('Error al vaciar promotions:', err);
    else console.log('[OK] Historial de promociones activas eliminado.');
  });
});

db.close((err) => {
  if (err) {
    console.error('Error al cerrar la base de datos:', err);
  } else {
    console.log('=============================================');
    console.log('Limpieza completada exitosamente.');
    console.log('=============================================');
  }
});
