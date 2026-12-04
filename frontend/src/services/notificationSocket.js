import { Client } from "@stomp/stompjs";

let stompClient = null;

// =====================================================
// CONNECT NOTIFICATION WEBSOCKET
// =====================================================
export const connectNotificationSocket = (onNotification) => {

    const token = sessionStorage.getItem("token");

    if (!token) {
        console.warn(
            "JWT token not found. WebSocket connection skipped."
        );
        return;
    }

    stompClient = new Client({

        // WebSocket endpoint
        brokerURL:
            import.meta.env.VITE_WS_URL ||
            (import.meta.env.PROD
                ? "wss://srms-backend-oregon.onrender.com/ws"
                : "ws://localhost:8080/ws"),

        // JWT authentication
        connectHeaders: {
            Authorization: `Bearer ${token}`,
        },

        // Reconnect after 5 seconds
        reconnectDelay: 5000,

        // =================================================
        // CONNECTED
        // =================================================
        onConnect: () => {


            stompClient.subscribe(
                "/user/queue/notifications",
                (message) => {

                    try {

                        const notification =
                            JSON.parse(message.body);


                        if (onNotification) {
                            onNotification(notification);
                        }

                    } catch (error) {

                        console.error(
                            "Failed to parse notification:",
                            error
                        );

                    }
                }
            );

        },

        // =================================================
        // STOMP ERROR
        // =================================================
        onStompError: (frame) => {

            console.error(
                "STOMP error:",
                frame.headers?.message
            );

            console.error(
                "STOMP details:",
                frame.body
            );
        },

        // =================================================
        // WEBSOCKET ERROR
        // =================================================
        onWebSocketError: (error) => {

            console.error(
                "WebSocket error:",
                error
            );
        },

        // =================================================
        // WEBSOCKET CLOSE
        // =================================================
        onWebSocketClose: () => {

        },

    });

    stompClient.activate();
};

// =====================================================
// DISCONNECT NOTIFICATION WEBSOCKET
// =====================================================
export const disconnectNotificationSocket = () => {

    if (stompClient) {

        stompClient.deactivate();

        stompClient = null;

    }
};