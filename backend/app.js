require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const cors = require("cors");
const corsOptions = {
	origin: ["http://localhost:5173"],
}
const sequelize = require('./sequelizeConfig')

app.use(cors(corsOptions));

sequelize.sync().then(() => {
    console.log('Database synced up gang')
})

app.get('/', (req, res) => {
    res.send('lets get it')
})


app.listen(port, () => {
    console.log(`Server open, listening on port ${port}`)
})
