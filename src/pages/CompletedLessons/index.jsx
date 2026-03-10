import { useEffect, useState } from "react";

import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { useNavigate } from "react-router-dom"
import { getAllproducts } from "../../api/product";

const CompletedLessonsScreen = () => {

    const [product, setProduct] = useState([])

    const navigate = useNavigate();

    useEffect(() => {
        const featchApi = async () => {
            const reponse = await getAllproducts();
            console.log(reponse)
            // Logic lọc các phần tử có isCompleted khác false
            const notContaintIsComplete = reponse.filter(item => item.isCompleted !== true)
            // sort theo id giảm dần
            notContaintIsComplete.sort((a, b) => b.id - a.id);
            setProduct(notContaintIsComplete);
        }

        featchApi();
    }, [])

    console.log(product)

    const navigateToDetail = (id) => {
        navigate(`/qe123123/lesson/${id}`)
    }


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
                            <Button variant="primary" onClick={() => navigate(`/student/${item.id}`)}>Detail</Button>
                        </Card.Body>
                    </Card>
                ))}
            </Container>
        </div>
    )
}

export default CompletedLessonsScreen;