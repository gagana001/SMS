import { useState, useEffect } from "react";
import api from "../api/axios";

function Dashboard() {
    const [stats, setStats] = useState({
        total_students: 0,
        total_departments: 0,
        total_courses: 0,
        average_cgpa: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const response = await api.get("dashboard/");
                setStats(response.data);
            } catch (err) {
                console.error("Error fetching dashboard stats:", err);
                setError("Failed to load dashboard statistics.");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "200px" }}>
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div>
            <h2 className="mb-4">Dashboard</h2>
            {error && <div className="alert alert-danger">{error}</div>}
            <div className="row">
                <div className="col-md-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h3>👨‍🎓</h3>
                            <h5>Students</h5>
                            <h2>{stats.total_students}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h3>🏢</h3>
                            <h5>Departments</h5>
                            <h2>{stats.total_departments}</h2>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h3>📚</h3>
                            <h5>Courses</h5>
                            <h2>{stats.total_courses}</h2>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row mt-4">
                <div className="col-md-12">
                    <div className="card shadow p-4">
                        <h4>📊 Performance Summary</h4>
                        <hr />
                        <p className="lead mb-0">
                            Average CGPA across all registered students is <strong>{stats.average_cgpa}</strong>.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;