const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(
  cors({
    credentials: true,
    origin: ["http://localhost:5173","http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  }),

);



app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));


  app.use("/api/admin", require("./routes/authAdmin"));
  app.use("/api/user", require("./routes/UserRoutes"));
  app.use("/api/banner", require("./routes/BannerRotus"));
  app.use("/api/categories", require("./routes/Categories"));
  app.use("/api/products", require("./routes/Product"));
  app.use("/api/orders", require("./routes/OrderRoutes"));





const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
