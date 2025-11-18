require('dotenv').config();
const express = require('express');

const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');

const app = express()

const DbConnection = require('./app/config/database')
DbConnection()

// Middleware
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Session middleware
app.use(session({
  secret: process.env.SESSION_SECURITY_KEY,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 }
}));

// Flash middleware
app.use(flash());

// Global variables middleware
app.use((req, res, next) => {
  res.locals.success = req.flash('success');
  res.locals.error = req.flash('error');
  res.locals.currentUser = req.session.user || null;
  next();
});

// Routes
const router = require('./app/router/authrouter')
app.use(router)

const userRouter = require('./app/router/usersrouter')
app.use(userRouter)

const blogrouter = require("./app/router/blogsrouter")
app.use(blogrouter)


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});