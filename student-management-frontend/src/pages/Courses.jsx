import { useEffect, useState } from "react";
import api from "../api/axios";

function Courses() {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Add course form state
    const [name, setName] = useState("");
    const [code, setCode] = useState("");
    const [credits, setCredits] = useState("");
    const [showAddForm, setShowAddForm] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        loadCourses();
    }, []);

    const loadCourses = async () => {
        try {
            setLoading(true);
            const response = await api.get("courses/");
            if (response.data.results) {
                setCourses(response.data.results);
            } else {
                setCourses(response.data);
            }
        } catch (error) {
            console.error("Error loading courses:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name || !code || !credits) {
            setError("All fields are required");
            return;
        }
        try {
            await api.post("courses/", { 
                name, 
                code, 
                credits: parseInt(credits) 
            });
            setName("");
            setCode("");
            setCredits("");
            setError("");
            setShowAddForm(false);
            loadCourses();
        } catch (error) {
            setError("Failed to create course");
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this course?")) return;
        try {
            await api.delete(`courses/${id}/`);
            loadCourses();
        } catch (error) {
            alert("Failed to delete course");
            console.error(error);
        }
    };

    if (loading) return <div className="text-center mt-5"><h3>Loading Courses...</h3></div>;

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>📚 Courses</h2>
                <button 
                    className={`btn ${showAddForm ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={() => setShowAddForm(!showAddForm)}
                >
                    {showAddForm ? "Cancel" : "Add Course"}
                </button>
            </div>

            {showAddForm && (
                <div className="card shadow mb-4 p-3">
                    <h4>Add New Course</h4>
                    {error && <div className="alert alert-danger">{error}</div>}
                    <form onSubmit={handleCreate}>
                        <div className="row g-3">
                            <div className="col-md-4">
                                <label className="form-label">Course Name</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={name} 
                                    onChange={(e) => setName(e.target.value)} 
                                    placeholder="e.g. Database Systems"
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Course Code</label>
                                <input 
                                    type="text" 
                                    className="form-control" 
                                    value={code} 
                                    onChange={(e) => setCode(e.target.value)}
                                    placeholder="e.g. CS-301"
                                />
                            </div>
                            <div className="col-md-4">
                                <label className="form-label">Credits</label>
                                <input 
                                    type="number" 
                                    className="form-control" 
                                    value={credits} 
                                    onChange={(e) => setCredits(e.target.value)}
                                    placeholder="e.g. 4"
                                    min="1"
                                />
                            </div>
                            <div className="col-12 mt-3">
                                <button type="submit" className="btn btn-success">Save Course</button>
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
                            <th>Code</th>
                            <th>Name</th>
                            <th>Credits</th>
                            <th style={{ width: "150px" }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {courses.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="text-center">No courses found.</td>
                            </tr>
                        ) : (
                            courses.map((course) => (
                                <tr key={course.id}>
                                    <td>{course.id}</td>
                                    <td><span className="badge bg-secondary">{course.code}</span></td>
                                    <td><strong>{course.name}</strong></td>
                                    <td>{course.credits} Credits</td>
                                    <td>
                                        <button 
                                            className="btn btn-danger btn-sm"
                                            onClick={() => handleDelete(course.id)}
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

export default Courses;
