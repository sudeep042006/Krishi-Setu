import mongoose from 'mongoose';
import { ROLES } from '../config/constants.js'; // We created these earlier!

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    // Role-Based Access Control (RBAC) 
    // This tells the system if the user is a Farmer, Buyer, or Admin
    role: { 
        type: String, 
        enum: Object.values(ROLES), 
        required: true 
    },
    // This connects this User to their specific profile (Farmer or Buyer)
    profileId: { type: mongoose.Schema.Types.ObjectId, refPath: 'roleModel' },
    roleModel: { type: String, enum: ['FarmerProfile', 'BuyerProfile'] },
    
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
export default User;