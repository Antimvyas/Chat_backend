import db from "../config/db";
import { RowDataPacket } from "mysql2";
export async function createUser(name:string,email:string){
    const[result]=await db.execute(`insert into users (name,email) values(?,?)`,[name,email])
    return result

}

export async function getUser(){
    const[users]=await db.execute(`select * from  users`)
    return users
}

export async function getUserById(id:number) {
    const [user]=await db.execute<RowDataPacket[]>(`select * from users where id=?`,[id])
    return user[0];
}



export async function updateUser(
    id: number,
    name: string,
    email: string
) {
    const [result] = await db.execute(
        `UPDATE users SET name = ?, email = ? WHERE id = ?`,
        [name, email, id]
    );

    return result;
}

export async function deleteUser(id: number) {
    const [result] = await db.execute(
        `DELETE FROM users WHERE id = ?`,
        [id]
    );

    return result;
}