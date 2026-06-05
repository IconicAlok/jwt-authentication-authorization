const mongoose = require('mongoose')

async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log('Db connected')
    } catch (error) {
        console.error(error)
    }
}

module.exports = connectDb