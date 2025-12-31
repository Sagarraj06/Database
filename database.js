const mongoose = require('mongoose');
const { Schema } = mongoose;

async function main(){
    await mongoose.connect('mongodb+srv://SagarDB:AdSa1612@cluster0.fwytvkw.mongodb.net/Bookstore');
    

    // const userSchema = new Schema({
    //     name:String,
    //     age:Number,
    //     city:String,
    //     gender:String
    // });



    //Model create karna mtlb collection create kaisa karna

    // const user = mongoose.model('User', userSchema);

    // const user1 = new user({
    //     name:"Sagar",
    //     age:21,
    //     city:"Pune",
    //     gender:"Male"
    // });

    // await user1.save();
    // // console.log("User saved:", user1);
    // await user.create({name:'Aditi', age : 20, city:'Mumbai', gender:'Female'});

    // const ans=await user.findOne({name:'Sagar'});
    // console.log(ans);


}

module.exports = main;
