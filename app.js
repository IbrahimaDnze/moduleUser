import dotenv from "dotenv";
dotenv.config();
import express from "express";
import securityConfig from "./common/config/security.config.js";
import dbConfig from "./common/config/db.config.js";
import userRouter from "./user/router/user.router.js";
import profileRouter from "./profile/router/profile.router.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const prefix_route = '/api/v1/mup';

// Config
securityConfig(app);
dbConfig();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Routes
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));
app.use(`${prefix_route}/user`, userRouter);
app.use(`${prefix_route}/profile`, profileRouter);

export default app;
