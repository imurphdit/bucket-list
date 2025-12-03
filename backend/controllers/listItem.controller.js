const listItem = require('../models/listItem.model')

const getAllItems = async (req, res) => {
    try{
        const items = await listItem.findAll()
        res.status(200).json(items)
    }catch (err) {
        res.status(500).json({ message: 'Error fetching items' })
    }
}

const getItemById = async (req, res) => {
    try {
        const item = await listItem.findByPk(req.params.id)
        if (!item){
            return res.status(404).json({ message: 'listItem not found' })
        }
    }catch(err){
        res.status(500).json({ message: 'Error fetching item' })
    }
}

const createItem = async (req, res) => {
    try{
        const item = await listItem.create(req.body)
        res.status(201).json(item)
    }catch(err){
        res.status(500).json({ message: 'Error creating item' })
    }
}

module.exports = {
    getAllItems,
    getItemById,
    createItem,
}