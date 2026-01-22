import { PayloadAction, createSlice } from "@reduxjs/toolkit";
import { userExtraReducer } from "./user.extraReducer";
import { IUser, IUserState } from "./user.types";

const initialState: IUserState = {
    users: [],
}

const userSlice = createSlice({
    name: "usersSlice",
    initialState,
    reducers: {
        setUsers: (state, action: PayloadAction<IUser[]>) => {
            state.users = action.payload;
        },
        addUser: (state, action: PayloadAction<IUser>) => {
            state.users.push(action.payload);
        },
        updateUser: (state, action: PayloadAction<IUser>) => {
            const index = state.users.findIndex(user => user.id === action.payload.id);
            if (index !== -1) {
                state.users[index] = action.payload;
            }
        },
        removeUser: (state, action: PayloadAction<string>) => {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        userExtraReducer(builder);
    },
})

export const { setUsers, addUser, updateUser, removeUser } = userSlice.actions;
export default userSlice.reducer;