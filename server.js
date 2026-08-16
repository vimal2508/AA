require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const bcrypt = require('bcrypt');
const session = require('express-session');

const app = express();
const MONGODB_URI = (process.env.MONGODB_URI || '').trim();
let User = null;
let dbConnected = false;

mongoose.set('strictQuery', false);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(session({
  secret: process.env.SESSION_SECRET || 'dev-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 24 }
}));

const logDbStatus = (message) => {
  console.log(message);
};

async function connectToMongoDB() {
  if (!MONGODB_URI || MONGODB_URI.includes('<') || MONGODB_URI.includes('>')) {
    logDbStatus('⚠ MongoDB URI is missing or placeholder values. Falling back to local storage.');
    return false;
  }

  try {
    logDbStatus('📡 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
      socketTimeoutMS: 8000,
      maxPoolSize: 10
    });

    dbConnected = true;
    logDbStatus('✓ MongoDB connected successfully');

    try {
      User = require('./models/User');
      logDbStatus('✓ User model loaded');
    } catch (err) {
      logDbStatus(`⚠ User model unavailable: ${err.message}`);
    }

    return true;
  } catch (err) {
    dbConnected = false;
    logDbStatus(`✗ MongoDB connection failed: ${err.message}`);
    logDbStatus('⚠ Running in local storage mode');
    return false;
  }
}

connectToMongoDB();

// In-memory user storage for demo/fallback
const localUsers = {};

// ============================================
// Authentication Routes
// ============================================

const handleAuthRequest = async (req, res) => {
  const body = req.body || {};
  const action = (body.action || '').toLowerCase();

  try {
    if (action === 'signup') {
      const name = String(body.name || '').trim();
      const lastName = String(body.lastName || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const referral = String(body.referral || '').trim();

      if (!email || !password || !name) {
        return res.status(400).send('Missing required fields');
      }

      if (dbConnected && User) {
        const existing = await User.findOne({ email });
        if (existing) return res.status(409).send('User already exists');

        const hash = await bcrypt.hash(password, 10);
        const user = new User({ name, lastName, email, password: hash, referral });
        await user.save();

        req.session.user = { id: user._id.toString(), email: user.email, name: user.name };
        console.log(`✓ New user registered (DB): ${email}`);
        return res.redirect('/dashboard.html');
      }

      if (localUsers[email]) {
        return res.status(409).send('User already exists');
      }

      const hash = await bcrypt.hash(password, 10);
      localUsers[email] = {
        id: 'local-' + Date.now(),
        name,
        lastName,
        email,
        password: hash,
        referral
      };

      req.session.user = { id: localUsers[email].id, email, name };
      console.log(`✓ New user registered (Local): ${email}`);
      return res.redirect('/dashboard.html');
    }

    const username = String(body.username || body.email || '').trim().toLowerCase();
    const password = String(body.password || '');

    if (!username || !password) {
      return res.status(400).send('Missing credentials');
    }

    if (dbConnected && User) {
      const user = await User.findOne({ email: username });

      if (user) {
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (passwordMatch) {
          req.session.user = { id: user._id.toString(), email: user.email, name: user.name };
          console.log(`✓ User logged in (DB): ${username}`);
          return res.redirect('/dashboard.html');
        }
      }
    } else {
      const user = localUsers[username];

      if (user) {
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (passwordMatch) {
          req.session.user = { id: user.id, email: user.email, name: user.name };
          console.log(`✓ User logged in (Local): ${username}`);
          return res.redirect('/dashboard.html');
        }
      }
    }

    console.log(`✗ Failed login attempt for: ${username}`);
    return res.status(401).send('Invalid credentials');
  } catch (err) {
    console.error('❌ Authentication error:', err);
    return res.status(500).send('Server error');
  }
};

app.post('/AuthServlet', handleAuthRequest);
app.post('/signup', handleAuthRequest);
app.post('/login', handleAuthRequest);

// ============================================
// API Routes
// ============================================

app.get('/api/me', (req, res) => {
  if (req.session && req.session.user) {
    return res.json({ user: req.session.user });
  }
  return res.status(401).json({ user: null });
});

app.get('/logout', (req, res) => {
  if (req.session) {
    req.session.destroy((err) => {
      if (err) console.error('Logout error:', err);
      console.log('✓ User logged out');
      res.redirect('/index.html');
    });
  } else {
    res.redirect('/index.html');
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'Server is running',
    database: dbConnected ? 'MongoDB connected' : 'Using local storage',
    timestamp: new Date().toISOString()
  });
});

// Database status endpoint
app.get('/api/status', (req, res) => {
  res.json({
    server: 'running',
    database: dbConnected ? 'connected' : 'disconnected',
    users: Object.keys(localUsers).length,
    timestamp: new Date().toISOString()
  });
});

// Serve static files
app.use(express.static(path.join(__dirname)));

// ============================================
// Start Server
// ============================================

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('\n' + '='.repeat(60));
  console.log('✓ SERVER STARTED SUCCESSFULLY!');
  console.log('='.repeat(60));
  console.log(`🌐 Server URL: http://localhost:${PORT}`);
  console.log(`📁 Static files: ${__dirname}`);
  console.log(`💾 Database: ${dbConnected ? 'MongoDB connected' : 'Local storage mode'}`);
  console.log(`📊 Health: http://localhost:${PORT}/health`);
  console.log(`📈 Status: http://localhost:${PORT}/api/status`);
  console.log('\nPress Ctrl+C to stop server\n');
  console.log('='.repeat(60) + '\n');
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n✓ Server shutting down...');
  if (dbConnected) {
    mongoose.connection.close();
  }
  process.exit(0);
});
