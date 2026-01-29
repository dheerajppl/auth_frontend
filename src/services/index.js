import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react"
import { notifyError, notifySuccess } from "../utils/toast";
import { setAuthUser, setUserToken } from "../redux/authSlice";
const baseUrl = 'http://localhost:3000/api';

export const authAPi = createApi({
    tagTypes: ["auth"],
    reducerPath: "authApi",
    baseQuery: fetchBaseQuery({
        baseUrl: `${baseUrl}/`
    }),
    endpoints: (builder) => ({
        loginAuth: builder.mutation({
            query: (payload) => ({
                url: '/auth/login',
                method: 'POST',
                body: payload
            }),
            async onQueryStarted(arg, { dispatch, queryFulfilled }) {
                try {
                    const { data } = await queryFulfilled;

                    notifySuccess("Login Success");

                    localStorage.setItem("token", data.data.accessToken);
                    localStorage.setItem("email", data.data.email);

                    dispatch(setUserToken(data.data.accessToken));
                    dispatch(setAuthUser(data.data.email));
                } catch (err) {
                    notifyError(err?.error?.data?.message || "Login failed");
                }
            },
            invalidatesTags: ["auth"],
        }),
        registerAuth: builder.mutation({
            query: (payload) => ({
                url: '/auth/register',
                method: 'POST',
                body: payload
            }),
            async onQueryStarted(arg, { queryFulfilled }) {
                try {
                    await queryFulfilled;
                    notifySuccess("Register Success");
                } catch (err) {
                    notifyError(err?.error?.data?.message || "Register failed");
                }
            },
            invalidatesTags: ["auth"],
        }),
        logoutAuth: builder.mutation({
            query: (payload) => ({
                url: '/auth/logout',
                method: 'POST',
                body: payload
            }),
            invalidatesTags: ["auth"],
        }),
    }),
});
export const {
    useLoginAuthMutation,
    useRegisterAuthMutation,
    useLogoutAuthMutation
} = authAPi;
