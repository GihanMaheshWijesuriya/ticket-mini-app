import dotenv from "dotenv";
dotenv.config();

import { createApp } from "./app";

const port = process.env.PORT ? Number(process.env.PORT) : 8080;

const app = createApp();

app.listen(port, () => {
  console.log(`✅ Server running on http://localhost:${port}`);
});