require('dotenv').config()
const jwt = require('jsonwebtoken')
const argon2 = require('argon2')
const User = require('../models/User.model')

const createToken = (id, is_admin) => {
    const payload = { id: id, is_admin: is_admin }
    const token = jwt.sign(payload, process.env.JWT_KEY, { expiresIn: '1h' })
    return token
}

const registerUser  = async (username, password) => {
    const user = await User.findOne({
        where: {
            username: username
        }
    })
    if(user){
        throw new Error('Username already exists')
    }else{
        const hash = await argon2.hash(password)
        const user = await User.create({
            username: username,
            password_hash: hash
        })
        return user
    }
}

const loginUser = async (username, password) => {
    const user = await User.findOne({
            where: {
                username: username
            }
        })
        // check if user exists
        if(!user){
            throw new Error('Invalid credentials')
        }
        //give JWT if valid credentials
        if(await argon2.verify(user.password_hash, password)){
            const token = createToken(user.id, user.is_admin)
            return token
        }else{
            throw new Error('Invalid credentials')
        }
}

module.exports = {
    createToken,
    registerUser,
    loginUser
}