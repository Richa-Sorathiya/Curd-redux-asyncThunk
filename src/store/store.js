import { configureStore } from "@reduxjs/toolkit";

import userReducer from "../feachers/user/userSlice";


export const store = configureStore({
    reducer: {
        users: userReducer
    }
});