import React from "react";

class EmployeeCard extends React.Component {
    render() {
        const { employee, onEdit, onDelete } = this.props;

        return (
            <div className="employee-card">
                <div>
                    <h3>{employee.name}</h3>
                    <p>{employee.email}</p>
                    <p>Department: {employee.department}</p>
                    <p>Position: {employee.position}</p>
                </div>

                <div className="card-buttons">
                    <button onClick={() => onEdit(employee)}>
                        Edit
                    </button>

                    <button
                        className="delete-btn"
                        onClick={() => onDelete(employee.id)}
                    >
                        Delete
                    </button>
                </div>
            </div>
        );
    }
}

export default EmployeeCard;