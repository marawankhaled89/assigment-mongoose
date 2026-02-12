import express from "express"
import { databaseconnection } from "./DB/db.connection.js"
 import userRouter from './modules/user/user.controller.js'
 import notesRouter from './modules/notes/notes.controller.js'
export const bootstarp =async()=>{
    const app =express()
    app.use(express.json())
    app.use('/notes',notesRouter)
     app.use('/users',userRouter)
    await databaseconnection()
    app.get('/check',(req,res)=>{
        res.json({message:'hi'})
    })
    app.listen(3002,()=>{
        console.log('server running');
        
    })
}