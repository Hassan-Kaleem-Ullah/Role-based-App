const express = require('express');
const authRoute = require('./routes/auth.route');
const cookieParser = require('cookie-parser');
const musicRoute = require('./routes/music.route');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))

app.use(express.static('public'));


app.use('/api/auth', authRoute);
app.use('/api/music', musicRoute);

const path = require('path');

app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

module.exports = app;