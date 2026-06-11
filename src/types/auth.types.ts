export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    role: string;
    branchId?: string;
    }
    
    export interface AuthState {
    token: string | null;
    user: User | null;
    }
    