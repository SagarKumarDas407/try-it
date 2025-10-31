const express=require('express')
const app=express()
const port=process.env.port||3000 
const web=require('./routes/web')


app.use(express.static('public'))
app.set('view engine', 'ejs')

app.use("/", web)


app.listen(port,()=>{
    console.log(`server is runing  http://localhost:${port}`)
})