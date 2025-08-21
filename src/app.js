const express = require("express");
const app = express();
const port = process.env.PORT ||3000
const db = require("../src/db");
const path = require("path")
const hbs = require("hbs");
const Schema = require("../src/schema");

app.set("view engine", "hbs");
const viewpath = path.join(__dirname, "../public");
app.use(express.static(viewpath))


app.use(express.urlencoded({extended:false}))

app.get("/", (req,res)=>{
    res.send("hello")
})

app.get("/register", (req,res)=>{
    res.render("register")
})

app.post("/register", async (req,res)=>{
    try{
          const person = new Schema({
            username:req.body.username,
            password:req.body.password,
            mobile:req.body.mobile,
            email:req.body.email,
            adharno:req.body.adharno

          })
          console.log("sucess"+ person);
          const result = await person.save();
          res.status(400).render("login")
          
    }catch(err){
       console.log(err);
       res.status(200).render("register")
       
    }
    
})

app.get("/edit", (req,res)=>{
    res.render("edit")
})

app.post('/edit', async (req,res)=>{
    try{
        const username = req.body.username;

        const user = await Schema.findOne({username:username})
        if(!user){
            console.log("user not found");
            
        }

        user.password=req.body.password ||user.password;
        user.mobile=req.body.mobile ||user.mobile;
        user.email=req.body.email ||user.email;
        user.adharno=req.body.adharno ||user.adharno;

        await user.save();

        res.render("edit")
    }catch(err){
        console.log(err);
        res.status(200).render("edit")
        
    }
    
})

app.get("/login",  (req,res)=>{
     res.render("login")
})

app.post("/login", async (req,res)=>{
    try{
       const username=req.body.username;
        const password= req.body.password;

     const user = await Schema.findOne({username:username});
     console.log(user);

     if(user.password === password){
      res.render("edit");
     }
     else{
        res.send("invalid")
     }
     
    // res.status(200).render("login")
    }catch(err){
        console.log(err);
       // res.status(200).render("edit")
    }
})

app.get("/delete", async (req,res)=>{
    res.render("delete")
})

// app.post("/delete", async (req,res)=>{
//     const username = req.body.username;

//    const user = await Schema.findOneAndDelete({username:username});
//    console.log(user);
   

// })

app.post("/delete", async (req, res) => {
    try {
        const username = req.body.username;

        // Find and delete the user
        const user = await Schema.findOneAndDelete({ username: username });

        if (user) {
            console.log(`User ${username} deleted.`);
            res.send("User deleted successfully");
        } else {
            console.log("User not found.");
            res.send("User not found");
        }
    } catch (err) {
        console.log(err);
        res.status(500).send("Error deleting user");
    }
});


app.listen(port, (req,res)=>{
    console.log(`listening at ${port}`);
    
})