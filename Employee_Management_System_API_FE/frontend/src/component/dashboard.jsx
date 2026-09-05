import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/dashboard.css";

function EmployeeList() {

  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getEmployees = async () => {

    try {

      setLoading(true);

      const response = await api.get("/Employee/Employee");

      console.log("Employees:", response.data);

      setEmployees(response.data);

      setError("");

    } catch (error) {

      console.error(error);

      setError(
        error.response?.data?.detail ||
        "Failed to fetch employees"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    getEmployees();
  }, []);

  const deleteEmployee = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
      return;
    }

    try {

      await api.delete(
        `/Employee/delete/Employe/${id}`
      );

      alert("Employee deleted successfully");

      getEmployees();

    } catch (error) {

      console.error(error);

      alert(
        error.response?.data?.detail ||
        "Failed to delete employee"
      );

    }
  };

  if (loading) {
    return <p className="dashboard-loading">Loading employees...</p>;
  }

  return (
    <div className="employee-page">

      <div className="employee-page-header">
        <div>
          <p className="employee-page-eyebrow">Directory</p>
          <h1>Employees</h1>
          <p className="employee-page-subtitle">Manage your organization&apos;s employee records.</p>
        </div>

        <Link to="/add-employee" className="add-button">
          + Add Employee
        </Link>
      </div>

      {error && (
        <p className="error">
          {error}
        </p>
      )}

      {employees.length === 0 ? (

        <div className="empty-state">
          <h3>No employees found</h3>
          <p>Start by adding your first employee record.</p>
        </div>

      ) : (

        <div className="employee-table-wrapper">
          <table>

          <thead>

            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>

          </thead>

          <tbody>

            {employees.map((employee) => (

              <tr key={employee.id}>

                <td>{employee.id}</td>

                <td>{employee.name}</td>

                <td>{employee.email}</td>

                <td>{employee.phone}</td>

                <td>{employee.department}</td>

                <td>{employee.designation}</td>

                <td>{employee.salary}</td>

                <td>

                  <Link
                    to={`/edit-employee/${employee.id}`}
                  >
                    <button className="edit-button">
                      Edit
                    </button>
                  </Link>

                  <button
                    className="delete-button"
                    onClick={() =>
                      deleteEmployee(employee.id)
                    }
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

          </table>
        </div>

      )}

    </div>
  );
}

export default EmployeeList;
