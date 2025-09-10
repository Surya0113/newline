const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  employee_id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  department: { type: String, required: true },
  salary: { type: Number, required: true },
  joining_date: { type: Date, required: true },
  skills: { type: [String], default: [] }
});

module.exports = mongoose.model("Employee", employeeSchema);
    