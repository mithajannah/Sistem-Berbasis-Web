const express = require('express');
const app = express();
const port = 3000;

const routes = require('./route/routing.js');
app.use('/', routes);

app.use((req, res, next) => {
    console.log('Time:', Date.now());
    next();
});

app.get('/', (req, res) => {
    res.send('Halo, ini adalah halaman pembuka');
    res.send('Middleware sedang berjalan');
});

app.get('/home', (req, res) => {
    res.send('Ini adalah halaman home');
});

app.get('/api/users', (req, res) => {
    res.send('Ini adalah halaman users');
});

app.get('/api/users/:userId', (req, res) => {
    const userId = req.params.userId;
    res.send(`Detail untuk pengguna ID: ${userId}`);
});

app.listen(port, () => {
    console.log(`Server berjalan di http://localhost:${port}`);
});
