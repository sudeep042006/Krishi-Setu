import Crop from '../models/Crop.model.js';
import FarmerProfile from '../models/FarmerProfile.model.js';

export const listCrop = async(req,res)=>{
    try{
        const { farmerId, cropName, harvestDate, quantity, basePrice} = req.body;

        const profile = await FarmerProfile.findOne({
            userId: farmerId
        });

        if(!profile || !profile.isVerified){
            return res.status(403).json({
                message: "Access Denied. Only Digilocker-verfified farmers can list crops"
            });
        }

        const newCrop = new Crop({
            farmerId,
            cropName,
            expectedharvestDate: harvestDate,
            quantity: {value: quantity},
            basePrice
        });

        await newCrop.save();

        res.status(201).json({
            message: "Crop Listed Successsfully on krishi Setu marketPlace",
            crop: newCrop
        });
    } catch(err){
        console.error("Crop Listing Error:", err);
        res.status(500).json({
            message:"Error in listing the crop."
        });
    }
};