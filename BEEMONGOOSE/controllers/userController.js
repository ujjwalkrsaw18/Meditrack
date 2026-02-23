const userCreate=require('../services/userServices')

const userController=async(req,res)=>{
    try{
        const {name,mobileNum,emailids}=req.body
        if(!name || !mobileNum || !emailids){
            return "all fields are required"
        }
        const userData=await userCreate(name,mobileNum,emailids)
        res.status(201).json({
            success:true,
            message:"user created successfully",
            data:userData
        })
    }catch(err){
        console.log(err){
            res.status(500).json({error:err,msg'Internal server error'})
        }
    }
}

