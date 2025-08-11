import { Router } from "express";
import * as Employee from "./empl.service.js";
const router = Router();

router.post("/", Employee.addEmployee); 
router.get("/:id", Employee.getSingleEmployee);
router.get("/", Employee.getAllEmployee);
router.patch("/:id", Employee.updateEmployee);
router.delete("/:id", Employee.deleteEmployee);




export default router;