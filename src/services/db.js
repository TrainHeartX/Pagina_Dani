import { PRODUCTS } from '../data/products';

// INITIALIZATION KEYS
const PRODUCTS_KEY = 'aura_db_products';
const USERS_KEY = 'atelierdbuser';
// Pre-populated default admins (Anderson is main, usu1 is secondary)
const DEFAULT_ADMINS = [
  {
    id: 'usr-admin',
    username: 'Anderson',
    email: 'anderson@ganoexcel.com',
    password: '2026',
    role: 'admin',
    createdAt: new Date().toISOString()
  },
  {
    id: 'usr-admin-sec1',
    username: 'usu1',
    email: 'usu1@ganoexcel.com',
    password: '123456',
    role: 'admin',
    createdAt: new Date().toISOString()
  }
];

// Initialize localStorage databases
export const initializeDB = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(PRODUCTS_KEY)) || [];
    // If stored products are from old version (e.g. less than 18 or using remote sanity urls), update to official PRODUCTS
    if (!stored.length || stored.length < PRODUCTS.length || stored.some(p => p.image && p.image.includes('sanity.io'))) {
      localStorage.setItem(PRODUCTS_KEY, JSON.stringify(PRODUCTS));
    }
  } catch (e) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(PRODUCTS));
  }
  
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_ADMINS));
  } else {
    try {
      const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
      DEFAULT_ADMINS.forEach(admin => {
        const adminIndex = users.findIndex(u => u.username === admin.username);
        if (adminIndex > -1) {
          users[adminIndex].password = admin.password;
          users[adminIndex].email = admin.email;
          users[adminIndex].role = 'admin';
        } else {
          users.push(admin);
        }
      });
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch (e) {
      localStorage.setItem(USERS_KEY, JSON.stringify(DEFAULT_ADMINS));
    }
  }
};

// PRODUCTS DATABASE OPERATIONS
export const getProducts = async () => {
  try {
    const res = await fetch('/api/products');
    if (res.ok) {
      return await res.json();
    }
    return PRODUCTS;
  } catch (e) {
    console.error('Error reading products from backend, using fallback PRODUCTS:', e);
    return PRODUCTS;
  }
};

export const addProduct = async (productData) => {
  try {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    return await res.json();
  } catch (e) {
    console.error('Error adding product', e);
    return null;
  }
};

export const updateProduct = async (productId, updatedData) => {
  try {
    const res = await fetch(`/api/products/${productId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData)
    });
    return await res.json();
  } catch (e) {
    console.error('Error updating product', e);
    return null;
  }
};

export const deleteProduct = async (productId) => {
  try {
    await fetch(`/api/products/${productId}`, {
      method: 'DELETE'
    });
  } catch (e) {
    console.error('Error deleting product', e);
  }
};

// USERS DATABASE & AUTHENTICATION OPERATIONS
export const getUsers = () => {
  initializeDB();
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || DEFAULT_ADMINS;
  } catch (e) {
    console.error('Error reading users from DB', e);
    return DEFAULT_ADMINS;
  }
};

export const registerUser = async (username, email, password, avatar, phone) => {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, email, password, avatar, phone })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Fallo al registrar usuario.');
  }
  return data;
};

export const loginUser = async (identifier, password) => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identifier, password })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Credenciales incorrectas.');
  }
  return data;
};

export const loginWithGoogleReal = async (credential) => {
  const res = await fetch('/api/auth/google-login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ credential })
  });

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Error al iniciar sesión con Google.');
  }
  return data;
};

export const syncUserSession = async (userId, cart, favorites) => {
  try {
    const res = await fetch('/api/auth/sync', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, cart, favorites })
    });
    return await res.json();
  } catch (e) {
    console.error('Error syncing user session with server:', e);
    return null;
  }
};

export const updateUserProfile = async (userId, { avatar, phone, username }) => {
  try {
    const res = await fetch('/api/auth/update-profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, avatar, phone, username })
    });
    return await res.json();
  } catch (e) {
    console.error('Error updating user profile:', e);
    return null;
  }
};

export const getAllUsers = async (adminUser) => {
  try {
    const res = await fetch('/api/users', {
      headers: {
        'x-admin-user': adminUser
      }
    });
    if (!res.ok) return [];
    return await res.json();
  } catch (e) {
    console.error('Error fetching all users:', e);
    return [];
  }
};

export const updateUser = async (adminUser, userId, userData) => {
  try {
    const res = await fetch(`/api/users/${userId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-user': adminUser
      },
      body: JSON.stringify(userData)
    });
    return await res.json();
  } catch (e) {
    console.error('Error updating user:', e);
    return null;
  }
};

export const deleteUser = async (adminUser, userId) => {
  try {
    const res = await fetch(`/api/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'x-admin-user': adminUser
      }
    });
    return await res.json();
  } catch (e) {
    console.error('Error deleting user:', e);
    return null;
  }
};

export const getAndersonPhone = async () => {
  try {
    const res = await fetch('/api/auth/anderson-phone');
    if (!res.ok) return '13215394502';
    const data = await res.json();
    return data.phone || '13215394502';
  } catch (e) {
    console.error('Error fetching Anderson phone:', e);
    return '13215394502';
  }
};

export const fetchCurrentUserDetails = async (userId) => {
  try {
    const res = await fetch(`/api/auth/me?userId=${userId}`);
    if (!res.ok) return null;
    return await res.json();
  } catch (e) {
    console.error('Error fetching user profile details:', e);
    return null;
  }
};
