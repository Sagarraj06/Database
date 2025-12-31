const mongoose = require ('mongoose');
const {Schema}= mongoose;
 

const user = new Schema({
    name:String,
    age:Number,
    city:String,    
    gender:String

});


const User = mongoose.model('User',user);

module.exports = User;

