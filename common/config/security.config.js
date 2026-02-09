import helmet from "helmet";
import cors from "cors";
import morgan from "morgan"
import express from "express";

const securityConfig = (app) => {
  try {
    app.use(helmet());
    app.use(cors());
    app.use(morgan("dev"));
    app.use(express.json());
    app.use(express.urlencoded({ extended: true }));
  } catch (error) {
      console.error("Error setting up security middleware:", error);
  }
};

export default securityConfig;
