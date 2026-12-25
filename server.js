require('dotenv').config()
const express = require('express')
const app = express()
const cors = require('cors')
const PORT = process.env.PORT || 5000
const usersRouter = require('./routes/users.routes')
const mongoose = require('mongoose')
const projectsRouter = require('./routes/projects.routes')
//Middlewares
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cors())

//Routes
app.use('/api',usersRouter)
app.use('/api',projectsRouter)
app.use('/api',require('./routes/message.routes'))


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
  console.log('Connected to MongoDB')
  app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`)
})
}).catch((err)=>{
  console.log(err)
})