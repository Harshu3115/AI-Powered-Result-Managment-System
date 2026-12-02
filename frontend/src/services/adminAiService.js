import api from "./api";

// =====================================================
// ADMIN AI CHAT
// =====================================================
export const adminAiChat = async (question) => {

    try {
        const response = await api.post(
            "/student/ai/admin/chat",
            {
                question: question,
            }
        );

        console.log(
            "ADMIN AI RESPONSE:",
            response.data
        );

        return response.data;

    } catch (error) {

        console.error(
            "ADMIN AI CHAT ERROR:",
            error
        );

        throw error;
    }
};