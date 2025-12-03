require('dotenv').config()
const express = require('express')
const cors = require("cors")
const { login, register } = require('./auth/authController')
const sequelize = require('./config/sequelizeConfig')
const userRouter = require('./routes/User.routes')
const listItemRouter = require('./routes/listItem.routes')

const app = express()
const port = process.env.PORT || 3000

const corsOptions = {
	origin: ["http://localhost:5173"],
}
app.use(cors(corsOptions))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/users', userRouter)
app.use('/api/listItems', listItemRouter)

sequelize.sync().then(() => {
    console.log('Database synced up gang')
})

app.post('/login', login)
app.post('/register', register)

app.get('/', (req, res) => {
    res.send('lets get it')
})


app.listen(port, () => {
    console.log(`Server open, listening on port ${port}`)
})
