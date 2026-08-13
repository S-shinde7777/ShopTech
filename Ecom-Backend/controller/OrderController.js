const Order = require("../model/Order");
const Product = require("../model/Product");

exports.createOrder = async (req, res) => {
    try {
        const {
            userId,
            items,
            paymentMode,
            orderStatus,
            paymentStatus,
            notes,
        } = req.body;



        if (!items || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                success: false,
                message: "At least one product is required",
            });
        }



        if (!paymentMode) {
            return res.status(400).json({
                success: false,
                message: "Payment mode is required",
            });
        }

        if (!["COD", "Online"].includes(paymentMode)) {
            return res.status(400).json({
                success: false,
                message: "Invalid payment mode",
            });
        }



        let totalAmount = 0;

        const orderItems = [];

        for (const item of items) {
            const { productId, quantity } = item;

            // Validate Product ID
            if (!productId) {
                return res.status(400).json({
                    success: false,
                    message: "Product ID is required",
                });
            }

            // Validate Quantity
            if (!quantity || quantity < 1) {
                return res.status(400).json({
                    success: false,
                    message: "Quantity must be at least 1",
                });
            }



            const product = await Product.findById(productId);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product not found: ${productId}`,
                });
            }


            const productTotal =
                Number(product.productPrice) * Number(quantity);


            totalAmount += productTotal;


            orderItems.push({
                productId,
                quantity,
            });
        }


        const order = await Order.create({
            userId,
            items: orderItems,
            totalAmount,
            orderStatus,
            paymentStatus,
            paymentMode,
            notes: notes || "",
        });



        return res.status(201).json({
            success: true,
            message: "Order created successfully",
            order,
        });

    } catch (error) {
        console.error("Create Order Error:", error);

        return res.status(500).json({
            success: false,
            message: "Error creating order",
            error: error.message,
        });
    }
};




exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("userId", "name email")
            .populate("items.productId", "productName productPrice");

        return res.status(200).json({
            success: true,
            message: "Orders retrieved successfully",
            orders,
        });
    } catch (error) {
        console.error("Get All Orders Error:", error);

        return res.status(500).json({
            success: false,
            message: "Error retrieving orders",
            error: error.message,
        });
    }
};

exports.getOrderByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const orders = await Order.find({ userId })
            .populate("items.productId", "productName productPrice");

        if (!orders || orders.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No orders found for this user",
            });
        }

        return res.status(200).json({
            success: true,
            message: "Orders retrieved successfully",
            orders,
        });
    } catch (error) {
        console.error("Get Orders By User ID Error:", error);

        return res.status(500).json({
            success: false,
            message: "Error retrieving orders",
            error: error.message,
        });
    }
};

// const userId = req.user?._id;

// if (!userId) {
//   return res.status(401).json({
//     success: false,
//     message: "User not authorized",
//   });
// }