const mongoose = require('mongoose');


function connectDb() {
    mongoose.connect(process.env.MONGODB_URL)
    .then(()=> {
        console.log("MongoDb connected");

    })
    .catch((err) => {
        console.log("MongoDb connection error:", err)
    })
}
module.exports = connectDb