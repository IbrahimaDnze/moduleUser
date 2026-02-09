import express from "express";
import ProfileController from "../controller/profile.controller.js";
import uploadAvatar from "../../common/utils/upload.middleware.js";

const profileRouter = express.Router();

profileRouter.get("/:userId", ProfileController.getProfile);
profileRouter.put("/:userId", uploadAvatar.single("avatar"), ProfileController.updateProfile);

export default profileRouter;
