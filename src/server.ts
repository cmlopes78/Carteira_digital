import express from "express";
import accountRoutes from "./presentation/routes/accountRoutes";

const app = express();

app.use(express.json());

app.use(accountRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});