import express, { Application } from "express";
import dotenv from "dotenv";
import cors from "cors";
import {connectDb} from "../src/config/db.config";
import todoRoutes from "../src/routes/todo.route"

dotenv.config();
connectDb();

const app: Application = express();

// Middlewares
app.use(cors());
app.use(express.json());

app.use('/api/todos', todoRoutes);


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));