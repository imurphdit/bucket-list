const User = require('../models/User.model')

const getAllUsers = async (req, res) => {
    try{
        const users = await User.findAll()
        res.status(200).json(users)
    }catch (err) {
        res.status(500).json({ message: 'Error fetching users' })
    }
}

const getUserById = async (req, res) => {
    try {
        const user = await User.findByPk(req.params.id)
        if (!user){
            return res.status(404).json({ message: 'User not found' })
        }
        res.status(200).json(user)
    }catch(err){
        res.status(500).json({ message: 'Error fetching user' })
    }
}

const createUser = async (req, res) => {
    try{
        const user = await User.create(req.body)
        res.status(201).json(user)
    }catch(err){
        res.status(500).json({ message: 'Error creating user' })
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
}