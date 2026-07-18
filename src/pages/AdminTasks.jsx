import axios from "axios";
import { useEffect, useState } from "react";
import { Form, Modal } from "react-bootstrap";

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

	const handleEmployeeEdit = () => {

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
                      <button onClick={() => handleEmployeeEdit(task)} className="btn btn-sm btn-outline-primary me-2">Edit</button>
                      <button onClick={() => handleTaskDeletion(task.id)} className="btn btn-sm btn-outline-danger">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
		</>
	);
}

export default AdminTasks;