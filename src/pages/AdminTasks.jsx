import axios from "axios";
import { useEffect, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";

function AdminTasks() {
	const [tasksList, setTasksList] = useState([]);

  const getTasks = async () => {
    const token = localStorage.getItem("token");
			const { data } = await axios.get("http://localhost:8080/api/admin/tasks", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setTasksList(data);
		}
	useEffect(() => {
		
		getTasks();
	}, []);
	

	const [modalShow, setModalShow] = useState(false);
	const handleModalShow = () => {
    setModalShow(true);
  }

	const handleTaskDeletion = async id => {
    const token = localStorage.getItem("token");

    const { data } = await axios.delete(`http://localhost:8080/api/admin/task-deletion/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    getTasks();
	}

	const handleModalClose = () => {
    setModalShow(false);
    // setProductEditToggle(false);
    // setProduct({ name: "", categoryId: "", imgName: "", weight: "", price: "" });
  }

	const [task, setTask] = useState({ title: "", description: "", status: "", assignedEmployee: "", createdBy: "" });
	const handleTaskDetails = e => {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

	/*
	* Task Save Logic
	*/
	const handleTaskSave = async () => {
		
		const token = localStorage.getItem("token");
		const { data } = await axios.post(`http://localhost:8080/api/admin/task-add`, {
			...task,
      assignedEmployee: { id: task.assignedEmployee },
      createdBy: { id: task.createdBy }
		}, {
			headers: { 
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			}
		})
		handleModalClose();
		getTasks();
	}

	/*
  * Task Edit Logic
  */
  const [taskEditToggle, setTaskEditToggle] = useState(false);

  const handleTaskEdit = task => {
    setTask({...task, assignedEmployee: "", createdBy: "" });
    setTaskEditToggle(true);
    handleModalShow();
	}

	const handleTaskEditSubmit = async () => {
		const token = localStorage.getItem("token");
		const { data } = await axios.put(`http://localhost:8080/api/employee/task-updation/${task.id}`, {
			...task,
      assignedEmployee: { id: task.assignedEmployee },
      createdBy: { id: task.createdBy }
		}, {
			headers: { 
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			}
		});
		handleModalClose();
		getTasks();
	}

	return (
		<>
      <div className="container-fluid mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4">Tasks</h2>
          <button onClick={handleModalShow} className="btn btn-success">
            <i className="bi bi-plus-lg"></i> Add Tasks
          </button>
        </div>

        <div className="card shadow-sm">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th className="ps-3">ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Assigned Employee</th>
                  <th>Created By</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasksList.map(task => (
                  <tr key={task.id}>
                    <td className="ps-3 text-muted">{task.id}</td>
                    <td>
											<div className="fw-bold">{task.title}</div>
                    </td>
                    <td>
                      <div className="fw-bold">{task.description}</div>
                    </td>
                    <td>
											<div className="fw-bold">{task.status}</div>
                      {/* <span className="badge bg-info text-dark">{task.role}</span> */}
                    </td>
										<td>
                      <div className="fw-bold">{task.assignedEmployee?.username}</div>
                    </td>
										<td>
                      <div className="fw-bold">{task.createdBy?.username}</div>
                    </td>
                    <td className="text-center">
                      <button onClick={() => handleTaskEdit(task)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
                      <button onClick={() => handleTaskDeletion(task.id)} className="btn btn-sm btn-outline-danger">Delete</button>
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
          <Modal.Title>New Task</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Title</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                autoFocus
                value={task.title}
                name="title"
                onChange={e => handleTaskDetails(e)}
              />
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.description}
                name="description"
                onChange={e => handleTaskDetails(e)}
              />
              <Form.Label>Status</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.status}
                name="status"
                onChange={e => handleTaskDetails(e)}
              />
							<Form.Label>Assigned Employee</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.assignedEmployee}
                name="assignedEmployee"
                onChange={e => handleTaskDetails(e)}
              />
							<Form.Label>Created By</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.createdBy}
                name="createdBy"
                onChange={e => handleTaskDetails(e)}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
          {
            taskEditToggle ?
            <Button variant="primary" onClick={handleTaskEditSubmit}>
              Update Changes
            </Button> 
            :
            <Button variant="primary" onClick={handleTaskSave}>
              Save Changes
            </Button>
          }          
        </Modal.Footer>
      </Modal>
		</>
	);
}

export default AdminTasks;