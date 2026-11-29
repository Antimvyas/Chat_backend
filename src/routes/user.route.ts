import express from "express"
import { createUserController,getUserByIdController,getuserController,deleteUserController,updateUserController } from "../controller/user.controller"
import {getUserChatsController} from "../controller/chat.controller"
const router=express.Router()

router.post("/",createUserController)
router.get("/",getuserController)
router.get("/:id",getUserByIdController);
router.put("/:id",updateUserController)
router.delete("/:id",deleteUserController)
router.get("/:userId/chats", getUserChatsController);

export default router