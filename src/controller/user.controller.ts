import { Request, Response } from "express";
import { createUser, getUser, getUserById, updateUser, deleteUser } from "../model/user.model";


export async function createUserController(req: Request, res: Response) {
    try {
        const { name, email } = req.body
        const result = await createUser(name, email)
        res.status(201).json({ message: "User is created Successfull", result })
    } catch (error) {
        res.status(500).json({ message: "failed to create user", error })
    }

}

export async function getuserController(req: Request, res: Response) {
    try {
        const users = await getUser()
        res.status(200).json({ users })
    } catch (error) {
        res.status(500).json({message:"failed to fecth user",error})
    }
}

export async function getUserByIdController(req:Request,res:Response){
    try {
        const id=Number(req.params.id)
        const user=await getUserById(id)
        res.status(200).json({user})
        
    } catch (error) {
        res.status(500).json({message:"failed to fetch user",error})
    }
}

export async function updateUserController(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);
        const { name, email } = req.body;

        const result = await updateUser(id, name, email);

        res.status(200).json({
            message: "User updated successfully",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating user",
            error
        });
    }
}


export async function deleteUserController(req: Request, res: Response) {
    try {
        const id = Number(req.params.id);

        const result = await deleteUser(id);

        res.status(200).json({
            message: "User deleted successfully",
            result
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting user",
            error
        });
    }
}