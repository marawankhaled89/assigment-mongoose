import mongoose from 'mongoose'

export const databaseconnection= async ()=>{
    await mongoose.connect('mongodb://localhost:27017/assgiment1').then(()=>{
        console.log('connected');
        
    }).catch((err)=>{
        console.log(err);
        
    })
await mongoose.connection.collection('test').insertOne({ test: true })

}