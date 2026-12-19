const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        minlength: 1,
        maxlength: 20,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        minlength: 1,
        maxlength: 30,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true,
        select: false,
        minlength: 1
    },
    role: {
        type: String,
        enum: ['user', 'artist'],
        default: 'user'
    }
}, {
    timestamps: true
}
)

const userModel = mongoose.model('user', userSchema);

module.exports = userModel;