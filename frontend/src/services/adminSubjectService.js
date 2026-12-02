import api from "./api";

const adminSubjectService = {

    // =====================================================
    // GET ALL SUBJECTS
    // =====================================================
    getAllSubjects: async () => {
        const response = await api.get(
            "/admin/subjects"
        );

        console.log(
            "SUBJECT API:",
            response.data
        );

        return response.data;
    },

    // =====================================================
    // GET SUBJECT BY ID
    // =====================================================
    getSubjectById: async (id) => {
        const response = await api.get(
            `/admin/subjects/${id}`
        );

        return response.data;
    },

    // =====================================================
    // ADD SUBJECT
    // =====================================================
    addSubject: async (subjectData) => {
        const response = await api.post(
            "/admin/subjects",
            subjectData
        );

        return response.data;
    },

    // =====================================================
    // UPDATE SUBJECT
    // =====================================================
    updateSubject: async (id, subjectData) => {
        const response = await api.put(
            `/admin/subjects/${id}`,
            subjectData
        );

        return response.data;
    },

    // =====================================================
    // DELETE SUBJECT
    // =====================================================
    deleteSubject: async (id) => {
        const response = await api.delete(
            `/admin/subjects/${id}`
        );

        return response.data;
    },

};

export default adminSubjectService;