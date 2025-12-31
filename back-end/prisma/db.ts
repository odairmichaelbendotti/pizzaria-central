import { PrismaClient } from "../src/generated/prisma/index.js";

export const prisma = new PrismaClient();

export const connect = async () => {
  try {
    await prisma.$connect();
    console.log("Conectado ao banco de dados");
  } catch (error) {
    console.error("Erro ao conectar-se ao banco de dados");
    return;
  }
};
