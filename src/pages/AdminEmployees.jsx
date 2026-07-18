import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function AdminEmployees() {
	const [employeesList, setEmployeesList] = useState([]);

  const getEmployees = async () => {
    const token = localStorage.getItem("token");
			const { data } = await axios.get("http://localhost:8080/api/admin/users", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setEmployeesList(data);
		}
	useEffect(() => {
		
		getEmployees();
	}, []);

	const handleEmployeeDelete = async id => {
    const token = localStorage.getItem("token");

    const { data } = await axios.delete(`http://localhost:8080/api/admin/user-deletion/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    getEmployees();
	}

  const [modalShow, setModalShow] = useState(false);
	const handleModalShow = () => {
    setModalShow(true);
  }

	const handleModalClose = () => {
    setModalShow(false);
    // setProductEditToggle(false);
    // setProduct({ name: "", categoryId: "", imgName: "", weight: "", price: "" });
  }

  const [employee, setEmployee] = useState({ username: "", email: "", password: "" });
  const handleEmployeeDetails = e => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  }

  /*
  * Employee Save Logic
  */
  const handleEmployeeSave = async () => {
    
    const token = localStorage.getItem("token");
    const { data } = await axios.post(`http://localhost:8080/api/register`, {
      ...employee,
    }, {
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    })
    handleModalClose();
    getEmployees();
  }

  /*
  * Employee Edit Logic
  */
  const [employeeEditToggle, setEmployeeEditToggle] = useState(false);

  const handleEmployeeEdit = employee => {
    setEmployee({...employee });
    setEmployeeEditToggle(true);
    handleModalShow();
  }

  const handleEmployeeEditSubmit = async () => {
    const token = localStorage.getItem("token");
    const { data } = await axios.put(`http://localhost:8080/api/admin/user-updation/${employee.id}`, {
      ...employee
    }, {
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      }
    });
    handleModalClose();
    getEmployees();
  }

	return (
		<>
      <div className="container-fluid mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4">Employees</h2>
          <button onClick={handleModalShow} className="btn btn-success">
            <i className="bi bi-plus-lg"></i> Add Employee
          </button>
        </div>

        <div className="card shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {employeesList.map(employee => (
                  <tr key={employee.id}>
                    <td className="ps-3 text-muted">{employee.id}</td>
                    <td>
											<div className="fw-bold">{employee.username}</div>
                    </td>
                    <td>
                      <div className="fw-bold">{employee.email}</div>
                    </td>
                    <td>
                      <span className="badge bg-info text-dark">{employee.role}</span>
                    </td>
                    <td className="text-center">
                      <button onClick={() => handleEmployeeEdit(employee)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
                      <button onClick={() => handleEmployeeDelete(employee.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <Modal show={modalShow} onHide={handleModalClose}>
        <Modal.Header closeButton>
          <Modal.Title>New Employee</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Employee Username</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                autoFocus
                value={employee.username}
                name="username"
                onChange={e => handleEmployeeDetails(e)}
              />
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={employee.email}
                name="email"
                onChange={e => handleEmployeeDetails(e)}
              />
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={employee.password}
                name="password"
                onChange={e => handleEmployeeDetails(e)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
          {
            employeeEditToggle ?
            <Button variant="primary" onClick={handleEmployeeEditSubmit}>
              Update Changes
            </Button> 
            :
            <Button variant="primary" onClick={handleEmployeeSave}>
              Save Changes
            </Button>
          }          
        </Modal.Footer>
      </Modal>
		</>
	);
}

export default AdminEmployees;