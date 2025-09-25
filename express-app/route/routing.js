const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Selamat Datang...');
});

router.get('/home', (req, res) => {
    res.send('Halaman Berada (Home)..');
});

router.get('/profil', (req, res) => {
    res.send('Halaman Profil..');
});

router.get('/user/snack', (req, res) => {
    res.send('Halaman Produk Snack..');
});

router.get('/user/drink', (req, res) => {
    res.send('Halaman Produk Soft Drink..');
});

router.get('/user/snack/:id', (req, res) => {
    const id = req.params.id;
    res.send(`Halaman Produk Snack.. (id = ${id})`);
});

router.get('/user/drink/:id', (req, res) => {
    res.send(`Halaman Produk Drink.. (id = ${id})`);
});

module.exports = router;