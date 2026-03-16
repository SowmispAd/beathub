const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({

    text:String,

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    },

    song:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Song"
    }

},{timestamps:true});

module.exports = mongoose.model("Comment",commentSchema);