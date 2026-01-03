// Toggle between 'demo', 'sandbox', or 'live'
// This affects whether we use real DigiLocker/Razorpay or simulated services.
export const SYSTEM_MODE = process.env.SYSTEM_MODE || 'demo';

export const isDemoMode = () => SYSTEM_MODE === 'demo';
export const isSandboxMode = () => SYSTEM_MODE === 'sandbox';