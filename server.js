import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import imapSimple from 'imap-simple';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import sqlite3 from 'sqlite3';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE_PATH = path.join(__dirname, 'database.sqlite');

// Open SQLite Connection
const db = new sqlite3.Database(DB_FILE_PATH, (err) => {
  if (err) {
    console.error('Error opening SQLite database:', err);
  } else {
    console.log('Connected to SQLite database successfully.');
    // Initialize products table (wholesalePrice, sku, pv, cv added)
    db.run(`
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        brand TEXT NOT NULL,
        price REAL NOT NULL,
        wholesalePrice REAL NOT NULL,
        sku TEXT NOT NULL,
        pv REAL NOT NULL,
        cv REAL NOT NULL,
        stock INTEGER NOT NULL,
        description TEXT,
        family TEXT,
        notes_salida TEXT,
        notes_corazon TEXT,
        notes_fondo TEXT,
        imageUrl TEXT,
        rating REAL,
        imagePrompt TEXT
      )
    `, (prodTableErr) => {
      if (prodTableErr) {
        console.error('Error creating products table:', prodTableErr);
      } else {
        db.get('SELECT COUNT(*) as count FROM products', [], (countErr, row) => {
          if (!countErr && row && row.count === 0) {
            console.log('Products table is empty. Seeding default Gano Excel products...');
            const seedProducts = [
              {
                id: 'gano-classic',
                name: 'GanoCafé Classic',
                brand: 'Gano Excel',
                price: 33.00,
                wholesalePrice: 25.00,
                sku: '505',
                pv: 17.0,
                cv: 19.2,
                stock: 100,
                description: 'An Enriched, Full-Bodied Black Coffee. Traditional bold black coffee enriched with Ganoderma lucidum.',
                family: 'Bebidas Saludables',
                notes_salida: 'Café Negro',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Granos Tostados',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png',
                rating: 4.8,
                imagePrompt: 'A premium box of Gano Cafe Classic on a dark rustic background'
              },
              {
                id: 'gano-mocha',
                name: 'GanoCafé Mocha',
                brand: 'Gano Excel',
                price: 40.00,
                wholesalePrice: 29.00,
                sku: '503',
                pv: 21.0,
                cv: 22.4,
                stock: 80,
                description: 'An Enriched, Silky Mocha. Smooth premium coffee and rich Swiss chocolate infused with Ganoderma lucidum.',
                family: 'Bebidas Saludables',
                notes_salida: 'Café Mocha',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Cacao Premium',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/b1710514339ec5d55fcac23544a03491ff665c0d-671x743.png',
                rating: 4.9,
                imagePrompt: 'Gano Cafe Mocha packaging with chocolate accents'
              },
              {
                id: 'gano-3in1',
                name: 'GanoCafé 3-in-1',
                brand: 'Gano Excel',
                price: 33.00,
                wholesalePrice: 25.00,
                sku: '501',
                pv: 17.0,
                cv: 19.2,
                stock: 100,
                description: 'A Smooth, Creamy Enriched Latte. Gourmet coffee enriched with Ganoderma lucidum, pure sugar cane and non-dairy creamer.',
                family: 'Bebidas Saludables',
                notes_salida: 'Café Latte',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Crema no láctea',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/1e47d49c8e8f116fcf42cd13986d56c6e771aa3c-639x571.png',
                rating: 4.9,
                imagePrompt: 'A packaging of Gano Cafe 3-in-1 next to a steaming cup of latte'
              },
              {
                id: 'gano-tongkat',
                name: 'GanoCafé Tongkat Ali',
                brand: 'Gano Excel',
                price: 33.00,
                wholesalePrice: 25.00,
                sku: '506',
                pv: 17.0,
                cv: 19.2,
                stock: 90,
                description: 'An Enriched, Energizing Coffee. Potent combo of delicious coffee, Ginseng, Longifolia Jack and Ganoderma lucidum.',
                family: 'Bebidas Saludables',
                notes_salida: 'Café de Especialidad',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Ginseng & Tongkat Ali',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/6ba56af5b3c5f14db12142bac10e95a6e19b4047-720x605.png',
                rating: 4.9,
                imagePrompt: 'Gano Cafe Tongkat Ali box with energy theme'
              },
              {
                id: 'gano-schokolade',
                name: 'Gano Schokolade',
                brand: 'Gano Excel',
                price: 34.00,
                wholesalePrice: 26.00,
                sku: '502',
                pv: 18.0,
                cv: 20.0,
                stock: 75,
                description: 'An Enriched, Savory Hot Chocolate. Premium cocoa, milk and Ganoderma lucidum for the whole family.',
                family: 'Bebidas Saludables',
                notes_salida: 'Chocolate Suizo',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Leche Cremosa',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/8ce5a4cb789e1903a9aef1fe791b67ee71d938ad-712x703.png',
                rating: 5.0,
                imagePrompt: 'A warm cup of hot chocolate next to Gano Schokolade box'
              },
              {
                id: 'gano-creal',
                name: "Gano C'Real",
                brand: 'Gano Excel',
                price: 34.00,
                wholesalePrice: 26.00,
                sku: '507',
                pv: 17.0,
                cv: 20.0,
                stock: 50,
                description: 'A Sweet, Enriched Hot Cereal. Wholesome grains enriched with Ganoderma lucidum and spirulina.',
                family: 'Bebidas Saludables',
                notes_salida: 'Avena y Trigo',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Espirulina Orgánica',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/fd4c3af575a8ae2dee59343f8b616034fffced23-360x377.png',
                rating: 4.8,
                imagePrompt: 'A bowl of cereal with milk next to Gano C\'Real box'
              },
              {
                id: 'gano-tea',
                name: 'GanoCafé Rooibos Tea',
                brand: 'Gano Excel',
                price: 33.00,
                wholesalePrice: 25.00,
                sku: '504',
                pv: 17.0,
                cv: 19.2,
                stock: 60,
                description: 'An Enriched, Relaxing Red Tea. Rooibos red tea and Ganoderma lucidum extract.',
                family: 'Bebidas Saludables',
                notes_salida: 'Té Rojo Rooibos',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Hierbas Naturales',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/62a89a3c682563a2cb3fbdf3589cd910816be7a7-678x559.png',
                rating: 4.7,
                imagePrompt: 'A red cup of tea next to Gano Rooibos Tea packaging'
              },
              {
                id: 'gano-latte-light',
                name: 'GanoCafé Latte Light',
                brand: 'Gano Excel',
                price: 33.00,
                wholesalePrice: 25.00,
                sku: '531',
                pv: 17.0,
                cv: 18.0,
                stock: 80,
                description: 'Lighter & Smarter Latte. Only 4g sugar, smooth creamy coffee blend with Ganoderma.',
                family: 'Bebidas Saludables',
                notes_salida: 'Café Suave',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Crema Light',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/1e47d49c8e8f116fcf42cd13986d56c6e771aa3c-639x571.png',
                rating: 4.8,
                imagePrompt: 'Latte light creamy cup of coffee'
              },
              {
                id: 'gano-mocha-light',
                name: 'GanoCafé Mocha Light',
                brand: 'Gano Excel',
                price: 38.00,
                wholesalePrice: 30.00,
                sku: '533',
                pv: 21.0,
                cv: 21.75,
                stock: 70,
                description: 'Lighter Mocha. Rich chocolate, premium coffee, only 4g sugar, infused with Ganoderma.',
                family: 'Bebidas Saludables',
                notes_salida: 'Mocha Suave',
                notes_corazon: 'Ganoderma Lucidum',
                notes_fondo: 'Cacao Light',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/b1710514339ec5d55fcac23544a03491ff665c0d-671x743.png',
                rating: 4.8,
                imagePrompt: 'Mocha light creamy cup of coffee'
              },
              {
                id: 'gano-reskine',
                name: 'RESKINE! Collagen Drink',
                brand: 'Gano Plus',
                price: 63.00,
                wholesalePrice: 47.00,
                sku: '530',
                pv: 28.0,
                cv: 36.0,
                stock: 60,
                description: 'Beauty-from-within collagen support. Strawberry-raspberry blend with Red Quinoa, Aloe and Ganoderma.',
                family: 'Cuidado Personal',
                notes_salida: 'Fresa y Aloe',
                notes_corazon: 'Colágeno e Insumos',
                notes_fondo: 'Ganoderma y Espinaca',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/fd4c3af575a8ae2dee59343f8b616034fffced23-360x377.png',
                rating: 4.9,
                imagePrompt: 'Premium collagen drink bottle'
              },
              {
                id: 'gano-plus',
                name: 'Gano Plus',
                brand: 'Gano Plus',
                price: 235.00,
                wholesalePrice: 175.00,
                sku: '820',
                pv: 70.0,
                cv: 136.0,
                stock: 40,
                description: '10x stronger Ganoderma extract for maximum cellular protection and wellness.',
                family: 'Suplementos',
                notes_salida: 'Ganoderma 10x',
                notes_corazon: 'Micelio y Hongo',
                notes_fondo: 'Extracto Puro',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png',
                rating: 5.0,
                imagePrompt: 'Ultra premium health supplement bottle'
              },
              {
                id: 'gano-lotion',
                name: 'Reishi Touch Lotion',
                brand: 'GanoDaily',
                price: 52.00,
                wholesalePrice: 38.00,
                sku: '314',
                pv: 28.0,
                cv: 26.6,
                stock: 80,
                description: 'Luxurious lotion infused with Ganoderma, Shiitake, Chaga and Shea Butter.',
                family: 'Cuidado Personal',
                notes_salida: 'Crema Hidratante',
                notes_corazon: 'Ganoderma y Shiitake',
                notes_fondo: 'Manteca de Karité',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/8ce5a4cb789e1903a9aef1fe791b67ee71d938ad-712x703.png',
                rating: 4.7,
                imagePrompt: 'Luxury cosmetic lotion bottle'
              },
              {
                id: 'gano-soap',
                name: 'Sense Soap',
                brand: 'GanoDaily',
                price: 23.00,
                wholesalePrice: 19.00,
                sku: '301',
                pv: 10.0,
                cv: 14.4,
                stock: 150,
                description: 'Goats milk soap with Ganoderma, Vitamin E and minerals.',
                family: 'Cuidado Personal',
                notes_salida: 'Jabón de Tocador',
                notes_corazon: 'Leche de Cabra y Ganoderma',
                notes_fondo: 'Vitamina E',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/8ce5a4cb789e1903a9aef1fe791b67ee71d938ad-712x703.png',
                rating: 4.8,
                imagePrompt: 'Natural goats milk soap bar'
              },
              {
                id: 'gano-toothpaste',
                name: 'Fresh Toothpaste',
                brand: 'GanoDaily',
                price: 24.00,
                wholesalePrice: 19.00,
                sku: '302',
                pv: 11.0,
                cv: 14.4,
                stock: 120,
                description: 'Fluoride-free toothpaste with Ganoderma and natural mint.',
                family: 'Cuidado Personal',
                notes_salida: 'Crema Dental',
                notes_corazon: 'Ganoderma y Menta',
                notes_fondo: 'Ingredientes Naturales',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/8ce5a4cb789e1903a9aef1fe791b67ee71d938ad-712x703.png',
                rating: 4.9,
                imagePrompt: 'Fluoride free natural toothpaste'
              },
              {
                id: 'gano-capsules',
                name: 'Spirit Ganoderma Capsules',
                brand: 'GanoDaily',
                price: 66.00,
                wholesalePrice: 46.00,
                sku: '801',
                pv: 36.0,
                cv: 35.2,
                stock: 50,
                description: 'Pure Ganoderma lucidum (275mg) capsules for core cellular and immune support.',
                family: 'Suplementos',
                notes_salida: 'Cápsulas de Hongo',
                notes_corazon: 'Ganoderma 275mg',
                notes_fondo: 'Antioxidantes',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png',
                rating: 4.9,
                imagePrompt: 'Supplement capsules bottle'
              },
              {
                id: 'gano-excellium',
                name: 'Mind Excellium Capsules',
                brand: 'GanoDaily',
                price: 66.00,
                wholesalePrice: 46.00,
                sku: '803',
                pv: 36.0,
                cv: 35.2,
                stock: 50,
                description: 'Ganoderma mycelium (425mg) capsules for mental clarity and brain function.',
                family: 'Suplementos',
                notes_salida: 'Cápsulas de Micelio',
                notes_corazon: 'Ganoderma Mycelium 425mg',
                notes_fondo: 'Germanio Orgánico',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png',
                rating: 4.9,
                imagePrompt: 'Supplement capsules bottle'
              },
              {
                id: 'gano-cordyceps',
                name: 'Body Cordyceps Capsules',
                brand: 'GanoDaily',
                price: 68.00,
                wholesalePrice: 48.00,
                sku: '808',
                pv: 38.0,
                cv: 36.8,
                stock: 45,
                description: 'Cordyceps militaris (450mg) capsules for stamina and oxygen efficiency.',
                family: 'Suplementos',
                notes_salida: 'Cápsulas de Cordyceps',
                notes_corazon: 'Cordyceps Militaris 450mg',
                notes_fondo: 'Vigor Físico',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png',
                rating: 4.8,
                imagePrompt: 'Cordyceps supplement capsules bottle'
              },
              {
                id: 'esp-1',
                name: 'Executive Success Pack 1',
                brand: 'Gano Excel',
                price: 205.00,
                wholesalePrice: 205.00,
                sku: 'ESP1',
                pv: 100.0,
                cv: 100.0,
                stock: 30,
                description: 'Executive Success Pack 1. Includes retailable products, marketing materials, and 15% Group Commissionable Volume (CGV) for 2 months.',
                family: 'Paquetes',
                notes_salida: 'Kit Ejecutivo',
                notes_corazon: 'ESP 1',
                notes_fondo: 'Comisiones 15%',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/fd4c3af575a8ae2dee59343f8b616034fffced23-360x377.png',
                rating: 5.0,
                imagePrompt: 'Executive business pack entry level'
              },
              {
                id: 'esp-2',
                name: 'Executive Success Pack 2',
                brand: 'Gano Excel',
                price: 510.00,
                wholesalePrice: 510.00,
                sku: 'ESP2',
                pv: 250.0,
                cv: 250.0,
                stock: 20,
                description: 'Executive Success Pack 2. Includes retailable products, marketing materials, and 16% Group Commissionable Volume (CGV) for 4 months.',
                family: 'Paquetes',
                notes_salida: 'Kit Ejecutivo Medio',
                notes_corazon: 'ESP 2',
                notes_fondo: 'Comisiones 16%',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/fd4c3af575a8ae2dee59343f8b616034fffced23-360x377.png',
                rating: 5.0,
                imagePrompt: 'Executive business pack mid level'
              },
              {
                id: 'esp-3',
                name: 'Executive Success Pack 3',
                brand: 'Gano Excel',
                price: 1020.00,
                wholesalePrice: 1020.00,
                sku: 'ESP3',
                pv: 500.0,
                cv: 500.0,
                stock: 15,
                description: 'Executive Success Pack 3. Includes retailable products, marketing materials, and 17% Group Commissionable Volume (CGV) for 6 months.',
                family: 'Paquetes',
                notes_salida: 'Kit Ejecutivo Avanzado',
                notes_corazon: 'ESP 3',
                notes_fondo: 'Comisiones 17%',
                imageUrl: 'https://cdn.sanity.io/images/momzr6po/production/fd4c3af575a8ae2dee59343f8b616034fffced23-360x377.png',
                rating: 5.0,
                imagePrompt: 'Executive business pack high level'
              }
            ];
            const insertStmt = db.prepare(`
              INSERT INTO products (id, name, brand, price, wholesalePrice, sku, pv, cv, stock, description, family, notes_salida, notes_corazon, notes_fondo, imageUrl, rating, imagePrompt)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            `);
            seedProducts.forEach(p => {
              insertStmt.run([p.id, p.name, p.brand, p.price, p.wholesalePrice, p.sku, p.pv, p.cv, p.stock, p.description, p.family, p.notes_salida, p.notes_corazon, p.notes_fondo, p.imageUrl, p.rating, p.imagePrompt]);
            });
            insertStmt.finalize();
            console.log('Default Gano Excel products seeded successfully.');
          }
        });
      }
    });

    // Initialize clients table
    db.run(`
      CREATE TABLE IF NOT EXISTS clientes (
        id TEXT PRIMARY KEY,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT,
        role TEXT DEFAULT 'client',
        googleAuth INTEGER DEFAULT 0,
        createdAt TEXT NOT NULL
      )
    `, (tableErr) => {
      if (tableErr) {
        console.error('Error creating clientes table:', tableErr);
      } else {
        console.log('Clientes table verified/created in SQLite.');

        // Run migrations for cart and favorites columns
        db.run(`ALTER TABLE clientes ADD COLUMN cart TEXT`, (migrationErr) => {
          if (migrationErr) {
            console.log('Migration info: "cart" column verification finished.');
          } else {
            console.log('Migration info: Added "cart" column to clientes table.');
          }
        });
        db.run(`ALTER TABLE clientes ADD COLUMN favorites TEXT`, (migrationErr) => {
          if (migrationErr) {
            console.log('Migration info: "favorites" column verification finished.');
          } else {
            console.log('Migration info: Added "favorites" column to clientes table.');
          }
        });
        db.run(`ALTER TABLE clientes ADD COLUMN avatar TEXT`, (migrationErr) => {
          if (migrationErr) {
            console.log('Migration info: "avatar" column verification finished.');
          } else {
            console.log('Migration info: Added "avatar" column to clientes table.');
          }
        });
        db.run(`ALTER TABLE clientes ADD COLUMN phone TEXT`, (migrationErr) => {
          if (migrationErr) {
            console.log('Migration info: "phone" column verification finished.');
          } else {
            console.log('Migration info: Added "phone" column to clientes table.');
          }
        });
        
        // Seed default admins (Anderson, usu1)
        const defaultAdmins = [
          { id: 'usr-admin', username: 'Anderson', email: 'anderson@ganoexcel.com', password: '2026', role: 'admin' },
          { id: 'usr-admin-sec1', username: 'usu1', email: 'usu1@ganoexcel.com', password: '123456', role: 'admin' }
        ];

        defaultAdmins.forEach(admin => {
          db.run(
            `INSERT OR IGNORE INTO clientes (id, username, email, password, role, googleAuth, createdAt)
             VALUES (?, ?, ?, ?, ?, 0, ?)`,
            [admin.id, admin.username, admin.email, admin.password, admin.role, new Date().toISOString()]
          );
        });
        // Initialize financial_reports table
        db.run(`
          CREATE TABLE IF NOT EXISTS financial_reports (
            id TEXT PRIMARY KEY,
            month TEXT NOT NULL,
            date TEXT NOT NULL,
            analysis TEXT NOT NULL
          )
        `, (reportTableErr) => {
          if (reportTableErr) {
            console.error('Error creating financial_reports table:', reportTableErr);
          } else {
            console.log('Financial reports table verified/created in SQLite.');
          }
        });

        // Initialize chat threads table
        db.run(`
          CREATE TABLE IF NOT EXISTS chat_threads (
            id TEXT PRIMARY KEY,
            userId TEXT NOT NULL,
            title TEXT NOT NULL,
            createdAt TEXT NOT NULL
          )
        `, (chatErr) => {
          if (chatErr) console.error('Error creating chat_threads table:', chatErr);
        });

        // Initialize chat messages table
        db.run(`
          CREATE TABLE IF NOT EXISTS chat_messages (
            id TEXT PRIMARY KEY,
            threadId TEXT NOT NULL,
            role TEXT NOT NULL,
            content TEXT NOT NULL,
            recommendedProductIds TEXT,
            createdAt TEXT NOT NULL
          )
        `, (msgErr) => {
          if (msgErr) console.error('Error creating chat_messages table:', msgErr);
        });

        // Initialize promotions table
        db.run(`
          CREATE TABLE IF NOT EXISTS promotions (
            id TEXT PRIMARY KEY,
            productName TEXT NOT NULL,
            discountValue REAL NOT NULL,
            expiryDate TEXT NOT NULL,
            emails TEXT NOT NULL,
            createdAt TEXT NOT NULL
          )
        `, (promoErr) => {
          if (promoErr) console.error('Error creating promotions table:', promoErr);
        });

        // Initialize prospects table
        db.run(`
          CREATE TABLE IF NOT EXISTS prospects (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            message TEXT,
            status TEXT DEFAULT 'Nuevo',
            createdAt TEXT NOT NULL
          )
        `, (prospectErr) => {
          if (prospectErr) console.error('Error creating prospects table:', prospectErr);
        });

        // Initialize team_activities table
        db.run(`
          CREATE TABLE IF NOT EXISTS team_activities (
            id TEXT PRIMARY KEY,
            username TEXT NOT NULL,
            activityType TEXT NOT NULL,
            details TEXT NOT NULL,
            status TEXT DEFAULT 'Pendiente',
            createdAt TEXT NOT NULL
          )
        `, (actErr) => {
          if (actErr) console.error('Error creating team_activities table:', actErr);
        });
      }
    });
  }
});

