export enum Role {
    ADMIN = "ADMIN",
    USER = "USER"
}

export enum Rank {
    BRONZE = "BRONZE",
    SILVER = "SILVER",
    GOLD = "GOLD",
    DIAMOND = "DIAMOND",
    ELITE = "ELITE",
    MASTER = "MASTER",
    WARLORD = "WARLORD"
}


export interface User {
    id: number;
    username: string;
    email: string;
    role: Role;
    createdAt: string;
    updatedAt: string;
    googleId: string;
}
