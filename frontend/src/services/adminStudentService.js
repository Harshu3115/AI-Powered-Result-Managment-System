import api from "./api";

const adminStudentService = {

    // ==========================================
    // GET ALL STUDENTS
    // ==========================================
    getAllStudents: async () => {
        const response = await api.get(
            "/admin/students"
        );

        console.log("STUDENT API:", response.data);

        return response.data;
    },


    // ==========================================
    // GET STUDENT BY ID
    // ==========================================
    getStudentById: async (id) => {
        const response = await api.get(
            `/admin/students/${id}`
        );

        return response.data;
    },


    // ==========================================
    // ADD STUDENT
    // ==========================================
    addStudent: async (student) => {
        const response = await api.post(
            "/admin/students",
            student
        );

        return response.data;
    },


    // ==========================================
    // UPDATE STUDENT
    // ==========================================
    updateStudent: async (id, student) => {
        const response = await api.put(
            `/admin/students/${id}`,
            student
        );

        return response.data;
    },


    // ==========================================
    // DELETE STUDENT
    // ==========================================
    deleteStudent: async (id) => {
        const response = await api.delete(
            `/admin/students/${id}`
        );

        return response.data;
    }

};

export default adminStudentService;