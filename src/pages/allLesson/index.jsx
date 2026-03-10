import { useEffect, useState } from "react";

import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom"
import Modal from 'react-bootstrap/Modal';
import { deleteproductById, getAllproducts } from "../../api/product";

const AllLessonScreen = () => {

    const [product, setProduct] = useState([])

    const navigate = useNavigate();

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);



    const featchApi = async () => {
        const reponse = await getAllproducts();
        console.log(reponse)

        const sortDesById = reponse.sort((a, b) => b.id - a.id);

        setProduct(sortDesById);
    }

    console.log(product)

    const navigateToDetail = (id) => {
        navigate(`/qe123123/lesson/${id}`)
    }

    const handleDelete = async (id) => {
        console.log(id)
        // Gọi API để xóa sản phẩm
        try {
            const confirmDelete = window.confirm("Bạn có chắc muốn xóa không")
            if (!confirmDelete) {
                return;
            }
            await deleteproductById(id);
            // Cập nhật lại danh sách sản phẩm sau khi xóa
            featchApi();
        } catch (error) {
            console.error("Error deleting product:", error);
        }
    }

    useEffect(() => {
        featchApi();
    }, [])


    return (
        <div style={{ marginTop: "20px" }}>
            <Container className="container" >
                {product.map((item) => (
                    <Card style={{ width: '18rem' }} key={item.id}>
                        <Card.Img
                            onClick={() => navigateToDetail(item.id)}
                            variant="top" src={item.lessonImage} style={{
                                height: '190px'
                            }} />
                        <Card.Body>
                            <Card.Title>
                                id: {item.id}
                            </Card.Title>
                            <Card.Title>
                                name: {item.lessonTitle}
                            </Card.Title>
                            <Card.Text>
                                level: {item.level}
                            </Card.Text>
                            <Card.Text>
                                Gender: {item.gender ? "Male" : "Femal"}
                            </Card.Text>
                            <Card.Text>
                                EstimatedTime: {item?.estimatedTime}
                            </Card.Text>
                            <Button
                                onClick={handleShow}
                                variant="primary">
                                Edit
                            </Button>
                            <Button
                                onClick={() => handleDelete(item.id)}
                                style={{
                                    marginLeft: "2px"
                                }} variant="danger">
                                Delete
                            </Button>
                        </Card.Body>
                    </Card>
                ))}
            </Container>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Modal heading</Modal.Title>
                </Modal.Header>
                <Modal.Body>Woohoo, you are reading this text in a modal!</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>

        </div >
    )
}

export default AllLessonScreen;