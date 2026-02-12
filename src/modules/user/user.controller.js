import { Router } from "express";
import { signup ,login, update, users, deleteuser} from "./user.service.js";
import { usermodel } from "../../DB/models/users.model.js";

import { auth } from "../../middleware/auth.middleware.js";
const router =Router()

router.post('/signup',async(req,res)=>{
        const signupData =await signup(req.body)
        res.json(signupData)
        

})


router.post('/login',async (req,res)=>{
        const logindata =await login(req.body)
        res.json(logindata)
})

router.patch('/update',auth,async(req,res)=>{
        const updatedata = await update(req.userid,req.body)
        res.json(updatedata)
})

router.delete('/deleteuser',auth, async(req,res)=>{
        const deletedata =await deleteuser(req.userid)
        res.json(deletedata)
        console.log('USER ID FROM TOKEN:', req.userid);

})
router.get('/getusers/:userid',async(req,res)=>{
        const usersdata= await users(req.params.userid)
        res.json(usersdata)
})
export default router 
