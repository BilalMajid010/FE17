import React from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

class App extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            employees: [
                {
                    id: 1,
                    name: "Ali Khan",
                    email: "ali@gmail.com",
                    department: "IT",
                    position: "Frontend Developer"
                },
                {
                    id: 2,
                    name: "Sara Ahmed",
                    email: "sara@gmail.com",
                    department: "HR",
                    position: "HR Executive"
                },
                {
                    id: 3,
                    name: "Ahmed Raza",
                    email: "ahmed@gmail.com",
                    department: "Finance",
                    position: "Accountant"
                },
                {
                    id: 4,
                    name: "Ayesha Malik",
                    email: "ayesha@gmail.com",
                    department: "Marketing",
                    position: "Marketing Executive"
                }
            ],
            editingEmployee: null
        };

        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleEdit = this.handleEdit.bind(this);
        this.handleDelete = this.handleDelete.bind(this);
        this.handleCancel = this.handleCancel.bind(this);
    }

    handleSubmit(employeeData) {
        if (this.state.editingEmployee) {
            const id = this.state.editingEmployee.id;

            this.setState((prevState) => ({
                employees: prevState.employees.map((employee) =>
                    employee.id === id
                        ? { ...employee, ...employeeData }
                        : employee
                ),
                editingEmployee: null
            }));
        } else {
            const newEmployee = {
                id: Date.now(),
                ...employeeData
            };

            this.setState((prevState) => ({
                employees: [...prevState.employees, newEmployee]
            }));
        }
    }

    handleEdit(employee) {
        this.setState({
            editingEmployee: employee
        });
    }

    handleDelete(id) {
        this.setState((prevState) => ({
            employees: prevState.employees.filter(
                (employee) => employee.id !== id
            )
        }));
    }

    handleCancel() {
        this.setState({
            editingEmployee: null
        });
    }

    render() {
        return (
            <div className="container">
                <h1>Employee Management System</h1>
                <p className="subtitle">
                    Manage your employee records
                </p>

                <EmployeeForm
                    key={this.state.editingEmployee
                        ? this.state.editingEmployee.id
                        : "new"}
                    employee={this.state.editingEmployee}
                    onSubmit={this.handleSubmit}
                    onCancel={this.handleCancel}
                />

                <EmployeeList
                    employees={this.state.employees}
                    onEdit={this.handleEdit}
                    onDelete={this.handleDelete}
                />
            </div>
        );
    }
}

export default App;