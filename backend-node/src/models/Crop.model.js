import mongoose from 'mongoose';

const cropSchema = new mongoose.Schema({
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required:true   
    },
    cropName: {type: String, required: true},
    expectedHarvestDate: {type: Date, required: true},
    quantity: {
        value: {type: Number, required: true},
        unit: {type: String, default: 'Quintals'}
    },
    basePrice:{type: Number, required: true},
    status:{
        type: String,
        enum: ['available', 'negotiating', 'contracted'],
        default: 'available'
    },

    healthReport: {
        lastScanDate: Date,
        healthStatus: String,
    },
    createdAt: {
        type: Date,
        default: Date.now
    }

});
const Crop = mongoose.model('Crop', cropSchema);
export default Crop;