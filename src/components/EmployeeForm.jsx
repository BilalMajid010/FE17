import React from "react";

class EmployeeForm extends React.Component {
    constructor(props) {
        super(props);

        this.state = {
            name: props.employee ? props.employee.name : "",
            email: props.employee ? props.employee.email : "",
            department: props.employee ? props.employee.department : "IT",
            position: props.employee ? props.employee.position : ""
        };
    }

    handleChange = (e) => {
        this.setState({
            [e.target.name]: e.target.value
        });
    };

    handleSubmit = (e) => {
        e.preventDefault();

        this.props.onSubmit(this.state);

        if (!this.props.employee) {
            this.setState({
                name: "",
                email: "",
                department: "IT",
                position: ""
            });
        }
    };

    render() {
        return (
            <div className="form-container">
                <h2>
                    {this.props.employee ? "Update Employee" : "Add Employee"}
                </h2>

                <form onSubmit={this.handleSubmit}>
                    <input
                        type="text"
                        name="name"
                        placeholder="Employee Name"
                        value={this.state.name}
                        onChange={this.handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Employee Email"
                        value={this.state.email}
                        onChange={this.handleChange}
                        required
                    />

                    <select
                        name="department"
                        value={this.state.department}
                        onChange={this.handleChange}
                    >
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                        <option value="Marketing">Marketing</option>
                    </select>

                    <input
                        type="text"
                        name="position"
                        placeholder="Employee Position"
                        value={this.state.position}
                        onChange={this.handleChange}
                        required
                    />

                    <button type="submit">
                        {this.props.employee ? "Update Employee" : "Add Employee"}
                    </button>

                    {this.props.employee && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={this.props.onCancel}
                        >
                            Cancel
                        </button>
                    )}
                </form>
            </div>
        );
    }
}

export default EmployeeForm;