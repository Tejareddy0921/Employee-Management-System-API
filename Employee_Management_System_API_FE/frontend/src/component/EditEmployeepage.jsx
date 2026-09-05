import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/editpage.css";

function EditEmployee() {

  const { id } = useParams();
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

  /*
   * Get employee details
   */
  useEffect(() => {

    let isCurrent = true;

    const getEmployee = async () => {

      if (!Number.isInteger(Number(id))) {
        setError("Invalid employee ID");
        return;
      }

      try {

        const response = await api.get(
          "/Employee/Employee"
        );

        const employee = response.data.find(
          (item) => item.id === Number(id)
        );

        if (!employee) {
          if (isCurrent) setError("Employee not found");
          return;
        }

        if (!isCurrent) return;

        setFormData({
          name: employee.name,
          email: employee.email,
          phone: employee.phone,
          department: employee.department,
          designation: employee.designation,
          salary: employee.salary,
        });

      } catch (error) {

        console.error(error);

        if (isCurrent) setError("Failed to load employee");

      }

    };

    getEmployee();

    return () => {
      isCurrent = false;
    };

  }, [id]);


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

      const response = await api.put(
        `/Employee/Update/Employe/${id}`,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          department: formData.department,
          designation: formData.designation,
          salary,
        }
      );

      console.log(
        "Updated employee:",
        response.data
      );

      alert("Employee updated successfully");

      navigate("/employees");

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.detail ||
        "Failed to update employee"
      );

    } finally {

      setIsSubmitting(false);

    }
  };


  return (
    <main className="edit-employee-page">
      <section className="edit-employee-card" aria-labelledby="edit-employee-title">
        <p className="edit-employee-eyebrow">Employee directory</p>
        <h1 id="edit-employee-title">Update Employee</h1>
        <p className="edit-employee-description">Review and update the employee&apos;s information below.</p>

        {error && (
          <p className="edit-employee-error" role="alert">
            {error}
          </p>
        )}

        <form className="edit-employee-form" onSubmit={handleSubmit}>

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
            {isSubmitting ? "Updating..." : "Update Employee"}
          </button>

        </form>
      </section>
    </main>
  );
}

export default EditEmployee;