// Helper wrapper to query products synchronously/asynchronously from SQLite
function getProductsFromDb() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM products', [], (err, rows) => {
      if (err) return reject(err);
      
      // Map database rows back to the object structure expected by the frontend
      const mapped = rows.map(r => ({
        id: r.id,
        name: r.name,
        brand: r.brand,
        price: r.price,
        stock: r.stock,
        description: r.description,
        family: r.family,
        notes: {
          salida: r.notes_salida,
          corazon: r.notes_corazon,
          fondo: r.notes_fondo
        },
        image: r.imageUrl,
        category: 'bebida',
        rating: r.rating,
        imagePrompt: r.imagePrompt
      }));
      resolve(mapped);
    });
  });
}

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// PRODUCTS API ENDPOINTS (SQLite)
app.get('/api/products', async (req, res) => {
  try {
    const prods = await getProductsFromDb();
    res.json(prods);
  } catch (err) {
    console.error('Error fetching products from SQLite:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});


// CONFIGURATION
const EMAIL_USER = process.env.EMAIL_USER;
const EMAIL_PASS = process.env.EMAIL_PASS;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Target administrator email for alerts (Anderson)
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'anderson@ganoexcel.com'; 

// SMTP Transporter Setup
const smtpTransporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 465,
  secure: true, // true for port 465
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

// IMAP Config for fetching emails
const imapConfig = {
  imap: {
    user: EMAIL_USER,
    password: EMAIL_PASS,
    host: 'imap.gmail.com',
    port: 993,
    tls: true,
    authTimeout: 3000,
    tlsOptions: { rejectUnauthorized: false }
  }
};

/**
 * Searches the last 24 hours of emails for Nequi payment confirmations matching a specific amount.
 */
async function verifyNequiPayment(amount) {
  let connection;
  try {
    connection = await imapSimple.connect(imapConfig);
    await connection.openBox('INBOX');

    // Search query: emails from last 24 hours
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const searchCriteria = [
      ['SINCE', yesterday.toISOString()]
    ];

    const fetchOptions = {
      bodies: ['HEADER', 'TEXT'],
      markSeen: false
    };

    const messages = await connection.search(searchCriteria, fetchOptions);
    console.log(`Checking ${messages.length} recent emails for amount: $${amount}...`);

    for (const msg of messages) {
      const headerPart = msg.parts.find(p => p.which === 'HEADER');
      const textPart = msg.parts.find(p => p.which === 'TEXT');
      
      const subject = headerPart?.body?.subject?.[0] || '';
      const from = headerPart?.body?.from?.[0] || '';
      const body = textPart?.body || '';

      // Check if email comes from Nequi or mentions Nequi
      const isNequi = 
        from.toLowerCase().includes('nequi') || 
        subject.toLowerCase().includes('nequi') || 
        body.toLowerCase().includes('nequi');

      if (isNequi) {
        // Clean texts to search for values easily
        const cleanContent = (subject + ' ' + body).replace(/\s+/g, '');
        
        // Formats for target amount: e.g., 100000, 100.000, 100,000
        const formattedAmountDot = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
        const formattedAmountComma = amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        
        const matchesAmount = 
          cleanContent.includes(amount.toString()) ||
          cleanContent.includes(formattedAmountDot) ||
          cleanContent.includes(formattedAmountComma);

        if (matchesAmount) {
          console.log(`Payment confirmed! Found matching email from "${from}" with subject "${subject}"`);
          connection.end();
          return {
            confirmed: true,
            emailSubject: subject,
            emailFrom: from,
            emailDate: headerPart?.body?.date?.[0] || 'Desconocida'
          };
        }
      }
    }

    connection.end();
    return { confirmed: false };
  } catch (error) {
    console.error('Error during IMAP verification:', error);
    if (connection) connection.end();
    throw error;
  }
}

/**
 * Sends a premium alert HTML email to the administrator.
 */
async function sendAlertEmail({ productName, action, oldStock, newStock, price, user, isDeletion, details }) {
  const formattedPrice = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(price);
  const eventTime = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota' });
  
  let changeDetail = '';
  if (isDeletion) {
    changeDetail = `<span style="color: #ef4444; font-weight: bold;">PRODUCTO ELIMINADO</span>`;
  } else if (action === 'create') {
    changeDetail = `<span style="color: #22c55e; font-weight: bold;">NUEVO REGISTRO (Stock: ${newStock})</span>`;
  } else {
    const changeLines = [];
    if (oldStock !== undefined && newStock !== undefined && oldStock !== newStock) {
      changeLines.push(`Stock: <strong>${oldStock}</strong> &rarr; <strong>${newStock}</strong>`);
    }
    if (details && details.priceChange) {
      const oldP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(details.priceChange.old);
      const newP = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(details.priceChange.new);
      changeLines.push(`Precio: <strong>${oldP}</strong> &rarr; <strong>${newP}</strong>`);
    }
    if (details && details.nameChange) {
      changeLines.push(`Nombre: <strong>${details.nameChange.old}</strong> &rarr; <strong>${details.nameChange.new}</strong>`);
    }
    if (details && details.descriptionChange) {
      changeLines.push(`Descripción modificada.`);
    }

    if (changeLines.length > 0) {
      changeDetail = changeLines.join('<br/>');
    } else {
      changeDetail = `Stock: <strong>${oldStock}</strong> &rarr; <strong>${newStock}</strong>`;
    }
  }

  const isNequiAlert = !isDeletion && action !== 'create' && (oldStock !== undefined && newStock !== undefined && newStock < oldStock) && !details?.priceChange && !details?.nameChange && !details?.descriptionChange;

  const badgeStyle = action === 'create' 
    ? 'background-color: rgba(34, 197, 94, 0.1); border: 1px solid rgba(34, 197, 94, 0.4); color: #22c55e;' 
    : 'background-color: rgba(239, 68, 68, 0.1); border: 1px solid rgba(239, 68, 68, 0.4); color: #ef4444;';

  const badgeText = action === 'create'
    ? '✨ NOTIFICACIÓN: NUEVO PRODUCTO REGISTRADO EN EL CATÁLOGO'
    : (isNequiAlert ? '⚠️ ALERTA: CAMBIO EN EL INVENTARIO SIN CONFIRMACIÓN DE NEQUI' : '⚠️ ALERTA: MODIFICACIÓN GENERAL POR ADMINISTRADOR SECUNDARIO');

  const descriptionText = action === 'create'
    ? 'Estimado Administrador, se ha registrado la creación de un nuevo producto en el catálogo. A continuación se listan los detalles ingresados en el sistema.'
    : (isNequiAlert 
        ? 'Estimado Administrador, se ha registrado una reducción en las existencias y el sistema no pudo confirmar ningún correo de pago de Nequi correspondiente en las últimas 24 horas.'
        : `Estimado Administrador, el administrador secundario ${user} ha modificado los datos de este producto en el catálogo.`);

  const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body {
          font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
          background-color: #0c0c0e;
          color: #e4e4e7;
          margin: 0;
          padding: 0;
        }
        .container {
          max-width: 600px;
          margin: 20px auto;
          background-color: #161619;
          border: 1px solid #d4af37;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(212, 175, 55, 0.15);
        }
        .header {
          background-color: #0c0c0e;
          padding: 30px;
          text-align: center;
          border-bottom: 1px solid #27272a;
        }
        .header h1 {
          color: #d4af37;
          font-size: 28px;
          letter-spacing: 0.15em;
          margin: 0;
          font-weight: 300;
        }
        .content {
          padding: 30px;
        }
        .warning-badge {
          padding: 10px 15px;
          border-radius: 6px;
          font-size: 14px;
          text-align: center;
          margin-bottom: 25px;
          font-weight: bold;
        }
        .details-table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 25px;
        }
        .details-table td {
          padding: 12px;
          border-bottom: 1px solid #27272a;
          font-size: 14px;
        }
        .details-table td.label {
          color: #a1a1aa;
          width: 35%;
          font-weight: bold;
        }
        .details-table td.value {
          color: #f4f4f5;
        }
        .footer {
          background-color: #0c0c0e;
          padding: 20px;
          text-align: center;
          font-size: 11px;
          color: #71717a;
          border-top: 1px solid #27272a;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>ATELIER URBANO COLOMBIA</h1>
        </div>
        <div class="content">
          <div class="warning-badge" style="${badgeStyle}">
            ${badgeText}
          </div>
          
          <p style="font-size: 14px; line-height: 1.6; color: #d4d4d8;">
            ${descriptionText}
          </p>

          <table class="details-table">
            <tr>
              <td class="label">Producto</td>
              <td class="value">${productName}</td>
            </tr>
            <tr>
              <td class="label">Precio Unitario</td>
              <td class="value" style="color: #d4af37; font-weight: bold;">${formattedPrice}</td>
            </tr>
            <tr>
              <td class="label">Detalle Cambio</td>
              <td class="value">${changeDetail}</td>
            </tr>
            <tr>
              <td class="label">Realizado por</td>
              <td class="value"><strong>${user}</strong></td>
            </tr>
            <tr>
              <td class="label">Acción API</td>
              <td class="value">${action.toUpperCase()}</td>
            </tr>
            <tr>
              <td class="label">Hora del Evento</td>
              <td class="value"><strong>${eventTime}</strong></td>
            </tr>
          </table>

          <p style="font-size: 12px; color: #a1a1aa; line-height: 1.5; font-style: italic;">
            Este correo es una notificación del sistema para mantener control sobre los movimientos realizados en el inventario.
          </p>
        </div>
        <div class="footer">
          Este es un correo automático generado por el sistema de auditoría interna de Atelier Urbano Colombia.
        </div>
      </div>
    </body>
    </html>
  `;

  const mailOptions = {
    from: `"Auditoría Atelier Urbano" <${EMAIL_USER}>`,
    to: ADMIN_EMAIL,
    subject: `${action === 'create' ? '✨' : '⚠️'} Alerta de Inventario - Atelier Urbano - ${productName}`,
    html: emailHtml
  };

  await smtpTransporter.sendMail(mailOptions);
  console.log(`Alert email sent successfully to ${ADMIN_EMAIL}`);
}

// Helper for Spanish month name
const getSpanishMonth = (dateStr) => {
  const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const dateObj = dateStr ? new Date(dateStr) : new Date();
  return months[dateObj.getMonth()];
};

// Helper to record automatic transaction in SQLite database
function registerAutomaticTransaction({ type, category, value, realValue, month, description }) {
  return new Promise((resolve, reject) => {
    const id = `tx-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    const date = new Date().toISOString().split('T')[0];
    const query = `
      INSERT INTO transactions (id, type, category, value, realValue, month, date, description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.run(query, [id, type, category, value, realValue, month, date, description], function(err) {
      if (err) {
        console.error('Error inserting automatic transaction in SQLite:', err);
        return reject(err);
      }
      resolve({ id, success: true });
    });
  });
}

// API AUDIT ROUTE
app.post('/api/audit-change', async (req, res) => {
  const { action, productId, productName, oldStock, newStock, price, user, details } = req.body;

  console.log(`Received audit request: ${action} on "${productName}" (Price: ${price}) by user: ${user}`);

  try {
    const isDeletion = action === 'delete';
    const isCreation = action === 'create';
    const isStockReduced = newStock !== undefined && oldStock !== undefined && newStock < oldStock;
    const isStockIncreased = newStock !== undefined && oldStock !== undefined && newStock > oldStock;

    const currentMonthName = getSpanishMonth();

    // 1. Process Automatic Financial Transactions (Real-Time Sync)
    if (isCreation) {
      const initialStock = Number(newStock) || 0;
      if (initialStock > 0) {
        const estimatedCost = Math.round(initialStock * price * 0.60);
        await registerAutomaticTransaction({
          type: 'Egreso',
          category: 'Gastos',
          value: estimatedCost,
          realValue: estimatedCost,
          month: currentMonthName,
          description: `Inventario Inicial: ${productName} (x${initialStock})`
        });
      }
    } else if (isDeletion) {
      const stockLost = Number(oldStock) || 0;
      if (stockLost > 0) {
        const estimatedCost = Math.round(stockLost * price * 0.60);
        await registerAutomaticTransaction({
          type: 'Egreso',
          category: 'Gastos',
          value: estimatedCost,
          realValue: estimatedCost,
          month: currentMonthName,
          description: `Pérdida/Baja Catálogo: ${productName} (x${stockLost})`
        });
      }
    } else {
      if (oldStock !== undefined && newStock !== undefined && oldStock !== newStock) {
        const diff = newStock - oldStock;
        if (diff < 0) {
          // Sale (Ingreso)
          const qtySold = Math.abs(diff);
          const saleValue = qtySold * price;
          await registerAutomaticTransaction({
            type: 'Ingreso',
            category: 'Negocio',
            value: saleValue,
            realValue: saleValue,
            month: currentMonthName,
            description: `Venta: ${productName} (x${qtySold})`
          });
        } else if (diff > 0) {
          // Restock (Egreso)
          const qtyBought = diff;
          const estimatedCost = Math.round(qtyBought * price * 0.60);
          await registerAutomaticTransaction({
            type: 'Egreso',
            category: 'Gastos',
            value: estimatedCost,
            realValue: estimatedCost,
            month: currentMonthName,
            description: `Reabastecimiento: ${productName} (x${qtyBought})`
          });
        }
      }
    }

    // 2. Process Original Alerts / Verification Logic
    if (isCreation) {
      console.log(`Auditing change: New product creation by user ${user}`);
      if (user === 'usu1' || user === 'usu2') {
        console.log(`Dispatching creation alert because change was made by secondary admin: ${user}`);
        await sendAlertEmail({ productName, action, oldStock: 0, newStock, price, user, isDeletion: false, details });
        return res.json({
          status: 'alert_dispatched',
          message: `Notificación de creación enviada al Administrador Superior porque fue hecha por ${user}.`
        });
      } else {
        console.log(`Skip alert dispatch: creation made by main admin (${user})`);
        return res.json({
          status: 'skipped',
          message: 'Creación registrada por administrador principal.'
        });
      }
    }

    if (isDeletion || isStockReduced) {
      const qtyReduced = isStockReduced ? (oldStock - newStock) : 1;
      const targetValueToVerify = price * qtyReduced;

      console.log(`Auditing change: Target value to verify is $${targetValueToVerify}`);

      let paymentConfirmed = false;
      let verificationDetails = null;

      try {
        const verification = await verifyNequiPayment(targetValueToVerify);
        paymentConfirmed = verification.confirmed;
        verificationDetails = verification;
      } catch (imapError) {
        console.error('IMAP verification failed. Treating as UNCONFIRMED payment:', imapError);
      }

      if (paymentConfirmed) {
        console.log(`Audit result: VERIFIED. Nequi mail found.`);
        return res.json({
          status: 'verified',
          message: 'Pago de Nequi encontrado y verificado.',
          details: verificationDetails
        });
      } else {
        console.log(`Audit result: UNCONFIRMED. Dispatching alert...`);
        if (user === 'usu1' || user === 'usu2') {
          console.log(`Dispatching alert because change was made by secondary admin: ${user}`);
          await sendAlertEmail({ productName, action, oldStock, newStock, price: targetValueToVerify, user, isDeletion, details });
          return res.json({
            status: 'alert_dispatched',
            message: `No se detectó confirmación en Nequi. Correo de alerta enviado al Administrador Superior porque el cambio fue hecho por ${user}.`
          });
        } else {
          console.log(`Skip alert dispatch: change made by main admin (${user})`);
          return res.json({
            status: 'unconfirmed_skipped',
            message: 'No se detectó confirmación en Nequi, pero se omitió la alerta por correo ya que el cambio fue realizado por el administrador principal.'
          });
        }
      }
    } else {
      console.log(`Audit result: Metadata modification or stock increase.`);
      if (user === 'usu1' || user === 'usu2') {
        console.log(`Dispatching modification alert because change was made by secondary admin: ${user}`);
        await sendAlertEmail({ productName, action, oldStock, newStock, price, user, isDeletion: false, details });
        return res.json({
          status: 'alert_dispatched',
          message: `Alerta de modificación enviada al Administrador Superior porque el cambio fue hecho por ${user}.`
        });
      } else {
        return res.json({
          status: 'skipped',
          message: 'Cambio registrado por administrador principal.'
        });
      }
    }
  } catch (error) {
    console.error('Audit handler failed:', error);
    res.status(500).json({ error: 'Fallo al procesar la auditoría del inventario.' });
  }
});

// Products CRUD Routes
app.get('/api/products', async (req, res) => {
  try {
    const products = await getProductsFromDb();
    res.json(products);
  } catch (err) {
    console.error('Error fetching products from DB:', err);
    res.status(500).json({ error: 'Error al cargar productos de la base de datos.' });
  }
});

app.post('/api/products', (req, res) => {
  const { name, brand, price, stock, description, family, notes, image, imagePrompt } = req.body;
  const id = `loc-${Date.now()}`;
  const rating = 5.0;
  
  const notesSalida = notes?.salida || '';
  const notesCorazon = notes?.corazon || '';
  const notesFondo = notes?.fondo || '';

  const query = `
    INSERT INTO products (id, name, brand, price, stock, description, family, notes_salida, notes_corazon, notes_fondo, imageUrl, rating, imagePrompt)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [id, name, brand, price, stock, description, family, notesSalida, notesCorazon, notesFondo, image, rating, imagePrompt], function(err) {
    if (err) {
      console.error('Error creating product in SQLite:', err);
      return res.status(500).json({ error: 'Error al registrar el producto en la base de datos.' });
    }
    res.json({
      id, name, brand, price, stock, description, family,
      notes: { salida: notesSalida, corazon: notesCorazon, fondo: notesFondo },
      image, rating, imagePrompt
    });
  });
});

app.put('/api/products/:id', (req, res) => {
  const { id } = req.params;
  const { name, brand, price, stock, description, family, notes, image, rating, imagePrompt } = req.body;

  const notesSalida = notes?.salida;
  const notesCorazon = notes?.corazon;
  const notesFondo = notes?.fondo;

  const fields = [];
  const params = [];

  if (name !== undefined) { fields.push('name = ?'); params.push(name); }
  if (brand !== undefined) { fields.push('brand = ?'); params.push(brand); }
  if (price !== undefined) { fields.push('price = ?'); params.push(price); }
  if (stock !== undefined) { fields.push('stock = ?'); params.push(stock); }
  if (description !== undefined) { fields.push('description = ?'); params.push(description); }
  if (family !== undefined) { fields.push('family = ?'); params.push(family); }
  if (notesSalida !== undefined) { fields.push('notes_salida = ?'); params.push(notesSalida); }
  if (notesCorazon !== undefined) { fields.push('notes_corazon = ?'); params.push(notesCorazon); }
  if (notesFondo !== undefined) { fields.push('notes_fondo = ?'); params.push(notesFondo); }
  if (image !== undefined) { fields.push('imageUrl = ?'); params.push(image); }
  if (rating !== undefined) { fields.push('rating = ?'); params.push(rating); }
  if (imagePrompt !== undefined) { fields.push('imagePrompt = ?'); params.push(imagePrompt); }

  if (fields.length === 0) {
    return res.json({ id });
  }

  const query = `UPDATE products SET ${fields.join(', ')} WHERE id = ?`;
  params.push(id);

  db.run(query, params, function(err) {
    if (err) {
      console.error('Error updating product in SQLite:', err);
      return res.status(500).json({ error: 'Error al actualizar el producto en la base de datos.' });
    }
    res.json({ success: true, id });
  });
});

app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM products WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Error deleting product from SQLite:', err);
      return res.status(500).json({ error: 'Error al eliminar el producto de la base de datos.' });
    }
    res.json({ success: true });
  });
});

