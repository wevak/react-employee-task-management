import axios from 'axios';
import { useEffect, useState } from 'react'

function AdminDashboard() {
  const [totalEmployees, setTotalEmployees] = useState(0);
  const [totalTasks, setTotalTasks] = useState(0);
	const [totalPendingTasks, setTotalPendingTasks] = useState(0);
	const [totalCompletedTasks, setTotalCompletedTasks] = useState(0);

  useEffect(() => {
		const token = localStorage.getItem("token");

		const getTotalEmployees = async () => {
			const totalEmployees = await axios.get("http://localhost:8080/api/admin/total-employees", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setTotalEmployees(totalEmployees.data);
		}
    getTotalEmployees();

    const getTotalTasks = async () => {
			const totalTasks = await axios.get("http://localhost:8080/api/admin/total-tasks", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setTotalTasks(totalTasks.data);
		}
    getTotalTasks();

		const getTotalPendingTasks = async () => {
			const totalPendingTasks = await axios.get("http://localhost:8080/api/admin/total-pending-tasks", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setTotalPendingTasks(totalPendingTasks.data);
		}
    getTotalPendingTasks();

		const getTotalCompletedTasks = async () => {
			const totalCompletedTasks = await axios.get("http://localhost:8080/api/admin/total-pending-tasks", {
				headers: {
					Authorization: `Bearer ${token}`
				}
			});
			setTotalCompletedTasks(totalCompletedTasks.data);
		}
    getTotalCompletedTasks();
  }, []);

  return (
    <>
      {/* Top Navbar Header */}
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Admin Dashboard</h1>
        <div className="btn-toolbar mb-2 mb-md-0">
          <button type="button" className="btn btn-sm btn-outline-secondary">Export Data</button>
        </div>
      </div>

      {/* Dashboard Cards */}
      <div className="row row-cols-1 row-cols-md-3 g-4 mb-4">
        <div className="col">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body">
              <h6 className="card-title text-primary">Total Employees</h6>
              <h2 className="display-6 fw-bold">{totalEmployees}</h2>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body text-primary">
              <h6 className="card-title text-muted">Total Tasks</h6>
              <h2 className="display-6 fw-bold">{totalTasks}</h2>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body text-primary">
              <h6 className="card-title text-muted">Pending Tasks</h6>
              <h2 className="display-6 fw-bold">{totalPendingTasks}</h2>
            </div>
          </div>
        </div>
        <div className="col">
          <div className="card h-100 shadow-sm border-primary">
            <div className="card-body text-primary">
              <h6 className="card-title text-muted">Completed Tasks</h6>
              <h2 className="display-6 fw-bold">{totalCompletedTasks}</h2>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminDashboard