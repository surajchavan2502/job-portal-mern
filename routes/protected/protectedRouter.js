import { Router } from "express";
import { errorResponse } from "../../utils/serverResponse.js";

const protectedRouter = Router();

//routes
protectedRouter.use("/redirect", redirectController);

export default protectedRouter;

//function for the middleware
async function redirectController(req, res) {
  try {
    const role = res.locals.role;
    const path = `role${role}`;
    res.redirect(path);
  } catch (error) {
    return errorResponse(res, "not redirect");
  }
}
