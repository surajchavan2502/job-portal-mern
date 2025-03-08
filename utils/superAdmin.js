import userModel from "../models/userModel.js";
import { hashPassword } from "./encryptPassword.js";

async function createSuperAdmin() {
  const SuperAdmin = await userModel.findOne({
    email: "superadmin@gmail.com",
  });
  if (SuperAdmin) {
    return;
  }

  userModel.create({
    fname: "super",
    lname: "admin",
    email: "admin@gmail.com",
    password: hashPassword("admin"),
    role: "admin",
  });
}

export default createSuperAdmin;
