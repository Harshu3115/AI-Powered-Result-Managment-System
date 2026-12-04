import api from "./api";

const adminRecheckingService = {

    // =====================================================
    // GET ALL RECHECKING REQUESTS
    // =====================================================
    getAllRequests: async () => {
        const response = await api.get(
            "/admin/rechecking"
        );


        return response.data;
    },

    // =====================================================
    // GET RECHECKING REQUEST BY ID
    // =====================================================
    getRequestById: async (id) => {
        const response = await api.get(
            `/admin/rechecking/${id}`
        );

        return response.data;
    },

};

export default adminRecheckingService;