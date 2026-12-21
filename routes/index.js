var express = require('express');
var router = express.Router();
const { categories, filters, listProducts } = require('../lib/catalog');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

router.get('/shop', function(req, res, next) {
  res.render('catalog', { products: listProducts(req.query), categories, filters: filters(req.query) });
});
router.get('/api/products', function(req, res) {
  res.json({ currency: 'INR', products: listProducts(req.query) });
});
router.get('/cart', function(req, res) {
  res.render('cart');
});
router.get('/contact', function(req, res, next) {
  res.render('contact', { title: 'Express' });
});

router.get('/address', function(req, res, next) {
  res.render('address', { title: 'Express' });
});
router.get('/paymentt', function(req, res, next) {
  res.render('paymentt', { title: 'Express' });
});
router.get('/login', function(req, res, next) {
  res.render('login', { title: 'Express' });
});
router.get('/users', function(req, res, next) {
  res.render('users', { title: 'Express' });
});
router.get('/shop2', function(req, res, next) {
  res.redirect('/shop?category=accessories');
});
router.get('/shop3', function(req, res, next) {
  res.redirect('/shop?category=home');
});
router.get('/shop4', function(req, res, next) {
  res.redirect('/shop?category=stationery');
});

module.exports = router;
