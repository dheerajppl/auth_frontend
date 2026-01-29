import { combineReducers, configureStore } from "@reduxjs/toolkit";
import authSlice from "./authSlice";
import { authAPi } from "../services/index.js";

const rootReducer = combineReducers({
  auth: authSlice,
  [authAPi.reducerPath]: authAPi.reducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware().concat(authAPi.middleware),
});

export default store;
