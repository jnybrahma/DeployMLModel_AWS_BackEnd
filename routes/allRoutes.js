import express from "express";


const router = express.Router();

// middleware
import { requireSignin } from "../middlewares/index.js";

// controllers
import {
  register,
  login,
  logout,
  currentUser,
} from "../controllers/auth.js";
import {
  predictImage,
} from "../controllers/predict.js";

router.post("/register", register);
router.post("/login", login);
router.get("/logout", logout);
router.get("/current-user", requireSignin, currentUser);
router.post("/predict", requireSignin,predictImage)


//module.exports = router;
export default router;
