import api from "./api";

// LOGIN
const login = async (data) => {
    const response = await api.post(
        "/auth/login",
        data
    );

    return response.data;
};

// REGISTER
const register = async (data) => {
    const response = await api.post(
        "/auth/register",
        data
    );

    return response.data;
};

// FORGOT PASSWORD
const forgotPassword = async (data) => {
    const response = await api.post(
        "/auth/forgot-password",
        data
    );

    return response.data;
};

// RESET PASSWORD
const resetPassword = async (data) => {
    const response = await api.post(
        "/auth/reset-password",
        data
    );

    return response.data;
};

const authService = {
    login,
    register,
    forgotPassword,
    resetPassword,
};

export default authService;