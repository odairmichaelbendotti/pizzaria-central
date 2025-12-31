import type { Request, Response } from "express";

export const AuthController = {
  async auth(req: Request, res: Response) {
    const { session } = req.cookies;
    console.log(session);

    if (session) {
      console.log("Login autorizado");
      res.status(200).json({ status: true, message: "Usário autenticado (está logado)" });
      return;
    }
    console.log("Usuário não autenticado");
    res.status(200).json({ status: false, message: "Usuário não autenticado (não está logado)" });
    return;
  },
};
