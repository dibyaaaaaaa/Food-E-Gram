const foodModel = require('../models/food.model')
const stroageService = require('../services/storgae.service')
const { v4: uuid} = require("uuid")

async function createFood(req,res) {

    // console.log(req.foodPartner)
    // console.log(req.body)
    // console.log(req.file)

    const fileUploadResult = await stroageService.uploadFile(req.file.buffer,uuid())
    

    const foodItem = await foodModel.create({
        name : req.body.name,
        description : req.body.description,
        video: fileUploadResult.url,
        foodPartner:req.foodPartner._id
    })

    res.status(201).json ({
        message : "food created succesfully",
        food: foodItem
    })


   




    res.send("food item created")

}

async function getfoodItems(req,res) {
    const foodItems = await foodModel.find({})
    res.status(200).json({
        message: "food item fetched successfully",
        foodItems
    })
    
}
module.exports = {
    createFood,
    getfoodItems
}