const Employee = require("../models/Employee");

// 1. Create Employee
exports.createEmployee = async (req, res) => {
  try {
    const employee = new Employee(req.body);
    await employee.save();
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 2. Get Employee by ID
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findOne({ employee_id: req.params.id });
    if (!employee) return res.status(404).json({ error: "Employee not found" });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 3. Update Employee (partial update allowed)
exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findOneAndUpdate(
      { employee_id: req.params.id },
      { $set: req.body },
      { new: true }
    );
    if (!employee) return res.status(404).json({ error: "Employee not found" });
    res.json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// 4. Delete Employee
exports.deleteEmployee = async (req, res) => {
  try {
    const result = await Employee.deleteOne({ employee_id: req.params.id });
    if (result.deletedCount === 0)
      return res.status(404).json({ error: "Employee not found" });
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 5. List Employees by Department
exports.getEmployeesByDepartment = async (req, res) => {
  try {
    const { department } = req.query;
    const employees = await Employee.find({ department })
      .sort({ joining_date: -1 });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 6. Average Salary by Department
exports.getAvgSalaryByDepartment = async (req, res) => {
  try {
    const result = await Employee.aggregate([
      { $group: { _id: "$department", avg_salary: { $avg: "$salary" } } },
      { $project: { department: "$_id", avg_salary: 1, _id: 0 } }
    ]);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 7. Search Employees by Skill
exports.searchBySkill = async (req, res) => {
  try {
    const { skill } = req.query;
    const employees = await Employee.find({ skills: skill });
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
