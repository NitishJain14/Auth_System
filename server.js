const dotenv = require('dotenv')
dotenv.config()

require('./database/db')


const express = require('express')
const app = express()
const port = process.env.PORT
const authRoutes = require('./routes/authRoutes')

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use('/uploads', express.static('uploads'))

app.use('/api/auth', authRoutes)



app.get("/", (req, res)=>{
    res.send("<h1>Server Is Listening</h1>")
})

app.use((req, res)=>{
    res.status(404).json({message: "Route Not Found"})
})

app.listen(port, ()=>{
    console.log(`Server Started at http://localhost:${port}`)
})