import { notesModel } from "../../DB/models/notesmodel.js"
import mongoose from "mongoose"
import { usermodel } from "../../DB/models/users.model.js"





export const createNote =async (userId,data)=>{
    const {title ,content}=data
    const note =await notesModel.create({title,content,userId})
 return {
    message:'note created'

 }
}




export const updatenote =async (userId,noteid,data)=>{
   
   
    const note = await notesModel.findById(noteid)
    if (!note){
        return {message:'no note '}

    }
    if (note.userId.toString() !== userId){
        return {message:'not authried'}
    }

     const updatednote = await notesModel.findByIdAndUpdate(
        noteid,
       data,
        {new:true}    
     )
 return updatednote
} 

export const replacenote =async (userId,noteid,data)=>{
   
 

    const note = await notesModel.findById(noteid)
    if (!note){
        return {message:'no note '}

    }
    if (note.userId.toString() !== userId){
        return {message:'not authried'}
    }
  const {title,content}=data


     const replacednote = await notesModel.replaceOne(
        {_id:noteid,userId},
       {title,
       content,
       userId
            })
 return replacednote
} 



 export const updatetitles =async (userId,data)=>{
    const {title}=data
    // const user =await usermodel.findById(userId)
    const notes =await notesModel.updateMany(
        {userId},
        {$set:{title}}
    )
return notes
 }



 export const  deletenote =async (noteid)=>{
    const deleted =await notesModel.deleteOne(
        {_id :noteid,userId }
    )

   return deleted
 }


 export const paginate =async (userId )=>{
    const notes =await notesModel.find({userId}).sort({createdAt:-1})  
    
 
  return notes

 }



 export const getnote = async (userid ,noteid)=>{
    const note =await notesModel.findById({
        _id :noteid,
        userid
    })
    return note
 }

 export const getbycontent =async (userId,data)=>{
  const {content}=data
    const note =await notesModel.findOne({
        userId:new mongoose.Types.ObjectId(userid),
    content
})

    return note
 }

 export const noteuser=async (userId)=>{
    const notes =await notesModel.find({userId}).select('title userId createAt')
    .populate({path:'userId',select:'email'})
 
    return  notes

 }

//  export const  aggregate = async (userId, title)=>{
    
 
//  }
 

  export const deletenotes =async (userId)=>{
    const notes=await notesModel.deleteMany(
        {userId:new mongoose.Types.ObjectId(userId)})
    return notes

  }

  