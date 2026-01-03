import User from '../models/User.model.js';
import BuyerProfile from '../models/BuyerProfile.model.js';

/**
 * Update Buyer Profile
 * Allows buyers to set their company name and type (Mandi, Corporate, etc.)
 */
export const updateBuyerProfile = async (req, res) => {
    try {
        const { userId, companyName, buyerType, initialDeposit } = req.body;

        const profile = await BuyerProfile.findOne({ userId });
        if (!profile) {
            return res.status(404).json({ message: "Buyer profile not found." });
        }

        profile.companyName = companyName;
        profile.buyerType = buyerType;
        profile.confidenceBalance += initialDeposit || 0;

        await profile.save();

        res.status(200).json({
            message: "Buyer profile updated successfully!",
            profile
        });
    } catch (error) {
        console.error("Buyer Update Error:", error);
        res.status(500).json({ message: "Error updating buyer profile." });
    }
};