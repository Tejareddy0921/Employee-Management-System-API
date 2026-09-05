import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/addemployee.css";

function AddEmployee() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    designation: "",
    salary: "",
  });

  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {

    setFormData((current) => ({
      ...current,
      [e.target.name]: e.target.value,
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    const salary = Number(formData.salary);
    if (!Number.isFinite(salary) || salary < 0) {
      setError("Salary must be a valid non-negative number");
      return;
    }

    setIsSubmitting(true);

    try {

      const response = await api.post(
        "/Employee/add/Employee",
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          department: formData.department,
          designation: formData.designation,
          salary,
        }
      );

      console.log("Created employee:", response.data);

      alert("Employee added successfully");

      navigate("/employees");

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.detail ||
        "Failed to add employee"
      );

    } finally {

      setIsSubmitting(false);

    }
  };

  return (
    <main className="employee-form-page">
      <section className="employee-form-card" aria-labelledby="add-employee-title">
        <p className="employee-form-eyebrow">Employee directory</p>
        <h1 id="add-employee-title">Add Employee</h1>
        <p className="employee-form-description">Enter the employee&apos;s details to create a new record.</p>

        {error && (
          <p className="employee-form-error" role="alert">
            {error}
          </p>
        )}

        <form className="employee-form" onSubmit={handleSubmit}>

          <label>
            Employee name
            <input type="text" name="name" placeholder="Enter full name" value={formData.name} onChange={handleChange} required />
          </label>

          <label>
            Email address
            <input type="email" name="email" placeholder="name@company.com" value={formData.email} onChange={handleChange} required />
          </label>

          <label>
            Phone number
            <input type="tel" name="phone" placeholder="Enter phone number" value={formData.phone} onChange={handleChange} required />
          </label>

          <label>
            Department
            <input type="text" name="department" placeholder="e.g. Human Resources" value={formData.department} onChange={handleChange} required />
          </label>

          <label>
            Designation
            <input type="text" name="designation" placeholder="e.g. Software Engineer" value={formData.designation} onChange={handleChange} required />
          </label>

          <label>
            Salary
            <input type="number" name="salary" placeholder="Enter annual salary" value={formData.salary} onChange={handleChange} min="0" step="any" required />
          </label>

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Adding..." : "Add Employee"}
          </button>
          

        </form>
      </section>
    </main>
  );
}

export default AddEmployee;
