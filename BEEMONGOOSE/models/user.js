const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true,'name is required']
    },          
    mobileNum: {
        type: Number,
        required: [true,' is required']        
    },
    emailids:{
        type: String,
        required: [true,'email is required']        
        unique:[true,"duplicate email is not allowed "]
    },
})
module.exports = mongoose.model('User',userSchema)
