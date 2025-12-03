const {Router} = require("express")
const { addfood, allfood, onefood, updatefood, deletefood } = require("../controller/fastfood.controller")

const foodrouter = Router()


foodrouter.post("/addfood", addfood)
foodrouter.get("/allfood", allfood)
foodrouter.get("/onefood/:id", onefood)
foodrouter.post("/updatefood/:id", updatefood)
foodrouter.post("/deletefood/:id", deletefood)

module.exports = foodrouter