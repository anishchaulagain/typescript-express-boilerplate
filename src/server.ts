import express, { Request, Response } from "express";
import userRoutes from "../src/routes/userRoutes"

const app = express();
const PORT = 3001;

// Middleware
app.use(express.json());

// Routes
// app.get("/", (req: Request, res: Response) => {
//   res.send("Hello, TypeScript + Express!");
// });

app.use("/", userRoutes)

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});