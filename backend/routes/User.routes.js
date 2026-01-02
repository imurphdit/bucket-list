const express = require('express')
const router = express.Router()

const { getAllUsers, getUserById, createUser } = require('../controllers/userController')

const { auth } = require('../auth/authMiddleware')


router.use(auth)

router.route('/')
    .get(getAllUsers)
    .post(createUser)

router.route('/:id')
    .get(getUserById)
    .put((req, res) => {
        res.send('Update specific user')
    })
    .delete((req, res) => {
        res.send('Delete specific user')
    })

module.exports = router