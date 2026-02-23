const express=require('express')
const connectDb=require('./config/db')
const userRoutes=require('./routes/userRoutes')

const app=express()
const port=5000
app.use(express.json())
app.use('/api/user',userRoutes)

connectDb()

app.listen(5000,()=>{
    console.log('server is running on port 5000')
})  