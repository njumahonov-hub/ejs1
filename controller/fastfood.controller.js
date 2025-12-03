const { read_file, write_file } = require("../manager/manager")
const {v4} = require("uuid")

const addfood = async (req, res) => {
    try {
       const {name, price, decription, ingredients} = req.body
       const filedata = read_file("fast_food.json")

       filedata.push({
        id:v4(),
        name,
        price,
        decription,
        ingredients
       })

       write_file("fast_food.json", filedata)
       res.status(302).redirect("http://localhost:4001/allfood")
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}
const allfood = async (req, res) => {
    try {
  const filedata = read_file("fast_food.json")
    res.status(200).render("index", {filedata})
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}
const onefood = async (req, res) => {
    try {
        const {id} = req.params
        const filedata = read_file("fast_food.json")
        const foundedfood = filedata.find((item) => item.id === id)
      
        if(!foundedfood){
            return res.status(302).redirect("http://localhost:4001/allfood")
              
            
        }

        res.status(200).render("details", {foundedfood})

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}
const updatefood = async (req, res) => {
    try {
       const {id} = req.params
       const {name, price, decription, ingredients} = req.body


       const filedata = read_file("fast_food.json")
       const foundedfood = filedata.find((item) => item.id === id)

       if(!foundedfood){
        return res.status(302).redirect("http://localhost:4001/allfood")
       }

       filedata.forEach(item => {
         if(item.id === id){
            item.name = name ? name : item.name
             item.price = price ? price : item.price
              item.decription = decription ? decription : item.decription
               item.ingredients = ingredients ? ingredients : item.ingredients
         }

         write_file("fast_food.json", filedata)
         res.status(302).redirect("http://localhost:4001/allfood")
       });
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}
const deletefood = async (req, res) => {
    try {
       const {id} = req.params
       const filedata = read_file("fast_food.json")
       const foundedfood = filedata.find((item) => item.id === id)
       if(!foundedfood){
        return res.status(302).redirect("http://localhost:4001/allfood")
       }

       filedata.forEach((item, index) => {
        if(item.id === id){
            filedata.splice(index, 1)
        }
       })

       write_file("fast_food.json", filedata)
       res.status(302).redirect("http://localhost:4001/allfood")
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}

module.exports = {
    addfood,
    allfood,
    onefood,
    updatefood,
    deletefood
}