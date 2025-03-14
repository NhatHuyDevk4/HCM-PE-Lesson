import { Container, Image } from "react-bootstrap";
import Table from 'react-bootstrap/Table';
import './style.css';
import { useEffect, useState } from "react";
import { getAllStudents, createStudent, deleteStudentById, updateStudent } from "../../api/student";
import { useNavigate } from "react-router-dom";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

import { Formik } from "formik"
import * as Yup from 'yup'

const Management = () => {
    const [students, setStudents] = useState([]);
    const [show, setShow] = useState(false);
    const [editingStudent, setEdititngStudent] = useState(null)
    const [formData, setFormData] = useState({
        name: "",
        dateofbirth: "",
        gender: "",
        class: "",
        image: "",
        feedback: ""
    });
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getAllStudents();
            setStudents(response);
        }
        fetchApi();
    }, []);

    console.log(students)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        console.log(formData)
        e.preventDefault();
        try {
            if (editingStudent) {
                await updateStudent(editingStudent.id, formData);
                setStudents(students.map(item => (item.id === editingStudent ? { ...item, ...formData } : item)))
                window.location.reload(); // relaod lại trang
            } else {
                const newStudent = await createStudent(formData);
                setStudents([...students, newStudent]); // Cập nhật danh sách sinh viên
            }
            handleClose();
        } catch (error) {
            console.error("Error creating student:", error);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc muốn xóa không")
        if (!confirmDelete) {
            return
        }
        try {
            await deleteStudentById(id)
            setStudents(students.filter(students => students.id !== id))
        } catch (error) {
            console.error("Error creating student:", error);
        }
    }

    const validationShema = Yup.object().shape({
        name: Yup.string().required("Name is required"),
        dateofbirth: Yup.string().required("Date of birth is required"),
        gender: Yup.string().required("Gender is required"),
        class: Yup.string().required("Class is required"),
        urlImage: Yup.string().required("Invalid Url format"),
    })

    const handleEdit = (student) => {
        setEdititngStudent(student);
        setFormData(student ? student : { name: "", dateofbirth: "", gender: "", class: "", urlImage: "", feedback: "" });
        setShow(true);
    }

    return (
        <div style={{ marginTop: "20px" }}>
            <Container>
                <h3>Student Management</h3>
                <Button variant="primary" onClick={handleShow}>
                    Create Student
                </Button>
                <Table striped bordered hover size="sm" className="mt-3">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Date of Birth</th>
                            <th>Gender</th>
                            <th>Class</th>
                            <th>Feedback</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {students.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td className="nameImage">
                                    <div>{item.name}</div>
                                    {item.image && <Image src={item.image} rounded />}
                                </td>
                                <td>{item.dateofbirth}</td>
                                <td>{item.gender ? "Male" : "Female"}</td>
                                <td>{item.class}</td>
                                <td>{item.feedback}</td>
                                <td>
                                    <Button variant="danger" onClick={() => handleDelete(item.id)}>Delete</Button>
                                    <Button variant="warning" onClick={() => handleEdit(item)}>Edit</Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            </Container>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{editingStudent ? "Edit Student" : "Create Student"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Formik
                        validationSchema={validationShema}>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>Student Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />

                                <Form.Label>Date of Birth</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="dateofbirth"
                                    value={formData.dateofbirth}
                                    onChange={handleChange}
                                    required
                                />

                                <Form.Label>Image url</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="image"
                                    value={formData.imageUrl}
                                    onChange={handleChange}
                                    required
                                />

                                <Form.Label>Gender</Form.Label>
                                <Form.Select name="gender" value={formData.gender} onChange={handleChange} required>
                                    <option value="">Select Gender</option>
                                    <option value="true">Male</option>
                                    <option value="false">Female</option>
                                </Form.Select>

                                <Form.Label>Class</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="class"
                                    value={formData.class}
                                    onChange={handleChange}
                                    required
                                />

                                <Form.Label>Feedback</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="feedback"
                                    value={formData.feedback}
                                    onChange={handleChange}
                                />
                            </Form.Group>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={handleClose}>Close</Button>
                                <Button variant="primary" type="submit">{editingStudent ? "Update" : "Create"}</Button>
                            </Modal.Footer>
                        </Form>
                    </Formik>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default Management;
