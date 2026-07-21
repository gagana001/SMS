import { useEffect, useState } from "react";
import api from "../api/axios";

function Dashboard() {
    const [stats, setStats] = useState({
        total_students: 0,
        total_departments: 0,
        total_courses: 0,
        average_cgpa: 0.0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            setLoading(true);
            const response = await api.get("dashboard/");
            setStats(response.data);
        } catch (error) {
            console.error("Error loading dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="text-center mt-5"><h3>Loading stats...</h3></div>;

    return (
        <div className="container">
            <h2 className="mb-4">📊 Dashboard</h2>

            <div className="row g-3">
                {/* Students Card */}
                <div className="col-md-3">
                    <div className="card shadow text-center border-0 bg-primary text-white h-100">
                        <div className="card-body d-flex flex-column justify-content-center py-4">
                            <h3 className="display-6">👨‍🎓</h3>
                            <h5 className="card-title text-white-50">Students</h5>
                            <h2 className="fw-bold mb-0">{stats.total_students}</h2>
                        </div>
                    </div>
                </div>

                {/* Departments Card */}
                <div className="col-md-3">
                    <div className="card shadow text-center border-0 bg-success text-white h-100">
                        <div className="card-body d-flex flex-column justify-content-center py-4">
                            <h3 className="display-6">🏢</h3>
                            <h5 className="card-title text-white-50">Departments</h5>
                            <h2 className="fw-bold mb-0">{stats.total_departments}</h2>
                        </div>
                    </div>
                </div>

                {/* Courses Card */}
                <div className="col-md-3">
                    <div className="card shadow text-center border-0 bg-warning text-dark h-100">
                        <div className="card-body d-flex flex-column justify-content-center py-4">
                            <h3 className="display-6">📚</h3>
                            <h5 className="card-title text-dark-50">Courses</h5>
                            <h2 className="fw-bold mb-0">{stats.total_courses}</h2>
                        </div>
                    </div>
                </div>

                {/* Average CGPA Card */}
                <div className="col-md-3">
                    <div className="card shadow text-center border-0 bg-danger text-white h-100">
                        <div className="card-body d-flex flex-column justify-content-center py-4">
                            <h3 className="display-6">⭐</h3>
                            <h5 className="card-title text-white-50">Average CGPA</h5>
                            <h2 className="fw-bold mb-0">{stats.average_cgpa}</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;