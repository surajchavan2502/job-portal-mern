import express from "express";
import path from "path";
import cors from "cors";
import { FRONTEND_PATH, MODE, PORT } from "./serverConfig.js";
import dbConnect from "./db.js";
import createSuperAdmin from "./utils/superAdmin.js";
import publicRouter from "./routes/public/publicRouter.js";

//
const app = express();
const port = PORT;
const dir = path.resolve();
//
app.use(express.json());

//
if (MODE === "prod") {
  app.use(express.static(path.join(dir, FRONTEND_PATH)));
} else {
  app.use(cors());
}

//api's
app.use("/api/public", publicRouter);

try {
  await dbConnect();
  app.listen(port, () => {
    console.log(`app listening at http://localhost:${port}`);
    createSuperAdmin();
  });
} catch (error) {
  console.error(error);
}
