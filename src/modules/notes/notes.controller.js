import { Router } from "express";
import { createNote, deletenotes, getbycontent, getnote, noteuser, paginate, replacenote, updatenote, updatetitles } from "./notes.service.js";
import { auth } from "../../middleware/auth.middleware.js";
import { notesModel } from "../../DB/models/notesmodel.js";
const router =Router()



router.post('/addnote',auth,async(req,res)=>{
    
    const notedata =await createNote(req.userid,req.body)
    res.json(notedata)
})

router.patch('/updatenote/:noteid',auth,async(req,res)=>{
    const updatedata =await updatenote(req.userid,req.params.noteid,req.body)
    res.json(updatedata)
})

router.put('/replacenote/:noteid',auth,async(req,res)=>{
    const replaceddata =await replacenote(req.userid,req.params.noteid,req.body)
    res.json(replaceddata)
})

router.patch('/updatetitles',auth,async(req,res)=>{
    const updatedtitles=await updatetitles(req.userid,req.body)
    res.json(updatedtitles)
})

router.delete('/deletenote/:noteid',auth,async(req,res)=>{
    const deleted= await delete(req.userid,req.params.noteid);
    res.json(deleted)
})

router.get('/paginate',auth,async(req,res)=>{
    const data =await paginate(req.userid)
    res.json(data)
})

router.get('/getnote/:noteid',auth,async (req,res)=>{
    const data=await getnote(req.userid,req.params.noteid)
    res.json(data)
})

router.post('/notebycontent',auth,async(req,res)=>{
    const data =await getbycontent(req.userid,req.body)
    res.json(data)

})

router.get('/noteuser',auth,async(req,res)=>{
    const data =await noteuser(req.userid)
res.json(data)
})

// router.



router.delete('/deleteallnotes',auth,async(req,res)=>{
    const data= await deletenotes(req.userid)
    res.json(data)
})
export default router