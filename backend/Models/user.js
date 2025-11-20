const { required } = require('joi');
const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const userSchema = new Schema({
    Firstname: {
        type: String,
        required: true,
    },
    Lastname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    number: {
        type: String,
        required: true
    }

});


const UserModel = mongoose.model('users', userSchema);
module.exports = UserModel;