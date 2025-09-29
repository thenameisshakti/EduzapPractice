
const express = require("express")

const http = require('http')
const path = require('path')
const {Server} = require('socket.io')

const app = express()
const server = http.createServer(app)
const io = new Server(server)


io.on("connection", (socket) => {  // this socket act as client
    console.log("a new user has connected", socket.id)
    socket.on("userMessage", (msg) => {
        console.log(`this is new client message ${msg}`)
        io.emit('serverMessage', msg)
    })
    
} )

app.use(express.static(path.resolve('./public')))



app.get('/',(req,res) => {
    return res.sendFile('index.html')
})

server.listen(8001, () => console.log(`Server Started at PORT:8001`,`http://localhost:8001`))