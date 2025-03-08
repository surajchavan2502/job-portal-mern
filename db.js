import { connect } from "mongoose";
import { DB_URL } from "./serverConfig.js";

async function dbConnect(req, res) {
  try {
    await connect(DB_URL),
      {
        timeoutMS: 10000,
      };
  } catch (error) {
    console.error("db error", error);
  }
}

export default dbConnect;
