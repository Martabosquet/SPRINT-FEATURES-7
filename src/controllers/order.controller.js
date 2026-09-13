import * as orderService from "../services/order.service.js"

// Obtener el historial de pedidos del usuario
export const getUserOrders = async (req, res, next) => {
    try {
        const userId = String(req.user.id);

        const orders = await orderService.getUserOrders(userId);

        res.json({
            ok: true,
            data: orders,
        });
    } catch (error) {
        next(error);
    }
};

export const getOrderByPaymentIntent = async (req, res, next) => {
    try {
        const userId = String(req.user.id);
        const { paymentIntentId } = req.params;

        const order = await orderService.getOrderByPaymentIntentId(userId, paymentIntentId);

        if (!order) {
            const error = new Error("Pedido no encontrado todavía");
            error.statusCode = 404;
            throw error;
        }

        res.json({ ok: true, data: order });
    } catch (error) {
        next(error);
    }
};

export const getAllOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getAllOrders();
        res.json({ ok: true, data: orders });
    } catch (error) {
        next(error);
    }
};

export const updateOrderStatus = async (req, res, next) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        if (!status) {
            const error = new Error("El campo 'status' es obligatorio");
            error.statusCode = 400;
            throw error;
        }

        const updatedOrder = await orderService.updateOrderStatus(orderId, status);
        res.json({ ok: true, data: updatedOrder });
    } catch (error) {
        next(error);
    }
};