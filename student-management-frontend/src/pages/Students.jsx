import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

function Students() {

    const [students, setStudents] = useState([]);

    const [loading, setLoading] = useState(true);

    const [search, setSearch] = useState("");

    const [page, setPage] = useState(1);

    const [next, setNext] = useState(null);

    const [previous, setPrevious] = useState(null);

    useEffect(() => {

        loadStudents();

    }, [page, search]);

    const loadStudents = async () => {

        try {

            setLoading(true);

            const response = await api.get(

                `/students/?page=${page}&search=${search}`

            );

            setStudents(response.data.results);

            setNext(response.data.next);

            setPrevious(response.data.previous);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const deleteStudent = async (id) => {

        if (!window.confirm("Delete Student?"))

            return;

        try {

            await api.delete(`/students/${id}/`);

            loadStudents();

        }

        catch (error) {

            alert("Delete Failed");

        }

    };

    if (loading)

        return <h3>Loading...</h3>;

    return (

        <div>

            <div className="d-flex justify-content-between mb-3">

                <h2>

                    Students

                </h2>

                <Link

                    to="/students/add"

                    className="btn btn-primary"

                >

                    Add Student

                </Link>

            </div>

            <div className="mb-3">

                <input

                    type="text"

                    className="form-control"

                    placeholder="Search Student..."

                    value={search}

                    onChange={(e) => {

                        setSearch(e.target.value);

                        setPage(1);

                    }}

                />

            </div>

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>ID</th>

                        <th>Name</th>

                        <th>Email</th>

                        <th>Department</th>

                        <th>CGPA</th>

                        <th>Role</th>

                        <th>Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {

                        students.map((student) => (

                            <tr key={student.id}>

                                <td>{student.id}</td>

                                <td>

                                    {student.user.first_name}{" "}

                                    {student.user.last_name}

                                </td>

                                <td>

                                    {student.user.email}

                                </td>

                                <td>

                                    {student.department.name}

                                </td>

                                <td>

                                    {student.cgpa}

                                </td>

                                <td>

                                    {student.user.role}

                                </td>

                                <td>

                                    <Link

                                        to={`/students/${student.id}`}

                                        className="btn btn-success btn-sm me-2"

                                    >

                                        View

                                    </Link>

                                    <Link

                                        to={`/students/edit/${student.id}`}

                                        className="btn btn-warning btn-sm me-2"

                                    >

                                        Edit

                                    </Link>

                                    <button

                                        className="btn btn-danger btn-sm"

                                        onClick={() =>

                                            deleteStudent(student.id)

                                        }

                                    >

                                        Delete

                                    </button>

                                </td>

                            </tr>

                        ))

                    }

                </tbody>

            </table>

            <div className="d-flex justify-content-between">

                <button

                    className="btn btn-secondary"

                    disabled={!previous}

                    onClick={() =>

                        setPage(page - 1)

                    }

                >

                    Previous

                </button>

                <h5>

                    Page {page}

                </h5>

                <button

                    className="btn btn-secondary"

                    disabled={!next}

                    onClick={() =>

                        setPage(page + 1)

                    }

                >

                    Next

                </button>

            </div>

        </div>

    );

}

export default Students;