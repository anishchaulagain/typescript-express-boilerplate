import { Router } from "express";
import {createUser, deleteUser, getUserById, getUsers, updateUser} from "../controllers/user.controller"

const router = Router()

router.get("/", getUsers)
router.get("/:id", getUserById);
router.post("/create", createUser)
router.put("/update/:id", updateUser)
router.delete("/delete/:id", deleteUser)

export default router