const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const fileSchema = new Schema({
    path: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    downloadContent: {
        type: Number,
        required: true,
        default: 0
    },
    user: { // New field
        type: Schema.Types.ObjectId,
        ref: 'users', // refers to UserModel
        required: true
    }
}, { timestamps: true }); // timestamps will help for sorting by date

const File = mongoose.model('files', fileSchema);
module.exports = File;
