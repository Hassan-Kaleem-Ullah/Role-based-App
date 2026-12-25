const express = require('express');
const musicController = require('../controllers/music.controller');
const multer = require('multer');
const authMiddleware = require('../middleware/auth.middleware');
const artistMiddleware = require('../middleware/artist.middleware');

const router = express.Router();

const fileMiddleware = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 20 * 1024 *1024
    },
    fileFilter: (req, file, cb) => {
        if(file.mimetype.startsWith('audio/')) {
            cb(null, true);
        }
        else {
            cb(new Error("Only audio files are allowed!"), false)
        }
    }
})

router.post('/uploadMusic', authMiddleware, artistMiddleware, fileMiddleware.single('music'), musicController.uploadMusic);
router.get('/getMusic', authMiddleware, musicController.getMusic);

module.exports = router;