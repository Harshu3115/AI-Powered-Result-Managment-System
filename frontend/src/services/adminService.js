import api from "./api";

const adminService = {
    // ==========================================
    // ADMIN DASHBOARD
    // ==========================================

    getDashboard: async () => {
        const response = await api.get(
            "/admin/dashboard"
        );


        return response.data;
    },
};

export default adminService;