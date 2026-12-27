import React from "react";
import EmployeeCard from "./EmployeeCard";

class EmployeeList extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            department: "All"
        };
    }

    render() {
        const filteredEmployees = this.props.employees.filter((employee) => {
            const matchesSearch = employee.name
                .toLowerCase()
                .includes(this.state.search.toLowerCase());

            const matchesDepartment =
                this.state.department === "All" ||
                employee.department === this.state.department;

            return matchesSearch && matchesDepartment;
        });

        return (
            <div className="employee-list">
                <h2>Employee Records</h2>

                <div className="filters">
                    <input
                        type="text"
                        placeholder="Search employee..."
                        value={this.state.search}
                        onChange={(e) =>
                            this.setState({ search: e.target.value })
                        }
                    />

                    <select
                        value={this.state.department}
                        onChange={(e) =>
                            this.setState({ department: e.target.value })
                        }
                    >
                        <option value="All">All Departments</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                    </select>
                </div>

                <p>Showing {filteredEmployees.length} employees</p>

                {filteredEmployees.length > 0 ? (
                    filteredEmployees.map((employee) => (
                        <EmployeeCard
                            key={employee.id}
                            employee={employee}
                            onEdit={this.props.onEdit}
                            onDelete={this.props.onDelete}
                        />
                    ))
                ) : (
                    <p className="empty">No employees found.</p>
                )}
            </div>
        );
    }
}

export default EmployeeList;