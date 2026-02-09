import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import "./db.js";
import authRoutes from "./auth.routes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());

// CORS flexible para development (Live Server en cualquier puerto)
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true); // curl/postman

      if (
        origin.startsWith("http://127.0.0.1:") ||
        origin.startsWith("http://localhost:")
      ) {
        return callback(null, true);
      }

      return callback(new Error("CORS blocked: " + origin));
    },
    credentials: true,
  })
);

app.use("/auth", authRoutes);

app.get("/health", (req, res) => res.json({ ok: true }));
app.get("/", (req, res) => res.send("Backend running. Try /health"));

app.listen(3000, () => console.log("Backend on http://127.0.0.1:3000"));
