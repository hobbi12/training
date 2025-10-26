const mongoose=require('mongoose');
const gameSchema=mongoose.Schema({
    id:{
        type:Number
    },
    title:{
        type:String
    },
    genre:{
        type:String
    },
    platform:{
        type:String
    },
    rating:{
        type:Number
    },
    image:{
        type:String
    },
    description:{
        type:String
    },
    isFavorite:{
        type:Boolean,
        default:false
    },
})