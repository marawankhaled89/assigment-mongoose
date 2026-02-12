import { usermodel } from "../../DB/models/users.model.js"
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';



 export const signup = async(data)=>{
    const{name, email,password,phone,age}= data

     
    const existingUser = await usermodel.findOne({ email });
    if (existingUser) {
      return { message: 'Email already exists' };
    }
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);


    const user =await usermodel.create({name,email,password:hashedPassword,phone,age})

    return {message:'user added'}
 }



 export const login =async(data)=>{
   const {email,password}=data
   const user = await usermodel.findOne({ email });

   const saltRounds = 10;
    const isequal = await bcrypt.compare(password, user.password);


   if (!user|| !isequal) {
      return { message: 'Email or password are invalid' };
    }


  const SECRET_KEY = 'mySecretKey123'; 

const token = jwt.sign(
  { id: user._id },
  SECRET_KEY,
  { expiresIn: '1d' }
);
    return{
              message: 'login sucssesful',
              token 
    }
 }






export const update = async (userid,data)=>{
   const updateddata = {}
   if (data.name) updateddata.name=data.name
   if (data.age) updateddata.age=data.age
   if (data.email){
      const emailexists = await usermodel.findOne({email:data.email})
      if (emailexists  && emailexists._id.toString() !== userid){
               return { message: 'Email already exists' };
      }
      updateddata.email =data.email
   }
   if (Object.keys(updateddata).length === 0) {
  return { message: 'No data to update' };
}
const user = await usermodel.findByIdAndUpdate(
   userid,
   {$set :updateddata},
   {new:true}

).select('-password')
return user
}



export const deleteuser = async (userid)=>{
const user =await usermodel.findByIdAndDelete(userid)

if(!user){
   return {message :'user not found'}
}   
return {message :'user deleted'}

}


export const users =async(data)=>{
   const user =await usermodel.findById(data)
   return{
      name:user.name,
      age: user.age,
      email:user.email,
      phone :user.phone 
   }
}
//  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY5ODY0Y2E1NTRiNjYwMGJjYzlkMDE5MiIsImlhdCI6MTc3MDQxMDEwOCwiZXhwIjoxNzcwNDk2NTA4fQ.wce8mCTkJcn5hmB1JdNsje8jbLVi-bA8NW1x-d_ZJHs