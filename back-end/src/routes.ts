import { Router } from "express";
import { UserController } from "./controller/User.js";
import { AuthController } from "./controller/Auth.js";

export const routes = Router();

// Usuário
routes.post("/signin", UserController.login);

// Auth
routes.get("/auth", AuthController.auth);
