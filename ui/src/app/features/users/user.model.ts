export interface User {
    id: string;
    username: string;
    email: string;
    password?: string; // Optional, only for creation
    role: 'User' | 'Admin' | 'TechnicalAdmin';
    isActive: boolean;
    isSuperAdmin: boolean;
    tenantId?: string;
    createdAt?: Date;
    updatedAt?: Date;
    isTwoFactorEnabled?: boolean;
}
