const express = require("express")
const cors = require("cors")
const foodrouter = require("./routes/fasatfood.routes")
require("dotenv").config()

const app = express()
app.use(cors())
app.use(express.urlencoded({extended: true}))
app.set("view engine", "ejs")
app.use(express.static("public"))
app.use(express.json())

app.use(foodrouter)
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log("server is running: http://localhost:"+PORT);
    
})