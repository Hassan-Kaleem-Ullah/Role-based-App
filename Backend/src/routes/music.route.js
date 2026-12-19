const express = require('express');
const musicController = require('../controllers/music.controller');
const multer = require('multer');
const authMiddleware = require('../middleware/auth.middleware');

const router = express.Router();

const fileMiddleware = multer({
    storage: multer.memoryStorage()

})

router.post('/uploadMusic', authMiddleware, fileMiddleware.single('music'), musicController.uploadMusic);
router.get('/getMusic', musicController.getMusic);

module.exports = router;