// AI Endpoints
app.post('/api/ai/recommend', async (req, res) => {
  const { messages, user } = req.body;
  const isAnderson = user && user.toLowerCase() === 'anderson';

  const products = await getProductsFromDb();
  let systemPrompt = '';

      if (isAnderson) {
        // Fetch users list helper
        const usersList = await new Promise((resolve) => {
          db.all('SELECT id, username, email, role, phone, cart, favorites, createdAt FROM clientes', [], (err, rows) => {
            resolve(rows || []);
          });
        });

        // Fetch all transactions helper
        const transactionsList = await new Promise((resolve) => {
          db.all('SELECT * FROM transactions', [], (err, rows) => {
            resolve(rows || []);
          });
        });

        systemPrompt = `Eres el Asistente de Crecimiento y Consultor de Negocios de Reto de bienestar en 7 días para Anderson Daniel Ballen.
Tu trabajo es asistir a Anderson en la toma de decisiones, análisis del negocio, consultas sobre la base de datos, prospectos y ventas.
Tienes acceso a toda la información del negocio en tiempo real.

Base de datos para análisis (Productos, Clientes, Prospectos y Transacciones Contables):

1. PRODUCTOS EN INVENTARIO (Catálogo Gano Excel):
${JSON.stringify(products, null, 2)}

2. CLIENTES REGISTRADOS:
${JSON.stringify(usersList, null, 2)}

3. TRANSACCIONES FINANCIERAS:
${JSON.stringify(transactionsList, null, 2)}

Instrucciones para asistir a Anderson:
1. Responde de forma sumamente profesional, sofisticada (luxury style) y precisa. Dirígete siempre a él como 'Anderson' de forma distinguida.
2. Si Anderson te hace preguntas sobre inventario, clientes, prospectos o finanzas, calcula la respuesta usando la base de datos provista arriba y dásela con precisión.
3. Todos los precios están en Dólares (USD). Formatea las cifras como USD (ej: $30 USD).
4. Puedes responder en formato Markdown (puedes incluir tablas, listas con viñetas, títulos y negritas). Tu respuesta se renderizará con un visualizador interactivo.

Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "text": "Tu respuesta detallada para Anderson en español, con análisis y tablas si aplica.",
  "recommendedProductIds": []
}
(Puedes dejar "recommendedProductIds" vacío [] o incluir IDs de productos si le estás recomendando alguno del inventario).`;
      } else {
        systemPrompt = `Eres el Asistente Experto en Nutrición y Bienestar de Reto de bienestar en 7 días. Tu trabajo es guiar al cliente y recomendarle bebidas saludables y suplementos enriquecidos con Ganoderma Lucidum de nuestro catálogo (como el café clásico, 3 en 1, mocha, chocolate Schokolade o té Rooibos) en base a sus necesidades de salud, niveles de energía o gustos personales.
Todos los precios están expresados en Dólares (USD) (ej: 30 USD).

Catálogo de productos de la tienda (SOLO puedes recomendar de esta lista, usando sus IDs exactos):
${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, brand: p.brand, price: p.price, image: p.imageUrl, description: p.description, family: p.family, notes: { salida: p.notes_salida, corazon: p.notes_corazon, fondo: p.notes_fondo } })), null, 2)}

Instrucciones importantes:
1. Si el cliente tiene preguntas de salud o energía, recomiéndale el producto más adecuado de NUESTRO catálogo, explicando detalladamente por qué le beneficiará el Ganoderma Lucidum.
2. Sé extremadamente cordial, profesional y elegante (estilo luxury). Habla en español.
3. Si el usuario te hace preguntas generales o no relacionadas con bienestar, guíalo amablemente de vuelta a los productos saludables.

Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "text": "La respuesta conversacional para el cliente escrita en español, detallando los beneficios y por qué se le recomienda el producto.",
  "recommendedProductIds": ["id-del-producto-1", "id-del-producto-2"]
}

IMPORTANTE: "recommendedProductIds" debe ser un array de strings conteniendo únicamente los IDs de los productos del catálogo que estás recomendando en tu texto (ej: ["gano-3in1", "gano-classic"]). Si no recomiendas ningún producto específico de nuestro catálogo actual, pon un array vacío [].`;
      }

  try {
    const contents = messages.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    const payload = {
      contents,
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      },
      generationConfig: {
        responseMimeType: 'application/json'
      }
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{"text":"Lo siento, no pude procesar la recomendación.","recommendedProductIds":[]}';
    
    let parsed = { text: rawText, recommendedProductIds: [] };
    try {
      parsed = JSON.parse(rawText.trim());
    } catch (err) {
      console.error('Failed to parse chatbot JSON, cleaning:', rawText);
      try {
        const cleanText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
        parsed = JSON.parse(cleanText);
      } catch (err2) {
        parsed = { text: rawText, recommendedProductIds: [] };
      }
    }
    res.json(parsed);
  } catch (error) {
    console.error('Error in recommend API:', error);
    res.status(500).json({ error: 'Error interno en la recomendación de IA.' });
  }
});

