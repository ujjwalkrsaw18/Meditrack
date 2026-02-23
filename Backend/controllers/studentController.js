const studentData=[]
const studentInfo=(req,res)=>{
    try{
        const{name,age,rollno}=req.body;
        if(!name || !age || !rollno){
            return res.status(400).json({msg:"all fields are required"})
        }
        studentData.push({name,age,rollno})
        res.status(201).json({data:studentData,msg:"data created"})
    }
    catch(err){
        res.status(500).json({error:err,msg:"internal"})
    }   
}

module.exports={studentInfo}