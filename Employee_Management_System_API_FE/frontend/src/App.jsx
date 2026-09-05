import { BrowserRouter, Route, Routes } from "react-router-dom";
import AddEmployee from "./component/addemployee";
import EmployeeList from "./component/dashboard";
import EditEmployee from "./component/EditEmployeepage";
import Home from "./component/home";
import LoginPage from "./component/loginpage";
import Navbar from "./component/Narbar";
import RegisterPage from "./component/registerpage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/edit-employee/:id" element={<EditEmployee />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
