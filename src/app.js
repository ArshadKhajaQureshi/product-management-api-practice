import express from "express";
import productRoutes from "./routes/productRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { createMcpRouter } from "./mcp.js";

const app = express();

app.use(express.json());

// API Routes
app.use("/products", productRoutes);

// MCP endpoint
app.use("/mcp", createMcpRouter());

// 404 Handler
app.use((_req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    error: "Resource not found",
  });
});

// Global Error Handler
app.use(errorHandler);

export default app;
