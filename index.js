const express = require('express');
const app = express();
const main = require('./database');
const User = require('./models/users');


app.use(express.json());



app.get("/info", async (req,res)=>{
    const ans = await User.find({});
    res.json(ans);
})

app.post("/info", async (req,res)=>{
    // const newUser= new User(req.body);
    // await newUser.save();
try {
    await User.create(req.body);
    res.json({message:"User added successfully"});
} catch (error) {
    
    res.status(400).json({error: error.message});

}
})
app.delete("/info", async (req,res)=>{
    try {
        await User.deleteOne({name:"Sagar"});
        res.json({message:"User deleted successfully"});
    } catch (error) {
        res.status(400).json({error: error.message});
        
    }
})


main().then(()=>{
    console.log("Database connected successfully");
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
});
}).catch((err)=>{
    console.log("Error connecting to database:", err);
});