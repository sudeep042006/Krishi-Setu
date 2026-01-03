import http from 'http';
import app from './app.js';
import connectDB from './config/db.js';
import { Server } from 'socket.io';

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

const httpServer = http.createServer(app);

// Initialize Socket.io for Real-Time Negotiation
const io = new Server(httpServer, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// We will attach the io instance to the app for use in controllers later
app.set('socketio', io);

httpServer.listen(PORT, () => {
    console.log(`[Krishi Setu] Gateway Layer running on port ${PORT}`);
    console.log(`[Mode] Currently running in ${process.env.SYSTEM_MODE || 'development'} mode`);
});