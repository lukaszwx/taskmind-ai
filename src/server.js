import dotenv from 'dotenv';

dotenv.config();
import express from 'express';
import cors from 'cors';
import taskRoutes from "./routes/taskRoutes.js";
import { connectDB } from './database/conection.js';

connectDB();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/tasks", taskRoutes);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta: ${PORT}`);
});