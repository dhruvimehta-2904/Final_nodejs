const mongoose = require("mongoose");
const validator = require("validator")

const personSchema = mongoose.Schema({
    username:{
      type:String,
      require:true,
      maxLength:30
    },
    password:{
        type:String,
        require:true
    },
    mobile:{
        type:Number,
        require:true,
        maxLength:10,
        validate(value){
            if(value<0){
                throw new Error("number is not possible")
            }
         }
    },
    email:{
        type:String,
        require:true
        
    },
    adharno:{
        type:Number,
        require:true,
        maxLength:10,
        validate(value){
            if(value<0){
                throw new Error("number is not possible")
            }
         }
    }
    
})

const Schema = new mongoose.model("Schema", personSchema);

module.exports = Schema;