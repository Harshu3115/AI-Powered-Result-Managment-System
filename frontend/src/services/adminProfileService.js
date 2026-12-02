import api from "./api";

// =====================================================
// GET ADMIN PROFILE
// =====================================================
export const getAdminProfile = async () => {
    const response = await api.get(
        "/admin/profile"
    );

    return response.data;
};

// =====================================================
// UPDATE ADMIN PROFILE
// =====================================================
export const updateAdminProfile = async (profileData) => {
    const response = await api.put(
        "/admin/profile",
        profileData
    );

    return response.data;
};