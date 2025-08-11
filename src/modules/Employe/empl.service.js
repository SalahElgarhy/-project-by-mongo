
import { ObjectId } from "mongodb";
import Employee from "./../../DB/models/employee.model.js";

// add employee

export const addEmployee = async (req, res) => {
    try {

        await Employee.insertOne({ ...req.body });
        return res.status(201).json({ message: "Employee added successfully" });
        
    } catch (error) {
        return res.status(500).json({ message: "Error adding employee" + error.message});
    }
}


//get single employee

export const getSingleEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const employee = await Employee.findOne({ _id:  ObjectId.createFromHexString(id) });
        
        return employee ? res.status(200).json({ message: "Employee retrieved successfully", employee }) : res.status(404).json({ message: "employee Not Found" });

    } catch (error) {
        return res.status(500).json({ message: "Error retrieving employee" + error.message });
    }
}

// get all employess

export const getAllEmployee = async (req, res) => {
    try {


        const employees = await Employee.find().toArray();

        return res.status(200).json({ message: "Employees retrieved successfully", employees });
    } catch (error) {
        return res.status(500).json({ message: "Error retrieving employee" });
    }
}


// update employee

export const updateEmployee = async (req, res) => {
    try {

        const { id } = req.params;
        const { projects, ...rest } = req.body;
        
        let updateOperation = {};
        
        if (projects) {
            // إذا كان projects موجود، استخدم $push لإضافة عناصر جديدة
            updateOperation = {
                $set: { ...rest },
                $push: { projects: { $each: projects } }
            };
        } else {
            // إذا لم يكن projects موجود، استخدم $set فقط
            updateOperation = {
                $set: { ...rest }
            };
        }
        
        const updateData = await Employee.findOneAndUpdate(
            { _id: ObjectId.createFromHexString(id) },
            updateOperation,
            {
                returnDocument: "after"
            }
        );

        return updateData ? res.status(200).json({ message: "Employee updated successfully", employee: updateData }) : res.status(404).json({ message: "Employee not found" });

    } catch (error) {
        return res.status(500).json({ message: "Error updating employee" + error.message });
    }
}

// delete employee

export const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;

        // التحقق من صحة معرف الموظف
        if (!id) {
            return res.status(400).json({ 
                message: "Employee ID is required",
                error: "Missing required parameter: id"
            });
        }

        // التحقق من صحة تنسيق ObjectId
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ 
                message: "Invalid employee ID format",
                error: "The provided ID is not a valid MongoDB ObjectId"
            });
        }

        // محاولة حذف الموظف
        const deletedEmployee = await Employee.findOneAndDelete({ 
            _id: ObjectId.createFromHexString(id) 
        });

        // التحقق من وجود الموظف
        if (!deletedEmployee) {
            return res.status(404).json({ 
                message: "Employee not found",
                error: `No employee found with ID: ${id}`
            });
        }

        // نجح الحذف
        return res.status(200).json({ 
            message: "Employee deleted successfully",
            deletedEmployee: {
                id: deletedEmployee._id,
                name: deletedEmployee.name || "Unknown",
                deletedAt: new Date().toISOString()
            }
        });

    } catch (error) {
        // معالجة أخطاء قاعدة البيانات
        if (error.name === 'MongoError' || error.name === 'MongoServerError') {
            return res.status(503).json({ 
                message: "Database connection error",
                error: "Unable to connect to the database. Please try again later."
            });
        }

        // معالجة أخطاء ObjectId
        if (error.message.includes('ObjectId')) {
            return res.status(400).json({ 
                message: "Invalid employee ID",
                error: "The provided ID format is incorrect"
            });
        }

        // معالجة الأخطاء العامة
        console.error('Delete employee error:', error);
        return res.status(500).json({ 
            message: "Internal server error",
            error: "An unexpected error occurred while deleting the employee"
        });
    }
}


