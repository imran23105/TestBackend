const mongoose=require("mongoose")

const eventSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    date:{
        type:Date,
        required:true,
        unique:[true,"User Already registered"],
    },
    venue:{
        type:String,
        required:true,
    },
   desc: {
    type: String,
    required: true
        }

})

const eventModel=mongoose.model('event',eventSchema)

module.exports=eventModel;