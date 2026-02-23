const service=require('express')
const{userConttoller}=require('../controllers/userController')

const router=express.Router()

router.post('/create',userController)

module.exports=router