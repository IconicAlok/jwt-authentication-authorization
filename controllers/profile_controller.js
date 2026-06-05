const User = require('../model/user_model')
async function getProfile(req, res) {
    try {
        const id = req.id
        const user = await User.findById(id)
        res.json(user)
    } catch (error) {
        res.json({ error: error.message })
    }
}

async function updateProfile(req, res) {
    try {
        const id = req.id
        const user = await User.findByIdAndUpdate(id, req.body, {new: true})
       res.json(user) 
    } catch (error) {
        res.json({error: error.message})
    }
}

module.exports = { getProfile, updateProfile}