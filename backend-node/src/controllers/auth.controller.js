import User from '../models/User.model.js';
import FarmerProfile from '../models/FarmerProfile.model.js';
import BuyerProfile from '../models/BuyerProfile.model.js';
import { ROLES } from '../config/constants.js';

/**
 * Controller to handle User Registration (Farmer or Buyer)
 * This handles the "One-time mandatory form" 
 */
export const registerUser = async (req, res) => {
    try {
        const { name, email, role, details } = req.body;

        // 1. Basic validation - Ensure we have a name and email
        if (!name || !email || !role) {
            return res.status(400).json({ message: "Please provide all required fields." });
        }

        // 2. Check if user already exists in the database
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists with this email." });
        }

        // 3. Create the Base User identity
        const newUser = new User({
            name,
            email,
            role
        });

        let savedProfile;

        // 4. Create the specific Profile based on the Role [cite: 5]
        if (role === ROLES.FARMER) {
            const newFarmer = new FarmerProfile({
                userId: newUser._id,
                landAcreage: details.landAcreage,
                soilHealth: details.soilHealth,
                irrigationType: details.irrigationType,
                cropHistory: details.cropHistory
            });
            savedProfile = await newFarmer.save();
        } else if (role === ROLES.BUYER) {
            const newBuyer = new BuyerProfile({
                userId: newUser._id,
                buyerType: details.buyerType
            });
            savedProfile = await newBuyer.save();
        }

        // 5. Link the Profile back to the User and save the User
        newUser.profileId = savedProfile._id;
        newUser.roleModel = role === ROLES.FARMER ? 'FarmerProfile' : 'BuyerProfile';
        await newUser.save();

        res.status(201).json({
            message: "Registration successful!",
            user: newUser,
            profile: savedProfile
        });

    } catch (error) {
        console.error("Registration Error:", error);
        res.status(500).json({ message: "Server error during registration." });
    }
};