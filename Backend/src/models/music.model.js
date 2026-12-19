const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    musicUrl: {
        type: String,
        trim: true,
        required: true
    },
    by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 1,
        maxlength: 100
    }
}, {
    timestamps: true
})

const musicModel = mongoose.model('music', musicSchema);

module.exports = musicModel;