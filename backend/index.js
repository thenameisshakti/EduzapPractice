const dotenv = require("dotenv")
const connectDB = require('./src/DB/indexMongo.js')
const app = require('./app.js')

 dotenv.config( {
    path: './.env'
 })

 connectDB()
 .then (() => {
    app.listen(process.env.PORT || 5000 , () => {
        console.log(` server is listening at the :: ${process.env.PORT}`)
    })
 })
 .catch((error) => {
    console.log(`server is failed to listening the port`,error)
 })
