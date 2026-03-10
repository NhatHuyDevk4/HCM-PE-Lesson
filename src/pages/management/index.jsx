import { Container, Image } from "react-bootstrap";
import Table from 'react-bootstrap/Table';
import './style.css';
import { useEffect, useState } from "react";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';

import { Formik } from "formik"
import * as Yup from 'yup'
import { createproduct, deleteproductById, getAllproducts, updateproduct } from "../../api/product";

const Management = () => {
    const [lessons, setlessons] = useState([]);
    const [show, setShow] = useState(false);
    const [editingLesson, setEdititngLesson] = useState(null)
    const [formData, setFormData] = useState({
        lessonTitle: "",
        lessonImage: "",
        estimatedTime: "",
        level: "",
        isCompleted: false,
    });
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    useEffect(() => {
        const fetchApi = async () => {
            const response = await getAllproducts();

            setlessons(response);
        }
        fetchApi();
    }, []);

    console.log(lessons)

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        console.log(formData)
        e.preventDefault();
        try {
            if (editingLesson) {
                await updateproduct(editingLesson.id, formData);
                setlessons(lessons.map(item => (item.id === editingLesson ? { ...item, ...formData } : item)))
                window.location.reload(); // relaod lại trang
            } else {
                const newlesson = await createproduct(formData);
                setlessons([...lessons, newlesson]); // Cập nhật danh sách sinh viên
            }
            handleClose();
        } catch (error) {
            console.error("Error creating lesson:", error);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Bạn có chắc muốn xóa không")
        if (!confirmDelete) {
            return
        }
        try {
            await deleteproductById(id)
            setlessons(lessons.filter(lessons => lessons.id !== id))
        } catch (error) {
            console.error("Error creating lesson:", error);
        }
    }

    const validationShema = Yup.object().shape({
        lessonTitle: Yup.string().required("Name is required"),
        lessonImage: Yup.string().required("Image is required"),
        estimatedTime: Yup.number().required("Estimated Time is required").positive("Estimated Time must be a positive number").integer("Estimated Time must be an integer"),
        level: Yup.string().required("Level is required").oneOf(["N1", "N2", "N3", "N4", "N5"], "Invalid level"),
    })

    const handleEdit = (lesson) => {
        setEdititngLesson(lesson);
        setFormData(lesson ? lesson : { name: "", dateofbirth: "", gender: "", class: "", urlImage: "", feedback: "" });
        setShow(true);
    }

    return (
        <div style={{ marginTop: "20px" }}>
            <Container>
                <h3>lesson Management</h3>
                <Button variant="primary" onClick={handleShow}>
                    Create Lesson
                </Button>
                <Table striped bordered hover size="sm" className="mt-3">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Lesson</th>
                            <th>status</th>
                            <th>level</th>

                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lessons.map((item) => (
                            <tr key={item.id}>
                                <td>{item.id}</td>
                                <td className="nameImage">
                                    <div>{item.lessonTitle}</div>
                                    {item.lessonImage && <Image src={item.lessonImage} rounded />}
                                </td>
                                <td>{item.isCompleted ? "completed" : "non completed"}</td>
                                <td>{item.level}</td>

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
                    <Modal.Title>{editingLesson ? "Edit lesson" : "Create lesson"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Formik
                        validationSchema={validationShema}>
                        <Form onSubmit={handleSubmit}>
                            <Form.Group className="mb-3">
                                <Form.Label>lesson Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="lessonTitle"
                                    value={formData.lessonTitle}
                                    onChange={handleChange}
                                    required
                                />
                                <Form.Label>Lesson Image</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="lessonImage"
                                    value={formData.lessonImage}
                                    onChange={handleChange}
                                    required
                                />
                                <Form.Label>EstimatedTime</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="estimatedTime"
                                    value={formData.estimatedTime}
                                    onChange={handleChange}
                                    required
                                />
                                <Form.Label>level</Form.Label>
                                <Form.Select name="level" value={formData.level} onChange={handleChange} required>
                                    <option value="">Select level</option>
                                    <option value="N1">N1</option>
                                    <option value="N2">N2</option>
                                    <option value="N3">N3</option>
                                    <option value="N4">N4</option>
                                    <option value="N5">N5</option>
                                </Form.Select>
                                <Form.Check
                                    type="checkbox"
                                    label="Completed"
                                    name="isCompleted"
                                    checked={formData.isCompleted}
                                    onChange={(e) => setFormData({ ...formData, isCompleted: e.target.checked })}
                                />
                            </Form.Group>
                            <Modal.Footer>
                                <Button variant="secondary" onClick={handleClose}>Close</Button>
                                <Button variant="primary" type="submit">{editingLesson ? "Update" : "Create"}</Button>
                            </Modal.Footer>
                        </Form>
                    </Formik>
                </Modal.Body>
            </Modal>
        </div>
    );
};

export default Management;