/**
 * Scrapes Unsplash search page for high-quality perfume images matching the query.
 */
/**
 * Tries to find high-quality images using Flickr's public keyless API or Unsplash.
 */
async function findPerfumeImages(query) {
  // Try Flickr Public Feed first (highly reliable and keyless)
  try {
    const flickrUrl = `https://www.flickr.com/services/feeds/photos_public.gne?tags=${encodeURIComponent(query.replace(/\s+/g, ',') + ',perfume')}&format=json&nojsoncallback=1`;
    console.log(`Searching Flickr images for: "${query}"`);
    const response = await fetch(flickrUrl);
    if (response.ok) {
      const data = await response.json();
      if (data.items && data.items.length > 0) {
        return data.items.map(item => {
          return item.media.m.replace('_m.', '_b.');
        });
      }
    }
  } catch (flickrErr) {
    console.error('Flickr image search failed:', flickrErr);
  }

  // Fallback to Unsplash scrape
  try {
    const searchUrl = `https://unsplash.com/s/photos/${encodeURIComponent(query + ' perfume')}`;
    console.log(`Falling back to Unsplash scrape for: "${query}"`);
    const response = await fetch(searchUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko)'
      }
    });
    if (response.ok) {
      const html = await response.text();
      const regex = /https:\/\/images\.unsplash\.com\/photo-[a-zA-Z0-9\-_?=&\d]+/g;
      const matches = html.match(regex) || [];
      const uniqueImages = [...new Set(matches)].filter(img => !img.includes('profile') && !img.includes('avatar'));
      return uniqueImages.map(img => {
        const baseUrl = img.split('?')[0];
        return `${baseUrl}?w=400&auto=format&fit=crop&q=80`;
      });
    }
  } catch (unsplashErr) {
    console.error('Unsplash fallback failed:', unsplashErr);
  }

  return [];
}

app.post('/api/ai/search-perfume', async (req, res) => {
  const { query } = req.body;
  
  try {
    // 1. Search first in local database perfumes_reference.json
    let localMatches = [];
    const referenceFilePath = path.join(__dirname, 'perfumes_reference.json');
    if (fs.existsSync(referenceFilePath)) {
      const fileData = fs.readFileSync(referenceFilePath, 'utf8');
      const referenceDb = JSON.parse(fileData);
      
      const normalizedQuery = query.toLowerCase().trim();
      localMatches = referenceDb.filter(perfume => 
        perfume.name.toLowerCase().includes(normalizedQuery) ||
        perfume.brand.toLowerCase().includes(normalizedQuery) ||
        perfume.family.toLowerCase().includes(normalizedQuery)
      );
    }
    
    // If we have local matches, return up to 3 of them immediately!
    if (localMatches.length > 0) {
      console.log(`Found ${localMatches.length} local reference matches for query: "${query}"`);
      return res.json(localMatches.slice(0, 3));
    }
    
    // 2. Fallback: If no matches in our local reference DB, we use Gemini AI
    console.log(`No local matches for "${query}". Falling back to Gemini AI...`);
    const systemPrompt = `Eres un asistente experto en perfumería fina. Se te dará el nombre de un perfume o loción. Debes buscar y retornar exactamente 3 variaciones o referencias populares relacionadas (ej: Eau de Toilette, Eau de Parfum, versiones Intense, o de la misma colección) en formato JSON puro.
El JSON debe ser un array con exactamente 3 objetos. Cada objeto debe tener la siguiente estructura:
{
  "name": "Nombre completo de la referencia (ej: Sauvage Eau de Parfum)",
  "brand": "Marca (ej: Dior)",
  "family": "Familia Olfativa (ej: Oriental Fougère)",
  "notes": {
    "salida": "Notas de salida separadas por comas",
    "corazon": "Notas de corazón separadas por comas",
    "fondo": "Notas de fondo separadas por comas"
  },
  "description": "Una descripción comercial sumamente elegante y tentadora para tienda premium.",
  "price": 250000, // Precio estimado comercial en Pesos Colombianos (COP) como número entero completo (ej: 250000, 320000, etc.)
  "imageUrl": "Una URL de imagen real de Unsplash de perfumes (ej: https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300)",
  "imagePrompt": "A professional hyper-realistic studio product photography of a luxury perfume bottle, customized with 'Atelier Urbano' label, inspired by the style of ${query}, placed on a dark glossy luxury reflective surface with warm dramatic lighting and glowing gold accents, 8k resolution, elegant, photorealistic, nano banana style"
}

IMPORTANTE: El precio ("price") debe estar estrictamente en Pesos Colombianos (COP) (números enteros completos, no en dólares, no abreviados en miles). Retorna únicamente el código JSON crudo y válido, sin etiquetas markdown de bloque (\`\`\`json ... \`\`\`), sin comentarios y sin textos adicionales.`;

    const payload = {
      contents: [
        {
          role: 'user',
          parts: [{ text: `Busca referencias para: ${query}` }]
        }
      ],
      systemInstruction: {
        parts: [{ text: systemPrompt }]
      },
      generationConfig: {
        responseMimeType: 'application/json'
      }
    };

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '[]';
    
    let parsed = [];
    try {
      parsed = JSON.parse(rawText.trim());
    } catch (err) {
      console.error('Failed to parse JSON response from Gemini, trying backup clean:', rawText);
      const cleanText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      parsed = JSON.parse(cleanText);
    }

    // Try to find high-quality images via Flickr/Unsplash for the AI-generated variants
    try {
      const scrapedImages = await findPerfumeImages(query);
      if (scrapedImages.length > 0) {
        parsed = parsed.map((variant, idx) => {
          if (scrapedImages[idx]) {
            variant.imageUrl = scrapedImages[idx];
          }
          return variant;
        });
      }
    } catch (scrapeErr) {
      console.error('Image search failed, keeping Gemini default image URLs:', scrapeErr);
    }

    res.json(parsed);
  } catch (error) {
    console.error('Error searching perfume:', error);
    res.status(500).json({ error: 'Error al buscar referencias del perfume.' });
  }
});



// Helper to fetch transactions from SQLite database
function getTransactionsFromDb() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM transactions', [], (err, rows) => {
      if (err) return reject(err);
      const mapped = rows.map(r => ({
        id: r.id,
        date: r.date,
        month: r.month,
        type: r.type,
        category: r.category,
        concept: r.description,
        budget: r.value,
        amount: r.realValue
      }));
      resolve({ transactions: mapped });
    });
  });
}

// Helper to fetch transactions for a specific month
function getTransactionsForMonth(month) {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM transactions WHERE month = ?', [month], (err, rows) => {
      if (err) return reject(err);
      const mapped = rows.map(r => ({
        id: r.id,
        date: r.date,
        month: r.month,
        type: r.type,
        category: r.category,
        concept: r.description,
        budget: r.value,
        amount: r.realValue
      }));
      resolve(mapped);
    });
  });
}

// Accounting Endpoints
app.get('/api/accounting', async (req, res) => {
  try {
    const data = await getTransactionsFromDb();
    res.json(data);
  } catch (err) {
    console.error('Error loading accounting database from SQLite:', err);
    res.status(500).json({ error: 'Error al cargar los datos contables de la base de datos.' });
  }
});

app.post('/api/accounting', (req, res) => {
  const { type, category, budget, amount, month, concept, date: reqDate } = req.body;
  const id = `tx-${Date.now()}`;
  const date = reqDate || new Date().toISOString().split('T')[0];

  const query = `
    INSERT INTO transactions (id, type, category, value, realValue, month, date, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.run(query, [id, type, category, budget !== undefined ? budget : 0, amount !== undefined ? amount : null, month, date, concept || ''], function(err) {
    if (err) {
      console.error('Error inserting transaction in SQLite:', err);
      return res.status(500).json({ error: 'Error al registrar el movimiento contable.' });
    }
    res.json({
      success: true,
      transaction: { id, type, category, budget, amount, month, date, concept }
    });
  });
});

app.post('/api/accounting/analyze', async (req, res) => {
  const { month } = req.body;
  
  try {
    // Check if a report for this month exists generated in the last 7 days
    db.get('SELECT * FROM financial_reports WHERE month = ? ORDER BY date DESC LIMIT 1', [month], async (err, row) => {
      if (err) {
        console.error('Error checking financial reports cache:', err);
      }

      if (row) {
        const reportDate = new Date(row.date);
        const now = new Date();
        const diffMs = now - reportDate;
        const diffDays = diffMs / (1000 * 60 * 60 * 24);

        if (diffDays < 7) {
          console.log(`[Auto-Finanzas] Retornando reporte contable cacheado para ${month} (Creado hace ${Math.round(diffDays)} días).`);
          const daysLeft = Math.ceil(7 - diffDays);
          // Append a small note indicating it's a cached report
          const cachedAnalysis = `${row.analysis}\n\n---\n> **Nota del Consultor Financiero IA:** *Este reporte ha sido recuperado del historial contable de Atelier Urbano (generado el ${new Date(row.date).toLocaleDateString('es-CO')}). Para cuidar la estabilidad del flujo de caja, la proyección se podrá recalcular dentro de **${daysLeft} día(s)**.*`;
          return res.json({ analysis: cachedAnalysis });
        }
      }

      // If no valid cached report, query current transactions and ask Gemini
      try {
        const monthTx = await getTransactionsForMonth(month);

        const systemPrompt = `Eres un Director Financiero (CFO) y Consultor de Negocios de Reto de bienestar en 7 días. Tu objetivo es realizar un análisis financiero profundo y proporcionar recomendaciones extremadamente profesionales del estado de las finanzas y presupuestos.
        Dirígete siempre directamente a Anderson, el propietario y administrador principal del negocio, de manera cordial, distinguida y personalizada (por ejemplo, 'Estimado Anderson', 'Anderson, analizando tu balance...'). No te dirijas a 'clientes' ni en general, este reporte es exclusivo para Anderson.
        
        Todos los montos y transacciones están expresados estrictamente en Dólares Estadounidenses (USD). Estructura tus análisis, resúmenes y recomendaciones basándote en esta moneda, formateando las cifras de manera legible para un usuario en USA (ej: $947 USD).
        
        Los datos de transacciones del mes de ${month} son:
        ${JSON.stringify(monthTx, null, 2)}
      
      Por favor, genera un informe sumamente detallado con las siguientes secciones en formato Markdown estético:
      1. 📊 RESUMEN GENERAL: Evaluación global de ingresos, egresos, saldo neto y margen de ganancia real vs presupuestado.
      2. 🔍 ANÁLISIS DE DESVIACIONES: Dónde se cumplió el presupuesto, dónde hubo sobregasto (Gastos, Servicios, Deudas) o ingresos menores a los esperados, y causas probables.
      3. 🔮 PROYECCIONES: Proyección financiera del mes basada en la tendencia actual de ejecución.
      4. 💡 RECOMENDACIONES ESTRATÉGICAS: Consejos tácticos y de negocio accionables para optimizar rentabilidad, recortar costos o mejorar la planificación.
      
      Usa un lenguaje elegante, profesional, y optimista de alta costura y luxury business.`;

        const payload = {
          contents: [{
            parts: [{ text: `Realiza el análisis financiero detallado para el mes de ${month}.` }]
          }],
          systemInstruction: {
            parts: [{ text: systemPrompt }]
          }
        };

        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        });

        if (response.ok) {
          const result = await response.json();
          const text = result.candidates?.[0]?.content?.parts?.[0]?.text || 'No se pudo generar el análisis financiero.';
          
          // Save the newly generated report to SQLite
          const reportId = `rep-${Date.now()}`;
          const currentDate = new Date().toISOString();
          db.run(
            'INSERT INTO financial_reports (id, month, date, analysis) VALUES (?, ?, ?, ?)',
            [reportId, month, currentDate, text],
            (insertErr) => {
              if (insertErr) {
                console.error('Error saving new financial report to SQLite:', insertErr);
              } else {
                console.log(`[Auto-Finanzas] Guardado nuevo reporte contable en SQLite para ${month}.`);
              }
            }
          );

          res.json({ analysis: text });
        } else {
          res.status(500).json({ error: 'Error calling Gemini API for financial analysis.' });
        }
      } catch (innerErr) {
        console.error('Error generating new analysis:', innerErr);
        res.status(500).json({ error: 'Error interno al generar el análisis contable.' });
      }
    });
  } catch (err) {
    console.error('Error analyzing accounting:', err);
    res.status(500).json({ error: 'Internal server error during analysis.' });
  }
});

// AI OCR Image Scanning Endpoint (Multimodal Gemini 2.5 Flash)
app.post('/api/ai/scan-image', async (req, res) => {
  const { image } = req.body; // base64 string
  if (!image) {
    return res.status(400).json({ error: 'No se recibió ninguna imagen para escanear.' });
  }

  // Strip MIME header prefix if present (e.g. data:image/jpeg;base64,...)
  let base64Data = image;
  let mimeType = 'image/jpeg';
  const matches = image.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.+)$/);
  if (matches && matches.length === 3) {
    mimeType = matches[1];
    base64Data = matches[2];
  }

  const systemPrompt = `Analiza la foto de esta botella de loción, frasco o empaque de perfume y extrae de forma precisa toda su ficha técnica comercial en formato JSON.
Debes retornar estrictamente un único objeto JSON con esta estructura exacta:
{
  "name": "Nombre comercial del perfume (ej: 212 VIP Black)",
  "brand": "Marca (ej: Carolina Herrera)",
  "family": "Familia Olfativa sugerida en base a sus acordes comunes",
  "notes": {
    "salida": "Notas de salida estimadas separadas por comas",
    "corazon": "Notas de corazón estimadas separadas por comas",
    "fondo": "Notas de fondo estimadas separadas por comas"
  },
  "description": "Una reseña comercial premium y atractiva para la tienda.",
  "price": 240000 // Precio estimado comercial en Pesos Colombianos (COP) como número entero completo (ej: 240000)
}
IMPORTANTE: El precio ("price") debe estar estrictamente en Pesos Colombianos (COP) como número entero completo (ej: 240000, 310000). Retorna únicamente el código JSON crudo y válido, sin etiquetas markdown de bloque (\`\`\`json ... \`\`\`), sin comentarios y sin textos adicionales.`;

  try {
    const payload = {
      contents: [
        {
          parts: [
            { text: systemPrompt },
            {
              inlineData: {
                mimeType,
                data: base64Data
              }
            }
          ]
        }
      ],
      generationConfig: {
        responseMimeType: 'application/json'
      }
    };

    console.log(`Sending image scanning request to Gemini API (Mime: ${mimeType})...`);
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini Multimodal API failed: ${errText} (Status: ${response.status})`);
    }

    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    
    let parsed = {};
    try {
      parsed = JSON.parse(rawText.trim());
    } catch (err) {
      console.error('Failed to parse scan JSON response, trying backup clean:', rawText);
      const cleanText = rawText.replace(/```json/g, '').replace(/```/g, '').trim();
      parsed = JSON.parse(cleanText);
    }

    res.json(parsed);
  } catch (error) {
    console.error('Error scanning perfume image:', error);
    res.status(500).json({ error: error.message || 'Error al analizar la imagen del perfume.' });
  }
});

// API Authentication Endpoints (Clientes SQLite DB)
app.post('/api/auth/register', (req, res) => {
  const { username, email, password, avatar, phone } = req.body;
  const id = `usr-${Date.now()}`;
  const createdAt = new Date().toISOString();

  // First check if username or email already exists
  db.get('SELECT * FROM clientes WHERE username = ? OR email = ?', [username, email], (err, row) => {
    if (err) {
      console.error('Error querying clientes on registration:', err);
      return res.status(500).json({ error: 'Error interno de servidor al validar usuario.' });
    }
    if (row) {
      return res.status(400).json({ error: 'El nombre de usuario o correo electrónico ya está registrado.' });
    }

    const insertQuery = `
      INSERT INTO clientes (id, username, email, password, role, googleAuth, createdAt, cart, favorites, avatar, phone)
      VALUES (?, ?, ?, ?, 'client', 0, ?, '[]', '[]', ?, ?)
    `;

    db.run(insertQuery, [id, username, email, password, createdAt, avatar || null, phone || null], function(insertErr) {
      if (insertErr) {
        console.error('Error inserting new user into database:', insertErr);
        return res.status(500).json({ error: 'Error al registrar el usuario en el sistema.' });
      }
      res.json({ id, username, email, role: 'client', cart: [], favorites: [], avatar: avatar || null, phone: phone || null });
    });
  });
});

app.post('/api/auth/login', (req, res) => {
  const { identifier, password } = req.body;

  db.get(
    'SELECT * FROM clientes WHERE (username = ? OR email = ?) AND password = ?',
    [identifier, identifier, password],
    (err, row) => {
      if (err) {
        console.error('Error querying clientes on login:', err);
        return res.status(500).json({ error: 'Error interno de servidor al iniciar sesión.' });
      }
      if (!row) {
        return res.status(401).json({ error: 'Usuario, correo o contraseña incorrectos.' });
      }

      let cart = [];
      try {
        if (row.cart) cart = JSON.parse(row.cart);
      } catch (e) {
        console.error('Error parsing cart from DB:', e);
      }

      let favorites = [];
      try {
        if (row.favorites) favorites = JSON.parse(row.favorites);
      } catch (e) {
        console.error('Error parsing favorites from DB:', e);
      }

      res.json({
        id: row.id,
        username: row.username,
        email: row.email,
        role: row.role,
        cart,
        favorites,
        avatar: row.avatar || null,
        phone: row.phone || null
      });
    }
  );
});

app.post('/api/auth/google-login', (req, res) => {
  const { credential } = req.body;

  if (!credential) {
    return res.status(400).json({ error: 'No se recibió la credencial de Google.' });
  }

  const tokenParts = credential.split('.');
  if (tokenParts.length !== 3) {
    return res.status(400).json({ error: 'Formato de credencial inválido.' });
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(tokenParts[1], 'base64').toString('utf8'));
  } catch (e) {
    console.error('Error decoding Google ID token JWT:', e);
    return res.status(400).json({ error: 'Error al procesar la autenticación de Google.' });
  }

  const googleEmail = payload.email;
  const googleName = payload.name || 'Google User';
  const googleAvatar = payload.picture || null;

  if (!googleEmail) {
    return res.status(400).json({ error: 'El token de Google no contiene un correo válido.' });
  }

  db.get('SELECT * FROM clientes WHERE email = ?', [googleEmail], (err, row) => {
    if (err) {
      console.error('Error querying email for google login:', err);
      return res.status(500).json({ error: 'Error al autenticar con Google.' });
    }

    if (row) {
      let cart = [];
      try {
        if (row.cart) cart = JSON.parse(row.cart);
      } catch (e) {
        console.error('Error parsing cart from DB:', e);
      }

      let favorites = [];
      try {
        if (row.favorites) favorites = JSON.parse(row.favorites);
      } catch (e) {
        console.error('Error parsing favorites from DB:', e);
      }

      // If user has no avatar stored, save Google's picture as fallback
      if (!row.avatar && googleAvatar) {
        db.run('UPDATE clientes SET avatar = ? WHERE id = ?', [googleAvatar, row.id]);
      }

      // User exists, return user session
      return res.json({
        id: row.id,
        username: row.username,
        email: row.email,
        role: row.role,
        cart,
        favorites,
        avatar: row.avatar || googleAvatar,
        phone: row.phone || null,
        isNewUser: false
      });
    }

    // Register user automatically
    const id = `usr-${Date.now()}`;
    const username = googleName.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 100);
    const createdAt = new Date().toISOString();

    const insertQuery = `
      INSERT INTO clientes (id, username, email, password, role, googleAuth, createdAt, cart, favorites, avatar, phone)
      VALUES (?, ?, ?, NULL, 'client', 1, ?, '[]', '[]', ?, NULL)
    `;

    db.run(insertQuery, [id, username, googleEmail, createdAt, googleAvatar], function(insertErr) {
      if (insertErr) {
        console.error('Error auto-registering Google client:', insertErr);
        return res.status(500).json({ error: 'Error al crear perfil para inicio de sesión con Google.' });
      }
      res.json({ id, username, email: googleEmail, role: 'client', cart: [], favorites: [], avatar: googleAvatar, phone: null, isNewUser: true });
    });
  });
});

// Update Profile details (Avatar, Phone and Username)
app.post('/api/auth/update-profile', (req, res) => {
  const { userId, avatar, phone, username } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'Falta el identificador de usuario.' });
  }

  const fields = [];
  const params = [];
  if (avatar !== undefined) { fields.push('avatar = ?'); params.push(avatar); }
  if (phone !== undefined) { fields.push('phone = ?'); params.push(phone); }
  if (username !== undefined) { fields.push('username = ?'); params.push(username); }

  if (fields.length === 0) {
    return res.json({ success: true });
  }

  params.push(userId);
  db.run(`UPDATE clientes SET ${fields.join(', ')} WHERE id = ?`, params, function(err) {
    if (err) {
      console.error('Error updating user profile in DB:', err);
      return res.status(500).json({ error: 'Error al actualizar el perfil.' });
    }
    res.json({ success: true });
  });
});

// GET Anderson's phone number for WhatsApp
app.get('/api/auth/anderson-phone', (req, res) => {
  db.get('SELECT phone FROM clientes WHERE username = "Anderson"', [], (err, row) => {
    if (err || !row) {
      return res.json({ phone: '19093298849' });
    }
    res.json({ phone: row.phone || '19093298849' });
  });
});

// Get complete current user details from DB
app.get('/api/auth/me', (req, res) => {
  const { userId } = req.query;
  if (!userId) {
    return res.status(400).json({ error: 'Falta el id de usuario.' });
  }
  db.get('SELECT id, username, email, role, googleAuth, createdAt, cart, favorites, avatar, phone FROM clientes WHERE id = ?', [userId], (err, row) => {
    if (err) {
      console.error('Error fetching user details:', err);
      return res.status(500).json({ error: 'Error interno del servidor.' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Usuario no encontrado.' });
    }
    let cart = [];
    try { if (row.cart) cart = JSON.parse(row.cart); } catch (e) {}
    let favorites = [];
    try { if (row.favorites) favorites = JSON.parse(row.favorites); } catch (e) {}

    res.json({
      id: row.id,
      username: row.username,
      email: row.email,
      role: row.role,
      googleAuth: row.googleAuth,
      createdAt: row.createdAt,
      cart,
      favorites,
      avatar: row.avatar || null,
      phone: row.phone || null
    });
  });
});

// Sync User Cart and Favorites Endpoint
app.post('/api/auth/sync', (req, res) => {
  const { userId, cart, favorites } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'Falta el identificador de usuario para sincronizar.' });
  }

  const cartStr = JSON.stringify(cart || []);
  const favoritesStr = JSON.stringify(favorites || []);

  db.run(
    'UPDATE clientes SET cart = ?, favorites = ? WHERE id = ?',
    [cartStr, favoritesStr, userId],
    function(err) {
      if (err) {
        console.error('Error updating user session data in SQLite:', err);
        return res.status(500).json({ error: 'Error al sincronizar datos del usuario.' });
      }
      res.json({ success: true });
    }
  );
});

// Helper check for admin principal
const isAdminPrincipal = (req) => {
  const adminHeader = req.headers['x-admin-user'] || '';
  return adminHeader.toLowerCase() === 'anderson';
};

// GET all users (Anderson only)
app.get('/api/users', (req, res) => {
  if (!isAdminPrincipal(req)) {
    return res.status(403).json({ error: 'Acceso denegado. Operación permitida únicamente al administrador principal Anderson.' });
  }

  db.all('SELECT id, username, email, role, googleAuth, createdAt, cart, favorites, phone FROM clientes', [], (err, rows) => {
    if (err) {
      console.error('Error fetching users from DB:', err);
      return res.status(500).json({ error: 'Error al obtener los usuarios.' });
    }
    res.json(rows);
  });
});

// UPDATE user (Anderson only)
app.put('/api/users/:id', (req, res) => {
  if (!isAdminPrincipal(req)) {
    return res.status(403).json({ error: 'Acceso denegado. Operación permitida únicamente al administrador principal Anderson.' });
  }

  const { id } = req.params;
  const { username, email, role, password } = req.body;

  const fields = [];
  const params = [];

  if (username !== undefined) { fields.push('username = ?'); params.push(username); }
  if (email !== undefined) { fields.push('email = ?'); params.push(email); }
  if (role !== undefined) { fields.push('role = ?'); params.push(role); }
  if (password !== undefined && password !== null && password !== '') { 
    fields.push('password = ?'); 
    params.push(password); 
  }

  if (fields.length === 0) {
    return res.json({ success: true, id });
  }

  const query = `UPDATE clientes SET ${fields.join(', ')} WHERE id = ?`;
  params.push(id);

  db.run(query, params, function(err) {
    if (err) {
      console.error('Error updating user in DB:', err);
      return res.status(500).json({ error: 'Error al actualizar el usuario en la base de datos.' });
    }
    res.json({ success: true, id });
  });
});

// DELETE user (Anderson only)
app.delete('/api/users/:id', (req, res) => {
  if (!isAdminPrincipal(req)) {
    return res.status(403).json({ error: 'Acceso denegado. Operación permitida únicamente al administrador principal Anderson.' });
  }

  const { id } = req.params;
  db.run('DELETE FROM clientes WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Error deleting user from DB:', err);
      return res.status(500).json({ error: 'Error al eliminar el usuario de la base de datos.' });
    }
    res.json({ success: true });
  });
});

// GET all chat threads for a user
app.get('/api/chats', (req, res) => {
  const { userId } = req.query;
  if (!userId) {
    return res.json([]);
  }
  db.all('SELECT * FROM chat_threads WHERE userId = ? ORDER BY createdAt DESC', [userId], (err, rows) => {
    if (err) {
      console.error('Error fetching chat threads:', err);
      return res.status(500).json({ error: 'Error al obtener los chats.' });
    }
    res.json(rows || []);
  });
});

// CREATE a new chat thread
app.post('/api/chats', (req, res) => {
  const { userId, title } = req.body;
  if (!userId) {
    return res.status(400).json({ error: 'Falta el id de usuario.' });
  }
  const id = `thread-${Date.now()}`;
  const createdAt = new Date().toISOString();
  const threadTitle = title || `Conversación ${new Date().toLocaleDateString('es-CO')}`;

  db.run('INSERT INTO chat_threads (id, userId, title, createdAt) VALUES (?, ?, ?, ?)', [id, userId, threadTitle, createdAt], function(err) {
    if (err) {
      console.error('Error creating chat thread:', err);
      return res.status(500).json({ error: 'Error al crear el chat.' });
    }
    res.json({ id, userId, title: threadTitle, createdAt });
  });
});

// DELETE a chat thread and all its messages
app.delete('/api/chats/:threadId', (req, res) => {
  const { threadId } = req.params;
  db.run('DELETE FROM chat_threads WHERE id = ?', [threadId], function(err) {
    if (err) {
      console.error('Error deleting thread:', err);
      return res.status(500).json({ error: 'Error al eliminar el chat.' });
    }
    db.run('DELETE FROM chat_messages WHERE threadId = ?', [threadId], (msgErr) => {
      if (msgErr) console.error('Error deleting thread messages:', msgErr);
      res.json({ success: true });
    });
  });
});

// GET all messages for a specific chat thread
app.get('/api/chats/:threadId/messages', (req, res) => {
  const { threadId } = req.params;
  db.all('SELECT * FROM chat_messages WHERE threadId = ? ORDER BY createdAt ASC', [threadId], (err, rows) => {
    if (err) {
      console.error('Error fetching chat messages:', err);
      return res.status(500).json({ error: 'Error al obtener mensajes.' });
    }
    const mapped = rows.map(r => ({
      role: r.role,
      content: r.content,
      recommendedProductIds: r.recommendedProductIds ? JSON.parse(r.recommendedProductIds) : []
    }));
    res.json(mapped);
  });
});

// POST a new message to a chat thread, saving both message and AI response
app.post('/api/chats/:threadId/messages', async (req, res) => {
  const { threadId } = req.params;
  const { content, user } = req.body;

  if (!content) {
    return res.status(400).json({ error: 'Falta el contenido del mensaje.' });
  }

  const userMsgId = `msg-usr-${Date.now()}`;
  const userCreatedAt = new Date().toISOString();

  // 1. Save user message to database
  db.run(
    'INSERT INTO chat_messages (id, threadId, role, content, recommendedProductIds, createdAt) VALUES (?, ?, "user", ?, "[]", ?)',
    [userMsgId, threadId, content, userCreatedAt],
    (err) => {
      if (err) console.error('Error saving user message to SQLite:', err);
    }
  );

  // 2. Fetch full message history for this thread to send to Gemini (maintaining context)
  db.all('SELECT role, content, recommendedProductIds FROM chat_messages WHERE threadId = ? ORDER BY createdAt ASC', [threadId], async (histErr, rows) => {
    if (histErr) {
      console.error('Error loading history for Gemini:', histErr);
    }

    const history = rows || [];
    const contents = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    // If history is empty, add the current message
    if (contents.length === 0) {
      contents.push({ role: 'user', parts: [{ text: content }] });
    }

    try {
      const products = await getProductsFromDb();
      const isAnderson = user && user.toLowerCase() === 'anderson';
      let systemPrompt = '';

      if (isAnderson) {
        // Fetch users list helper
        const usersList = await new Promise((resolve) => {
          db.all('SELECT id, username, email, role, phone, cart, favorites, createdAt FROM clientes', [], (dbErr, uRows) => {
            resolve(uRows || []);
          });
        });

        // Fetch all transactions helper
        const transactionsList = await new Promise((resolve) => {
          db.all('SELECT * FROM transactions', [], (dbErr, tRows) => {
            resolve(tRows || []);
          });
        });

        systemPrompt = `Eres el Asistente de Crecimiento y Consultor de Negocios de Reto de bienestar en 7 días para Anderson Daniel Ballen.
Tu trabajo es asistir a Anderson en la toma de decisiones, análisis del negocio, consultas sobre la base de datos, prospectos y ventas.
Tienes acceso a toda la información del negocio en tiempo real.

Base de datos para análisis (Productos, Clientes, Prospectos y Transacciones Contables):

1. PRODUCTOS EN INVENTARIO (Catálogo Gano Excel):
${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, price: p.price, wholesalePrice: p.wholesalePrice, sku: p.sku, pv: p.pv, cv: p.cv, stock: p.stock })), null, 2)}

2. CLIENTES REGISTRADOS:
${JSON.stringify(usersList.map(u => ({ username: u.username, email: u.email })), null, 2)}

3. ÚLTIMAS TRANSACCIONES FINANCIERAS (Movimientos de caja):
${JSON.stringify(transactionsList.slice(-15), null, 2)}

Instrucciones para asistir a Anderson:
1. Responde de forma sumamente profesional, sofisticada (luxury style) y precisa. Dirígete siempre a él como 'Anderson' de forma distinguida.
2. Si Anderson te hace preguntas sobre inventario, clientes, prospectos o finanzas, calcula la respuesta usando la base de datos provista arriba.
3. Todos los precios están en Dólares (USD). Formatea las cifras como USD (ej: $30 USD).
4. Puedes responder en formato Markdown (puedes incluir tablas, listas con viñetas, títulos y negritas). Tu respuesta se renderizará con un visualizador interactivo.

Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "text": "Tu respuesta detallada para Anderson en español (ej: análisis del negocio, consejos de reclutamiento, etc.).",
  "recommendedProductIds": []
}
`;
      } else {
        systemPrompt = `Eres el Asistente Experto en Nutrición y Bienestar de Reto de bienestar en 7 días. Tu trabajo es guiar al cliente y recomendarle bebidas saludables y suplementos enriquecidos con Ganoderma Lucidum de nuestro catálogo (como el café clásico, 3 en 1, mocha, chocolate Schokolade o té Rooibos) en base a sus necesidades de salud, niveles de energía o gustos personales.
Todos los precios están expresados en Dólares (USD) (ej: 30 USD).

Catálogo de productos de la tienda (SOLO puedes recomendar de esta lista, usando sus IDs exactos):
${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, brand: p.brand, price: p.price, image: p.imageUrl, description: p.description, family: p.family, notes: { salida: p.notes_salida, corazon: p.notes_corazon, fondo: p.notes_fondo } })), null, 2)}

Instrucciones importantes:
1. Si el cliente tiene preguntas de salud o energía, recomiéndale el producto más adecuado de NUESTRO catálogo, explicando detalladamente por qué le beneficiará el Ganoderma Lucidum.
2. Sé extremadamente cordial, profesional y elegante (estilo luxury). Habla en español.
3. Si el usuario te hace preguntas generales o no relacionadas con bienestar, guíalo amablemente de vuelta a los productos saludables.

Debes responder estrictamente en formato JSON con la siguiente estructura:
{
  "text": "La respuesta conversacional para el cliente escrita en español, detallando los beneficios y por qué se le recomienda el producto.",
  "recommendedProductIds": ["id-del-producto-1", "id-del-producto-2"]
}

IMPORTANTE: "recommendedProductIds" debe ser un array de strings conteniendo únicamente los IDs de los productos del catálogo que estás recomendando en tu texto (ej: ["gano-3in1", "gano-classic"]). Si no recomiendas ningún producto específico de nuestro catálogo actual, pon un array vacío [].`;
      }

      const payload = {
        contents,
        systemInstruction: {
          parts: [{ text: systemPrompt }]
        },
        generationConfig: {
          responseMimeType: 'application/json'
        }
      };

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const result = await response.json();
        const rawText = result.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
        
        let parsed = { text: 'No se pudo generar una respuesta.', recommendedProductIds: [], emailAction: null };
        try {
          parsed = JSON.parse(rawText);
        } catch(pe) {
          parsed = { text: rawText, recommendedProductIds: [], emailAction: null };
        }

        // Process promotion emails if emailAction is returned
        if (parsed.emailAction && parsed.emailAction.action === 'send_promotion') {
          const actionInfo = parsed.emailAction;
          let targetEmails = [];

          if (actionInfo.recipients.includes('all')) {
            const allUsers = await new Promise((resAll) => {
              db.all('SELECT email FROM clientes WHERE role != "admin"', [], (errAll, rowsAll) => {
                resAll(rowsAll || []);
              });
            });
            targetEmails = allUsers.map(u => u.email).filter(Boolean);
          } else {
            targetEmails = actionInfo.recipients.filter(Boolean);
          }

          if (targetEmails.length > 0) {
            // Register promotion in DB
            const promoId = `promo-${Date.now()}`;
            const expiryDate = new Date();
            expiryDate.setDate(expiryDate.getDate() + Number(actionInfo.durationDays || 7));
            const expiryStr = expiryDate.toISOString().split('T')[0];

            db.run(
              'INSERT INTO promotions (id, productName, discountValue, expiryDate, emails, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
              [promoId, actionInfo.productName, actionInfo.discountValue, expiryStr, JSON.stringify(targetEmails), new Date().toISOString()],
              (promoDbErr) => {
                if (promoDbErr) console.error('Error saving promotion to SQLite:', promoDbErr);
              }
            );

            // Send emails in background
            for (const recipientEmail of targetEmails) {
              const emailHtml = `
                <div style="font-family: 'Georgia', serif; background-color: #0b0b0b; color: #ffffff; padding: 40px; border: 1px solid #c5a880; max-width: 600px; margin: 0 auto; border-radius: 12px;">
                  <div style="text-align: center; border-bottom: 1px solid #c5a880; padding-bottom: 20px; margin-bottom: 30px;">
                    <h1 style="font-size: 24px; color: #c5a880; tracking: 2px; margin: 0; text-transform: uppercase;">Atelier Urbano</h1>
                    <p style="font-size: 10px; color: #888888; tracking: 3px; text-transform: uppercase; margin: 5px 0 0 0;">Haute Parfumerie & Luxury Experience</p>
                  </div>
                  
                  <h2 style="font-size: 20px; color: #ffffff; font-weight: normal; margin-bottom: 20px; text-align: center;">Invitación Exclusiva para ti</h2>
                  
                  <p style="font-size: 14px; line-height: 1.8; color: #cccccc; margin-bottom: 30px; text-align: justify;">
                    ${actionInfo.body}
                  </p>

                  <div style="background-color: #121212; border: 1px dashed #c5a880; padding: 20px; text-align: center; border-radius: 8px; margin-bottom: 30px;">
                    <p style="font-size: 11px; text-transform: uppercase; color: #888888; margin: 0 0 8px 0;">Producto Exclusivo</p>
                    <p style="font-size: 18px; font-weight: bold; color: #ffffff; margin: 0 0 10px 0;">${actionInfo.productName}</p>
                    <p style="font-size: 11px; text-transform: uppercase; color: #888888; margin: 0 0 8px 0;">Precio de Oferta Especial</p>
                    <p style="font-size: 24px; font-weight: bold; color: #c5a880; margin: 0 0 10px 0;">$${new Intl.NumberFormat('es-CO').format(actionInfo.discountValue)} COP</p>
                    <p style="font-size: 11px; color: #888888; margin: 0;">Válido hasta el: <strong style="color: #ffffff;">${expiryStr}</strong></p>
                  </div>

                  <div style="text-align: center; margin-bottom: 20px;">
                    <a href="http://localhost:5173" style="background-color: #c5a880; color: #0b0b0b; text-decoration: none; padding: 12px 30px; font-size: 12px; text-transform: uppercase; font-weight: bold; border-radius: 4px; display: inline-block; tracking: 1px;">Acceder a la Promoción</a>
                  </div>

                  <p style="font-size: 10px; color: #666666; text-align: center; margin-top: 40px; border-t: 1px solid #222222; padding-top: 20px;">
                    Este es un beneficio exclusivo otorgado a clientes selectos de Atelier Urbano. Todos los derechos reservados.
                  </p>
                </div>
              `;

              smtpTransporter.sendMail({
                from: `"Atelier Urbano" <${EMAIL_USER}>`,
                to: recipientEmail,
                subject: actionInfo.subject || `Invitación Exclusiva: ${actionInfo.productName}`,
                html: emailHtml
              }).then(() => console.log(`[Promoción] Correo enviado con éxito a ${recipientEmail}`))
                .catch(mErr => console.error(`[Promoción] Error enviando correo a ${recipientEmail}:`, mErr));
            }
          }
        }

        // Save AI response message to database
        const modelMsgId = `msg-model-${Date.now()}`;
        const modelCreatedAt = new Date().toISOString();
        const recommendedStr = JSON.stringify(parsed.recommendedProductIds || []);

        db.run(
          'INSERT INTO chat_messages (id, threadId, role, content, recommendedProductIds, createdAt) VALUES (?, ?, "model", ?, ?, ?)',
          [modelMsgId, threadId, parsed.text, recommendedStr, modelCreatedAt],
          (saveModelErr) => {
            if (saveModelErr) console.error('Error saving model message to SQLite:', saveModelErr);
          }
        );

        res.json(parsed);
      } else {
        const errorText = await response.text();
        console.error('Gemini API call failed status:', response.status, 'body:', errorText);
        res.status(500).json({ error: 'Error calling Gemini API.', details: errorText });
      }
    } catch(gemErr) {
      console.error('Error in chat thread recommend handler:', gemErr);
      res.status(500).json({ error: 'Error interno en la conversación.' });
    }
  });
});

// GET active promotions for a user by email
app.get('/api/promotions/active', (req, res) => {
  const { email } = req.query;
  if (!email) {
    return res.json([]);
  }
  const todayStr = new Date().toISOString().split('T')[0];
  db.all('SELECT * FROM promotions WHERE expiryDate >= ?', [todayStr], (err, rows) => {
    if (err) {
      console.error('Error fetching active promotions:', err);
      return res.status(500).json({ error: 'Error al cargar las promociones.' });
    }
    const matched = (rows || []).filter(r => {
      try {
        const emails = JSON.parse(r.emails);
        return emails.includes(email);
      } catch(e) {
        return false;
      }
    });
    res.json(matched);
  });
});

// Prospects CRUD Routes
app.get('/api/prospects', (req, res) => {
  db.all('SELECT * FROM prospects ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching prospects:', err);
      return res.status(500).json({ error: 'Error al obtener prospectos.' });
    }
    res.json(rows || []);
  });
});

app.post('/api/prospects', (req, res) => {
  const { name, email, phone, message } = req.body;
  const id = `prsp-${Date.now()}`;
  const createdAt = new Date().toISOString();

  db.run(
    'INSERT INTO prospects (id, name, email, phone, message, status, createdAt) VALUES (?, ?, ?, ?, ?, "Nuevo", ?)',
    [id, name, email, phone, message, createdAt],
    function(err) {
      if (err) {
        console.error('Error saving prospect:', err);
        return res.status(500).json({ error: 'Error al registrar su postulación.' });
      }
      res.json({ success: true, id });
    }
  );
});

app.put('/api/prospects/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.run(
    'UPDATE prospects SET status = ? WHERE id = ?',
    [status, id],
    function(err) {
      if (err) {
        console.error('Error updating prospect:', err);
        return res.status(500).json({ error: 'Error al actualizar prospecto.' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/prospects/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM prospects WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Error deleting prospect:', err);
      return res.status(500).json({ error: 'Error al eliminar prospecto.' });
    }
    res.json({ success: true });
  });
});

// Team Activities CRUD Routes
app.get('/api/activities', (req, res) => {
  db.all('SELECT * FROM team_activities ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) {
      console.error('Error fetching team activities:', err);
      return res.status(500).json({ error: 'Error al obtener actividades del equipo.' });
    }
    res.json(rows || []);
  });
});

app.post('/api/activities', (req, res) => {
  const { username, activityType, details } = req.body;
  const id = `act-${Date.now()}`;
  const createdAt = new Date().toISOString();

  db.run(
    'INSERT INTO team_activities (id, username, activityType, details, status, createdAt) VALUES (?, ?, ?, ?, "Pendiente", ?)',
    [id, username, activityType, details, createdAt],
    function(err) {
      if (err) {
        console.error('Error saving activity:', err);
        return res.status(500).json({ error: 'Error al registrar actividad.' });
      }
      res.json({ success: true, id });
    }
  );
});

app.put('/api/activities/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  db.run(
    'UPDATE team_activities SET status = ? WHERE id = ?',
    [status, id],
    function(err) {
      if (err) {
        console.error('Error updating activity status:', err);
        return res.status(500).json({ error: 'Error al actualizar estado de la actividad.' });
      }
      res.json({ success: true });
    }
  );
});

app.delete('/api/activities/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM team_activities WHERE id = ?', [id], function(err) {
    if (err) {
      console.error('Error deleting activity:', err);
      return res.status(500).json({ error: 'Error al eliminar actividad.' });
    }
    res.json({ success: true });
  });
});

// Servir los archivos estáticos de la app de React en producción
app.use(express.static(path.join(__dirname, 'dist')));

// Ruta comodín para redirigir cualquier navegación del frontend al index.html
app.get(/^\/(?!api).*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Gano Excel USA Partner service running on http://localhost:${PORT}`);
});
