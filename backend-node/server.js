import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';

// Initialization
dotenv.config();
connectDB();

const app = express();
const httpServer = createServer(app);

// Gateway Layer handles Auth (Supabase) and Sockets (Negotiation) [cite: 18, 66]
const io = new Server(httpServer, {
    cors: {
        origin: "*", 
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Basic Route
app.get('/', (req, res) => {
    res.json({ message: "Krishi Setu Gateway API is Active" });
});

// Socket.io Negotiation Room Logic [cite: 34, 84]
io.on('connection', (socket) => {
    console.log(`User connected: ${socket.id}`);

    socket.on('join_negotiation', (contractId) => {
        socket.join(contractId);
        console.log(`User joined room: ${contractId}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => {
    console.log(`[Server] Gateway Layer running on port ${PORT}`);
});