import express from "express";
import { logRequest } from "./middlewares/logger.js";

const app = express();

app.use(logRequest);

app.get("/", (req, res) => {
  res.json({ message: "Hola mundo" });
});

app.listen(3000, () => console.log("estoy vivo"));
