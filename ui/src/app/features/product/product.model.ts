export interface Product {
    id: string;
    name: string;
    price: number;
    description?: string;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}