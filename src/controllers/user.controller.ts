import { Request, Response } from "express";
import users from "../data/mockUsers";
import { User } from "../models/User";

// GET all users
export const getUsers = (req: Request, res: Response) => {
    res.json(users);
};

// export const getUserById = (req: Request, res: Response)=>{

//     const user = users.find(u => u.id === Number(req.params.id))
//     if(!user){
//         res.status(404).json({"message": "User not found"})

//     }
//     res.json(user)

// }

export const getUserById = (req: Request, res: Response) => {
    const user = users.find(u => u.id === Number(req.params.id));
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
};


export const createUser = (req: Request, res: Response) => {
    const { name, email } = req.body;
    if (!name || !email) {
        res.status(404).json({ "message": "Missing Fields" })
    }

    const newUser: User = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name,
        email,
    };

    users.push(newUser)
    res.status(201).json({ "message": "User Created Successfully", newUser })

}

export const updateUser = (req: Request, res: Response) => {
    const { name, email } = req.body
    const user = users.find(u => u.id === Number(req.params.id))
    if (!user) {
        return res.status(404).json({ message: "User not found to update" })
    }

    user.name = name ?? user.name;
    user.email = email ?? user.email

    res.json({message: "User updated Successfully", user})
}


export const deleteUser = (req: Request, res: Response) => {
    const userIndex = users.findIndex(u => u.id === Number(req.params.id))
    if (userIndex === -1) {
        res.status(404).json({ message: "No user found" })
    }
    users.splice(userIndex, 1)
    res.status(204).json({message: "User deleted Successfully", userIndex});
}
