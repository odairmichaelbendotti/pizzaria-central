import type { Request, Response } from "express";
import { prisma } from "../../prisma/db.js";
import type { User } from "../generated/prisma/index.js";
import jwt from "jsonwebtoken";

export const UserController = {
  async login(req: Request, res: Response) {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(300).json({ status: false, message: "Usuário e senha são obrigatórios" });
    }

    const user: User | null = await prisma.user.findFirst({ where: { email } });

    if (!user) {
      res.status(300).json({ status: false, message: "Usuário não encontrado" });
      return;
    }

    const authCookie = jwt.sign(user, "1234");
    console.log(authCookie);
    res.cookie("session", authCookie);

    res.json({ status: true, message: "Usuário e senha recebidos com sucesso", body: user });
  },
};
