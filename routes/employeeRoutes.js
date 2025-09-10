const express = require("express");
const router = express.Router();
const employeeCtrl = require("../controllers/employeeController");

// Queries & Aggregation
router.get("/avg-salary", employeeCtrl.getAvgSalaryByDepartment);
router.get("/search/skill", employeeCtrl.searchBySkill);
router.get("/", employeeCtrl.getEmployeesByDepartment);

// CRUD
router.post("/", employeeCtrl.createEmployee);
router.get("/:id", employeeCtrl.getEmployeeById);
router.put("/:id", employeeCtrl.updateEmployee);
router.delete("/:id", employeeCtrl.deleteEmployee);

module.exports = router;