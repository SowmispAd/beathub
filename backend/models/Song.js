const mongoose = require("mongoose");

const songSchema = new mongoose.Schema({

    title:String,

    audioUrl:String,

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    likes:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }]

},{timestamps:true});

module.exports = mongoose.model("Song",songSchema);