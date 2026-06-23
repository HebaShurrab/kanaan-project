const Notification = require("../../models/notification.model");
const Order = require("../../models/order.model.js");
const asyncHandler = require("../../utils/asyncHandler");

const getAllOrdersAdmin = asyncHandler(async (req, res) => {
  let { page = 1, limit = 20, status, search } = req.query;

  page = Number(page);
  limit = Number(limit);

  const filter = {};

  if (status) {
    filter.status = status;
  }

  if (search) {
    filter.orderId = { $regex: search, $options: "i" };
  }

  const total = await Order.countDocuments(filter);

  const orders = await Order.find(filter)
    .populate("userId", "name email")
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    success: true,
    data: {
      orders,
      pagination: {
        total,
        page,
        totalPages: Math.ceil(total / limit),
      },
    },
  });
});

const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, note } = req.body;
  const allowedStatus = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
  ];

  if (!allowedStatus.includes(status)) {
    return res.status(400).json({
      success: false,
      message: "Invalid status",
    });
  }

  const order = await Order.findById(req.params.orderId);

  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  if (order.status != status) {
    order.status = status;
    await order.save();

    await Notification.create({
      userId: order.userId,
      type: "order_status",
      title: "Order Updated",
      message: `Your order is now ${status}${note ? " - " + note : ""}`,
      isRead: false,
      relatedId: order._id,
    });

    return res.json({
      success: true,
      message: `Order status updated to ${status}`,
      notificationSent: true,
    });
  } else {
    return res.status(400).json({
      success: false,
      message: `Order status not updated`,
      notificationSent: false,
    });
  }
});

const updatePaymentStatus = asyncHandler(async (req, res) => {
  const { paymentStatus } = req.body;
  const allowedStatuses = ["pending", "paid", "failed"];

  if (!allowedStatuses.includes(paymentStatus)) {
    return res.status(400).json({
      success: false,
      message: "Invalid payment status",
    });
  }

  const order = await Order.findById(req.params.orderId);
  if (!order) {
    return res.status(404).json({
      success: false,
      message: "Order not found",
    });
  }

  if (order.paymentMethod !== "cod") {
    return res.status(400).json({
      success: false,
      message: "Only COD orders can be updated manually",
    });
  }

  if (order.paymentStatus === "paid") {
    return res.status(400).json({
      success: false,
      message: "Order is already paid",
    });
  }

  order.paymentStatus = paymentStatus;
  await order.save();

  await Notification.create({
    userId: order.userId,
    type: "order_status",
    title: "Order Updated",
    message: `Your order is now ${paymentStatus}`,
    isRead: false,
    relatedId: order._id,
  });

  res.json({
    success: true,
    message: `Payment status updated to ${paymentStatus}`,
  });
});

module.exports = {
  getAllOrdersAdmin,
  updateOrderStatus,
  updatePaymentStatus,
};
