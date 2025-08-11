import { connectDB } from "../DB/db.connection.js";
import employeeRouter from "./Employe/empl.controller.js";

 const bootstrap = async (app, express) => {
   
     await connectDB()
     app.use(express.json());
     app.use("/employee", employeeRouter);
}



export default bootstrap;