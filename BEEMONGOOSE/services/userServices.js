const User=require('../models/user')

const userCreate=async(name,mobileNum,emailids)=>{
    const data=User.create({name,mobileNum,emailids})
    return data;
}
module.exports={userCreate}