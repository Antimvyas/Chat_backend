import "dotenv/config";
import app from "./app";
import db from "./config/db";
import firestore from "./config/firebase";

const port = process.env.PORT || 9000

async function startServer() {
    try {

        await db.query("select 1")

        console.log("Mysql is running propery")
        await firestore.collection("connection_test").limit(1).get();
        console.log("Firebase connected successfully");
        app.listen(port, () => {
            console.log(`Server is running on the ${port}`)
        })
    } catch (error) {
        console.log("mysql is not connected", error)
    }
}

startServer()

