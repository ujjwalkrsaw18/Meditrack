const mongoose = require('mongoose');

const connectDb=()=>{
    try{
        mongoose.connect('mongodb+srv://ujjwaldbuser:Ujjwal@123@cluster0.cuhtcsa.mongodb.net/?appName=Cluster0')
        console.log('connected to database')

    }catch(err){
        console.log('error connecting to database',err)
    }
}
module.exports=connectDb;