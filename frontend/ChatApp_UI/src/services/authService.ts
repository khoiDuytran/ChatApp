import api from '@/lib/axios';

export const authService = {
    signUp: async (
        username: string,
        email: string,
        password: string,
        firstname: string,
        lastname: string
    ) => {
        const res = await api.post("/auth/signup",
            {firstname, lastname, username, email, password},
            { withCredentials: true }
        );

        return res.data;
    },

    signIn: async (
        username: string,
        password: string
    ) => {
        const res = await api.post("/auth/signin",
            {username, password},
            { withCredentials: true }
        );

        return res.data;
    },

    signOut: async () => {
        return await api.post("/auth/logout", {}, { withCredentials: true });
    },

    fetchMe: async () => {
        const res =  await api.get("/user/me", { withCredentials: true });

        return res.data.user;
    },

    refresh: async () => {
        const res = await api.post("/auth/refresh", { withCredentials: true });
        return res.data.accessToken;
    }
}