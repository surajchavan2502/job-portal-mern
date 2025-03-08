import { Router } from "express";
import { errorResponse, sucessResponse } from "../../utils/serverResponse.js";
import { comparePassword } from "../../utils/encryptPassword.js";
import { generateToken } from "../../utils/jwtToken.js";
import userModel from "../../models/userModel.js";

const authRouter = Router();

//api's
authRouter.post("/signin", signinController);
authRouter.post("/signup", signupController);

export default authRouter;

//function for the signin controller
async function signinController(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 400, "Email and password required");
    }

    const user = await userModel.findOne({ email });
    let role = user ? user.role : null;

    if (!user) {
      return errorResponse(res, 404, "user not found");
    }

    const passwordvalid = comparePassword(password, user.password);

    if (!passwordvalid) {
      return errorResponse(res, 401, "Invalid password");
    }

    const { accessToken, refreshToken } = generateToken({
      userId: user._id,
      email: user.email,
      role: user.role,
    });

    const redirectPath = `/${role}`;

    return sucessResponse(res, "signin sucessfull", {
      accessToken,
      refreshToken,
      redirectPath,
    });
  } catch (error) {
    console.error("_signinConroller_", error);
    return errorResponse(res, 500, "Internal server error");
  }
}

//controller for the signup
async function signupController(req, res) {
  try {
  } catch (error) {
    console.error("_signupController_", error);
    return sucessResponse(res, 500, "Internal server error");
  }
}
