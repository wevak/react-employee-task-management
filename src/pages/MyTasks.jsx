import axios from 'axios';
import { useEffect, useState } from 'react'
import { Button, Form, Modal } from 'react-bootstrap';

function MyTasks() {
  const [myTasks, setMyTasks] = useState([])

	const token = localStorage.getItem("token");

	const getMyTasks = async () => {
		const { data } = await axios.get("http://localhost:8080/api/employee/my-tasks", {
			headers: {
				Authorization: `Bearer ${token}`
			}
		});
		setMyTasks(data)
	}

  useEffect(() => {

    getMyTasks();
  }, []);

	/**
	 * Modal Logic
	 */
	const [modalShow, setModalShow] = useState(false);
	const handleModalShow = () => {
    setModalShow(true);
  }
	const handleModalClose = () => {
    setModalShow(false);
	}

	// const [taskEditToggle, setTaskEditToggle] = useState(false);
	
	const [task, setTask] = useState({ title: "", description: "", status: "", assignedEmployee: "", createdBy: "" });
	const handleTaskEdit = task => {
    setTask({ ...task });
    // setTaskEditToggle(true);
    handleModalShow();
  }
	const handleTaskDetails = e => {
    setTask({ ...task, [e.target.name]: e.target.value });
  }

	const handleTaskEditSubmit = async () => {
		const token = localStorage.getItem("token");
		const { data } = await axios.put(`http://localhost:8080/api/employee/task-updation/${task.id}`, {
			...task
		}, {
			headers: { 
				"Content-Type": "application/json",
				Authorization: `Bearer ${token}`
			}
		});
		handleModalClose();
		getMyTasks();
	}

  return (
    <>
      {/* Top Navbar Header */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">My Tasks</h1>
      </div>

      <div className="container-fluid mt-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="h4">Tasks</h2>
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
                {myTasks.map(task => (
                  <tr key={task.id}>
                    <td className="ps-3 text-muted">{task.id}</td>
                    <td>
											<div className="fw-bold">{task.title}</div>
                    </td>
                    <td>
                      <div className="fw-bold">{task.description}</div>
                    </td>
                    <td>
											<span className="badge bg-info text-dark">{task.status}</span>
                    </td>
										<td>
                      <div className="fw-bold">{task.assignedEmployee?.username}</div>
                    </td>
										<td>
                      <div className="fw-bold">{task.createdBy?.username}</div>
                    </td>
                    <td className="text-center">
                      <button onClick={() => handleTaskEdit(task)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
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
								disabled
              />
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.description}
                name="description"
                onChange={e => handleTaskDetails(e)}
								disabled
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
                value={task.assignedEmployee.username}
                name="assignedEmployee"
                onChange={e => handleTaskDetails(e)}
								disabled
              />
							<Form.Label>Created By</Form.Label>
              <Form.Control
                type="text"
                placeholder=""
                value={task.createdBy.username}
                name="createdBy"
                onChange={e => handleTaskDetails(e)}
								disabled
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleModalClose}>
            Close
          </Button>
					<Button variant="primary" onClick={handleTaskEditSubmit}>
						Update Changes
					</Button>      
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default MyTasks