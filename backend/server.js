import express from 'express'
import {createServer} from 'http'
import { Server } from "socket.io"
import { YSocketIO } from "y-socket.io/dist/server"

const app = express()
//  to run frontend and backend on the same port, we can serve the frontend files from the backend server
app.use(express.static('public')) // Serve static files from the 'public' directory
const httpServer = createServer(app)


const io = new Server(httpServer, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
})

const ySocketIO = new YSocketIO(io)
ySocketIO.initialize()



// health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    message: 'Server is healthy',
    status: 'ok' })
})

httpServer.listen(3000, () => {
  console.log('listening on *:3000');
})