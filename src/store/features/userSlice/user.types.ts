export interface IUserState {
    users: IUser[];
}

export interface IUser {
    id: string;
    name: string;
    email: string;
    picture: string;
}