const argon2 = require('argon2')
const User = require('../models/User.model')
const { createToken, registerUser, loginUser } = require('./authService')

const login = async (req, res) => {
    // deconstruct username & password
    const { username, password } = req.body
    try{
        const token = await loginUser(username, password)
        res.status(200).json({token})
    }catch(err){
        res.status(500).json({ message: err.message })
    }
}

const register = async (req, res) => {
    try{
        const { username, password } = req.body
        const user = await registerUser(username, password)
        res.status(200).json(user)
    }catch(err){
        res.status(500).json({ message: err.message })
    }
}

module.exports = {
    login,
    register,
}