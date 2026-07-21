import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import api from "../api/axios";

function EditStudent() {
    const { id } = useParams();
    const navigate = useNavigate();

    // User details fields
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [phone, setPhone] = useState("");
    
    // Student details fields
    const [dob, setDob] = useState("");
    const [gender, setGender] = useState("Male");
    const [cgpa, setCgpa] = useState("");
    const [photo, setPhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState("");
    const [departmentId, setDepartmentId] = useState("");
    const [selectedCourses, setSelectedCourses] = useState([]);

    // Data lists for selection
    const [departments, setDepartments] = useState([]);
    const [courses, setCourses] = useState([]);
    
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                // Fetch student details, departments, and courses
                const [studentRes, deptRes, courseRes] = await Promise.all([
                    api.get(`students/${id}/`),
                    api.get("departments/"),
                    api.get("courses/")
                ]);

                const studentData = studentRes.data;
                
                // Populate forms
                setUsername(studentData.user.username);
                setEmail(studentData.user.email);
                setFirstName(studentData.user.first_name);
                setLastName(studentData.user.last_name);
                setPhone(studentData.user.phone || "");
                
                setDob(studentData.dob);
                setGender(studentData.gender);
                setCgpa(studentData.cgpa);
                setDepartmentId(studentData.department?.id || "");
                setSelectedCourses(studentData.courses.map(c => c.id));
                if (studentData.photo) {
                    setPhotoPreview(`http://127.0.0.1:8000${studentData.photo}`);
                }

                setDepartments(deptRes.data.results || deptRes.data);
                setCourses(courseRes.data.results || courseRes.data);
            } catch (err) {
                console.error("Error loading data:", err);
                setError("Failed to load details or lists");
            } finally {
                setLoading(false);
            }
        };

        fetchAllData();
    }, [id]);

    const handleCourseChange = (courseId) => {
        if (selectedCourses.includes(courseId)) {
            setSelectedCourses(selectedCourses.filter(id => id !== courseId));
        } else {
            setSelectedCourses([...selectedCourses, courseId]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!username || !email || !firstName || !lastName || !dob || !departmentId) {
            setError("Please fill in all required fields.");
            return;
        }

        setSaving(true);
        const formData = new FormData();
        
        // Nested User parameters
        formData.append("user.username", username);
        formData.append("user.email", email);
        formData.append("user.first_name", firstName);
        formData.append("user.last_name", lastName);
        formData.append("user.phone", phone);

        // Student parameters
        formData.append("dob", dob);
        formData.append("gender", gender);
        formData.append("cgpa", cgpa);
        formData.append("department", departmentId);
        
        // Photo upload (only upload if a new photo file was chosen)
        if (photo) {
            formData.append("photo", photo);
        }

        // Add multiple courses
        selectedCourses.forEach(courseId => {
            formData.append("courses", courseId);
        });

        try {
            await api.put(`students/${id}/`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                }
            });
            alert("Student Updated Successfully!");
            navigate(`/students/${id}`);
        } catch (err) {
            console.error("Error updating student:", err);
            setError(err.response?.data ? JSON.stringify(err.response.data) : "Failed to update student.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="text-center mt-5"><h3>Loading Details...</h3></div>;

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>✏️ Edit Student Profile</h2>
                <Link to={`/students/${id}`} className="btn btn-secondary">Cancel</Link>
            </div>

            {error && <div className="alert alert-danger shadow">{error}</div>}

            <form onSubmit={handleSubmit} className="card shadow p-4 mb-5">
                <h4 className="mb-3 text-primary">User Account Details</h4>
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Username *</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={username} 
                            onChange={e => setUsername(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Email Address *</label>
                        <input 
                            type="email" 
                            className="form-control" 
                            value={email} 
                            onChange={e => setEmail(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Phone Number</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={phone} 
                            onChange={e => setPhone(e.target.value)} 
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">First Name *</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={firstName} 
                            onChange={e => setFirstName(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Last Name *</label>
                        <input 
                            type="text" 
                            className="form-control" 
                            value={lastName} 
                            onChange={e => setLastName(e.target.value)} 
                            required
                        />
                    </div>
                </div>

                <h4 className="mb-3 text-primary">Student Profile Information</h4>
                <div className="row g-3 mb-4">
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Date of Birth *</label>
                        <input 
                            type="date" 
                            className="form-control" 
                            value={dob} 
                            onChange={e => setDob(e.target.value)} 
                            required
                        />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">Gender *</label>
                        <select className="form-select" value={gender} onChange={e => setGender(e.target.value)}>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label fw-semibold">CGPA</label>
                        <input 
                            type="number" 
                            step="0.01" 
                            min="0" 
                            max="10" 
                            className="form-control" 
                            value={cgpa} 
                            onChange={e => setCgpa(e.target.value)} 
                        />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Department *</label>
                        <select 
                            className="form-select" 
                            value={departmentId} 
                            onChange={e => setDepartmentId(e.target.value)}
                            required
                        >
                            <option value="">-- Select Department --</option>
                            {departments.map(dept => (
                                <option key={dept.id} value={dept.id}>{dept.name}</option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-6">
                        <label className="form-label fw-semibold">Change Profile Photo</label>
                        <input 
                            type="file" 
                            className="form-control mb-2" 
                            onChange={e => setPhoto(e.target.files[0])} 
                            accept="image/*"
                        />
                        {photoPreview && (
                            <div>
                                <span className="text-muted d-block small mb-1">Current Photo:</span>
                                <img src={photoPreview} alt="student" className="img-thumbnail" width="100" />
                            </div>
                        )}
                    </div>
                </div>

                <h4 className="mb-3 text-primary">Courses Enrolled</h4>
                <div className="row mb-4">
                    <div className="col-12">
                        <label className="form-label fw-semibold mb-2">Select Courses:</label>
                        {courses.length === 0 ? (
                            <p className="text-muted">No courses available.</p>
                        ) : (
                            <div className="d-flex flex-wrap gap-3">
                                {courses.map(course => (
                                    <div key={course.id} className="form-check border p-2 px-3 rounded bg-light">
                                        <input 
                                            className="form-check-input ms-0 me-2" 
                                            type="checkbox" 
                                            id={`course-${course.id}`}
                                            checked={selectedCourses.includes(course.id)}
                                            onChange={() => handleCourseChange(course.id)}
                                        />
                                        <label className="form-check-label" htmlFor={`course-${course.id}`}>
                                            <strong>{course.code}</strong> - {course.name} ({course.credits} Cr)
                                        </label>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                <div className="col-12 mt-4">
                    <button type="submit" className="btn btn-warning btn-lg px-5" disabled={saving}>
                        {saving ? "Saving Changes..." : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditStudent;