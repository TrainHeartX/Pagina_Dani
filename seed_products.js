import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE_PATH = path.join(__dirname, 'database.sqlite');

const db = new sqlite3.Database(DB_FILE_PATH, (err) => {
  if (err) {
    console.error('Error opening database:', err);
    process.exit(1);
  }
  console.log('Connected to database. Seeding Gano Excel data...');
});

db.serialize(() => {
  // 1. Recreate products table with the updated schema (wholesalePrice, sku, pv, cv added)
  db.run('DROP TABLE IF EXISTS products', (err) => {
    if (err) console.error('Error dropping products table:', err);
  });

  db.run(`
    CREATE TABLE products (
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
  `, (err) => {
    if (err) {
      console.error('Error creating products table:', err);
      process.exit(1);
    }
    console.log('Products table created.');
  });

  // Seed Gano Excel products (17 products + 3 ESPs)
  const products = [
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
      description: "A Sweet, Enriched Hot Cereal. Wholesome grains enriched with Ganoderma lucidum and spirulina.",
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

  products.forEach(p => {
    insertStmt.run([p.id, p.name, p.brand, p.price, p.wholesalePrice, p.sku, p.pv, p.cv, p.stock, p.description, p.family, p.notes_salida, p.notes_corazon, p.notes_fondo, p.imageUrl, p.rating, p.imagePrompt]);
  });
  insertStmt.finalize();
  console.log('Products seeded successfully.');

  // 2. Recreate prospects table
  db.run('DROP TABLE IF EXISTS prospects');
  db.run(`
    CREATE TABLE prospects (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      message TEXT,
      status TEXT DEFAULT 'Nuevo',
      createdAt TEXT NOT NULL
    )
  `, () => {
    console.log('Prospects table created.');
  });

  // 3. Clear existing user sessions and seed Anderson
  db.run('DELETE FROM clientes');
  const defaultAdmins = [
    { id: 'usr-admin', username: 'Anderson', email: 'anderson@ganoexcel.com', password: '2026', role: 'admin' },
    { id: 'usr-admin-sec1', username: 'usu1', email: 'usu1@ganoexcel.com', password: '123456', role: 'admin' }
  ];

  const userStmt = db.prepare(`
    INSERT INTO clientes (id, username, email, password, role, googleAuth, createdAt, cart, favorites)
    VALUES (?, ?, ?, ?, ?, 0, ?, '[]', '[]')
  `);

  const now = new Date().toISOString();
  defaultAdmins.forEach(admin => {
    userStmt.run([admin.id, admin.username, admin.email, admin.password, admin.role, now]);
  });
  userStmt.finalize();
  console.log('Admin users seeded successfully.');

  // 4. Clear other tables to avoid trash data
  db.run('DELETE FROM transactions');
  db.run('DELETE FROM chat_threads');
  db.run('DELETE FROM chat_messages');
  db.run('DELETE FROM promotions');
  db.run('DELETE FROM financial_reports');
  console.log('Other accounting/chat history tables cleared.');
});

db.close((err) => {
  if (err) {
    console.error('Error closing database:', err);
  } else {
    console.log('Database seed completed successfully.');
  }
});
