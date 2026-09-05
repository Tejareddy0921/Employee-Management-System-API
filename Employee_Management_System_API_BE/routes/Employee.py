from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from middleware.config import get_db
from models.Employee import Employee
from schemas.Employees import EmployeeCreate, EmployeeResponse,EmployeeUpdate

route = APIRouter(prefix="/Employee")

@route.get("/Employee")
def get_employee(db: Session = Depends(get_db)):

    employees = db.query(Employee).all()

    return employees


@route.post(
    "/add/Employee",
    response_model=EmployeeResponse
)
def New_Employee(
    employee: EmployeeCreate,
    db: Session = Depends(get_db)
):

    # 1. Check whether email already exists
    existing_employee = db.query(Employee).filter(
        Employee.email == employee.email
    ).first()

    if existing_employee:
        raise HTTPException(
            status_code=400,
            detail="Employee with this email already exists"
        )

    # 2. Create new employee object
    new_employee = Employee(
        name=employee.name,
        email=employee.email,
        phone=employee.phone,
        department=employee.department,
        designation=employee.designation,
        salary=employee.salary
    )

    # 3. Add employee to database
    db.add(new_employee)

    # 4. Save changes
    db.commit()

    # 5. Get generated ID and other database values
    db.refresh(new_employee)

    # 6. Return employee
    return new_employee

@route.put(
    "/Update/Employe/{employee_id}",
    response_model=EmployeeResponse
)
def Update_Employee(
    employee_id: int,
    employee: EmployeeUpdate,
    db: Session = Depends(get_db)
):

    # 1. Find employee
    existing_employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    # 2. Check employee exists
    if not existing_employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # 3. Check email is not used by another employee
    email_employee = db.query(Employee).filter(
        Employee.email == employee.email,
        Employee.id != employee_id
    ).first()

    if email_employee:
        raise HTTPException(
            status_code=400,
            detail="Email already used by another employee"
        )

    # 4. Update employee fields
    existing_employee.name = employee.name
    existing_employee.email = employee.email
    existing_employee.phone = employee.phone
    existing_employee.department = employee.department
    existing_employee.designation = employee.designation
    existing_employee.salary = employee.salary

    # 5. Save changes
    db.commit()

    # 6. Refresh data
    db.refresh(existing_employee)

    # 7. Return updated employee
    return existing_employee

@route.delete("/delete/Employe/{employee_id}")
def remove_Employee(
    employee_id: int,
    db: Session = Depends(get_db)
):

    # 1. Find employee by ID
    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    # 2. Check if employee exists
    if not employee:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    # 3. Delete employee
    db.delete(employee)

    # 4. Save changes to PostgreSQL
    db.commit()

    # 5. Return response
    return {
        "message": "Employee deleted successfully",
        "employee_id": employee_id
    }
