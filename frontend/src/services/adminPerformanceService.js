import api from "./api";

const adminPerformanceService = {

    getPerformance: async () => {
        const response = await api.get(
            "/admin/performance"
        );


        return response.data;
    }

};

export default adminPerformanceService;