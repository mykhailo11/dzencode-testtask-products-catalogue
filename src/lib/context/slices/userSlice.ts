import { createSlice, PayloadAction } from "@reduxjs/toolkit"

type UserContext = {
    username?: string;
    id: number;
    fullName?: string;
    profilePictureUrl?: string | null;
}

const initialState: UserContext = {
    id: 0
}

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state: UserContext, action: PayloadAction<UserContext>) => {
            state.id = action.payload.id;
            state.fullName = action.payload.fullName;
            state.profilePictureUrl = action.payload.profilePictureUrl;
            state.username = action.payload.username;
        }
    }
})

export default userSlice.reducer;
export const { setUser } = userSlice.actions;