import { useEffect, useState } from "react";
import api from "../api/axios";

function Departments() {
    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Add department form state
    const [name, setName] = useState("");
    const [building, setBuilding] = useState("");
    const [showAddForm, setShowAddForm] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadDepartments();
    }, []);

    const loadDepartments = async () => {
        try {
            setLoading(true);
            const response = await api.get("departments/");
            // The response might be paginated or a raw list.
            // Let's handle both.
            if (response.data.results) {
                setDepartments(response.data.results);
            } else {
                setDepartments(response.data);
            }
        } catch (error) {
            console.error("Error loading departments:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name || !building) {
            setError("All fields are required");
            return;
        }
        try {
            await api.post("departments/", { name, building });
            setName("");
            setBuilding("");
            setError("");
            setShowAddForm(false);
            loadDepartments();
        } catch (error) {
            setError("Failed to create department");
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this department?")) return;
        try {
            await api.delete(`departments/${id}/`);
            loadDepartments();
        } catch (error) {
            alert("Failed to delete department");
            console.error(error);
        }
    };

    if (loading) return <div className="text-center mt-5"><h3>Loading Departments...</h3></div>;

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>🏫 Departments</h2>
                <button 
                    className={`btn ${showAddForm ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    {showAddForm ? "Cancel" : "Add Department"}
                </button>
            </div>

            {showAddForm && (
                <div className="card shadow mb-4 p-3">
                    <h4>Add New Department</h4>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleCreate}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Department Name</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    placeholder="e.g. Computer Science"
                                />
                            </div>
                            <div className="col-md-6">
                                <label className="form-label">Building / Location</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={building} 
                                    onChange={(e) => setBuilding(e.target.value)}
                                    placeholder="e.g. Block A"
                                />
                            </div>
                            <div className="col-12 mt-3">
                                <button type="submit" className="btn btn-success">Save Department</button>
                            </div>
                        </div>
                    </form>
                </div>
            )}

            <div className="card shadow p-3">
                <table className="table table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Building</th>
                            <th style={{ width: "150px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {departments.length === 0 ? (
                            <tr>
                                <td colSpan="4" className="text-center">No departments found.</td>
                            </tr>
                        ) : (
                            departments.map((dept) => (
                                <tr key={dept.id}>
                                    <td>{dept.id}</td>
                                    <td><strong>{dept.name}</strong></td>
                                    <td>{dept.building}</td>
                                    <td>
                                        <button 
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(dept.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Departments;
