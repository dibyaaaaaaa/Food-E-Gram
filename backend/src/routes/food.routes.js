const express = require("express");
const multer = require('multer');
const foodController = require('../controllers/food.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const router = express.Router();

const upload = multer({
    storage: multer.memoryStorage(),
})




router.post('/', authMiddleware.authFoodPartnerMiddleware,upload.single("video"), foodController.createFood)


/* get/api/food/ */
router.get('/',
    authMiddleware.authFoodPartnerMiddleware,
    foodController.getfoodItems
)


module.exports = router