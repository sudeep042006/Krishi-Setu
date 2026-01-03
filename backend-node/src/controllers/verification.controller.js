import FarmerProfile from '../models/FarmerProfile.model.js';
import { isDemoMode } from '../config/mode.js';

/**
 * Controller to verify Farmer Land Records
 * This implements the 'Identity Trust' phase of the Trust Loop
 */
export const verifyFarmerIdentity = async (req, res) => {
    try {
        const { profileId, aadhaarNumber } = req.body;

        if (!profileId || !aadhaarNumber) {
            return res.status(400).json({ message: "Profile ID and Aadhaar are required for verification." });
        }

        // Find the profile in MongoDB
        const profile = await FarmerProfile.findById(profileId);
        if (!profile) {
            return res.status(404).json({ message: "Farmer profile not found." });
        }

        // Logic check: Are we in Demo Mode?
        if (isDemoMode()) {
            console.log(`[Demo] Simulating DigiLocker check for Aadhaar: ${aadhaarNumber}`);
            
            // Update the profile to 'Verified'
            profile.isVerified = true;
            profile.verificationLink = `https://demo-gov-portal.in/records/${aadhaarNumber}`;
            await profile.save();

            return res.status(200).json({
                message: "Verification Successful (Demo Mode)",
                isVerified: profile.isVerified,
                recordLink: profile.verificationLink
            });
        }

        // Placeholder for real Sandbox/Live API logic
        res.status(501).json({ message: "Real-world API integration is currently in development." });

    } catch (error) {
        console.error("Verification Error:", error);
        res.status(500).json({ message: "Server error during verification." });
    }
};