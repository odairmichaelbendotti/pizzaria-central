import express, { type Request, type Response } from "express";
import { routes } from "./routes.js";
import { connect } from "../prisma/db.js";
import cors from "cors";
import cookieParser from "cookie-parser";

const { PORT } = process.env;

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(cookieParser());
app.use(express.json());
app.use(routes);
connect();

app.listen(PORT, () => console.log("Servidor rodando em http://localhost:" + PORT));
