const express = require('express')
const router = express.Router()

const { getAllItems, getItemById, createItem } = require('../controllers/listItem.controller')

router.route('/')
    .get(getAllItems)
    .post(createItem)

router.route('/:id')
    .get(getItemById)
    .put((req, res) => {
        res.send('Update specific item')
    })
    .delete((req, res) => {
        res.send('Delete specific item')
    })

module.exports = router