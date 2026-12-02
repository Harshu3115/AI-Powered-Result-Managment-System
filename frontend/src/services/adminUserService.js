import api from "./api";

const adminUserService = {

    // =====================================================
    // GET ALL USERS
    // =====================================================
    getAllUsers: async () => {
        return await api.get("/admin/users");
    },


    // =====================================================
    // GET USER BY ID
    // =====================================================
    getUserById: async (id) => {
        return await api.get(
            `/admin/users/${id}`
        );
    },


    // =====================================================
    // ADD USER
    // =====================================================
    addUser: async (userData) => {
        return await api.post(
            "/admin/users",
            userData
        );
    },


    // =====================================================
    // UPDATE USER
    // =====================================================
    updateUser: async (id, userData) => {
        return await api.put(
            `/admin/users/${id}`,
            userData
        );
    },


    // =====================================================
    // DELETE USER
    // =====================================================
    deleteUser: async (id) => {
        return await api.delete(
            `/admin/users/${id}`
        );
    },


    // =====================================================
    // ENABLE / DISABLE
    // =====================================================
    toggleUserStatus: async (id) => {
        return await api.patch(
            `/admin/users/${id}/toggle-status`
        );
    },

};

export default adminUserService;