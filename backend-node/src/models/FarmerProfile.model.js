import mongoose from 'mongoose';

const farmerProfileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    landAcreage: { type: Number, required: true },
    soilHealth: { type: String }, // e.g., "Sandy", "Clay", "Loamy"
    irrigationType: { type: String }, // e.g., "Drip", "Rain-fed"
    cropHistory: [String],
    // This status changes to 'true' once DigiLocker verification passes
    isVerified: { type: Boolean, default: false },
    verificationLink: { type: String } // Link to the land record in DigiLocker
});

const FarmerProfile = mongoose.model('FarmerProfile', farmerProfileSchema);
export default FarmerProfile;