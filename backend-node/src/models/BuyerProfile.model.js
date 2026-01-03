import mongoose from 'mongoose';
import { BUYER_TYPES } from '../config/constants.js';

const buyerProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    buyerType: { 
        type: String, 
        enum: Object.values(BUYER_TYPES), 
        required: true 
    },
    // Confidence Balance acts as a security deposit for high-value contracts
    confidenceBalance: { type: Number, default: 0 },
    companyName: { type: String },
    isVerified: { type: Boolean, default: false }
});

const BuyerProfile = mongoose.model('BuyerProfile', buyerProfileSchema);
export default BuyerProfile;