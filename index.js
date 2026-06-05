const express = require('express')
const dotenv = require('dotenv')
const authRoutes = require('./routes/auth_routes')
const connectDb = require('./config/db')
const profileRoutes = require('./routes/profile_routes')
const app = express()
dotenv.config()

app.use(express.json())
app.use('/auth', authRoutes)
app.use('/profile', profileRoutes)

app.listen(process.env.PORT, () => {
    console.log(`Server is running at`, process.env.BASE_URL)
    connectDb()
})