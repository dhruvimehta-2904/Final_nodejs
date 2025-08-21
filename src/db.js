const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/person")
.then(()=>{
    console.log("connected successfully");
})
.catch((err)=>{
    console.log(err);  
})
