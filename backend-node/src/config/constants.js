export const ROLES = {
    FARMER: 'farmer',
    BUYER: 'buyer',
    ADMIN: 'admin'
};

export const BUYER_TYPES = {
    INDIVIDUAL: 'B2B',
    MANDI: 'Mandi',
    CORPORATE: 'Corporate',
    EXPORTER: 'Exporter'
};

export const CONTRACT_STATUS = {
    PENDING: 'pending',
    NEGOTIATING: 'negotiating',
    HANDSHAKE: 'handshake', // Trigger for IPFS
    ESCROW_HOLD: 'escrow_hold',
    COMPLETED: 'completed',
    CANCELLED: 'cancelled'
};