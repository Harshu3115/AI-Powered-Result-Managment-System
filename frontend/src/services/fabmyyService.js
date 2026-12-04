import api from "./api";

const fabmyyService = {
    chat: async (question) => {
        const response = await api.post(
            "/fabmyy/chat",
            {
                question: question
            }
        );


        return response.data;
    }
};

export default fabmyyService;