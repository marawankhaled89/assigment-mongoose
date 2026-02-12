import mongoose from 'mongoose'
 
const notesSchema=new mongoose.Schema({
    title:{
        type: String,
        required:true,
    },
    content:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'users',
        required:true

    },
    createdAt:{

    },
    updatedAt:{

    }},
    {
    timestamps:true

})
export const notesModel=mongoose.model('notes',notesSchema)