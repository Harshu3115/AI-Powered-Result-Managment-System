import api from "./api";

// =====================================================
// GET ADMIN NOTIFICATIONS
// =====================================================
export const getAdminNotifications = async () => {
    const response = await api.get(
        "/admin/notifications"
    );

    return response.data;
};

// =====================================================
// MARK ONE AS READ
// =====================================================
export const markAdminNotificationAsRead = async (id) => {
    const response = await api.put(
        `/admin/notifications/${id}/read`,
        {}
    );

    return response.data;
};

// =====================================================
// MARK ALL AS READ
// =====================================================
export const markAllAdminNotificationsAsRead = async () => {
    const response = await api.put(
        "/admin/notifications/read-all",
        {}
    );

    return response.data;
};

// =====================================================
// DELETE NOTIFICATION
// =====================================================
export const deleteAdminNotification = async (id) => {
    const response = await api.delete(
        `/admin/notifications/${id}`
    );

    return response.data;
};