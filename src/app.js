require('dotenv').config();
const path = require('path');
const express = require('express');
const morgan = require('morgan');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const methodOverride = require('method-override');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const dashboardRoutes = require('./routes/dashboard');
const projectRoutes = require('./routes/projects');
const blogRoutes = require('./routes/blogs');
const publicRoutes = require('./routes/public');
const { attachUserToLocals } = require('./middleware/locals');

const app = express();

// DB - with fallback to local MongoDB
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/portfolio_cms';
const localMongoUri = 'mongodb://127.0.0.1:27017/portfolio_cms';

mongoose.connect(mongoUri, {
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
})
  .then(() => console.log('✓ MongoDB connected:', mongoUri.includes('mongodb.net') ? 'Atlas' : 'Local'))
  .catch(async (err) => {
    console.error('✗ MongoDB Atlas connection failed:', err.message);
    if (mongoUri !== localMongoUri) {
      console.log('→ Attempting to connect to local MongoDB...');
      try {
        await mongoose.connect(localMongoUri);
        console.log('✓ Connected to local MongoDB');
      } catch (localErr) {
        console.error('✗ Local MongoDB also failed:', localErr.message);
        console.log('\n⚠ Please ensure MongoDB is running:');
        console.log('  - Install: https://www.mongodb.com/try/download/community');
        console.log('  - Or start Atlas cluster and check connection string\n');
      }
    }
  });

// View engine
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'pug');

// Middleware
app.use(morgan('dev'));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, '../public')));

// Sessions
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: mongoUri }),
    cookie: { httpOnly: true, sameSite: 'lax', maxAge: 1000 * 60 * 60 * 24 },
  })
);

app.use(attachUserToLocals);

// Routes
app.get('/', (req, res) => res.render('index'));
app.use('/auth', authRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/projects', projectRoutes);
app.use('/blogs', blogRoutes);
app.use('/portfolio', publicRoutes);

// 404
app.use((req, res) => {
  res.status(404).render('404', { title: 'Not Found' });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
