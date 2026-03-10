import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container } from "react-bootstrap";
import { getproductById } from "../../api/product";

const Detail = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    console.log(id)

    const [lesson, setLesson] = useState("");

    useEffect(() => {
        const featchApi = async () => {
            const reponse = await getproductById(id);
            setLesson(reponse);
        }

        featchApi();
    }, [])


    const navigateToDetail = (id) => {
        navigate(`/lesson/${id}`)
    }

    const formatEstimatedTime = (estimatedTime) => {
        // formatted with comma separator for thousands
        return estimatedTime?.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",") + " minutes";
    }


    return (
        <div className="container mt-5">
            <Button variant="primary" onClick={() => navigate("/")}>
                Back
            </Button>
            <Container style={{ marginTop: "20px", display: 'flex', justifyContent: 'center' }}>

                <Card style={{ width: '18rem' }}>
                    <Card.Img
                        onClick={() => navigateToDetail(lesson.id)}
                        variant="top" src={lesson.lessonImage} style={{
                            height: '190px'
                        }} />
                    <Card.Body>
                        <Card.Title>
                            id: {lesson.id}
                        </Card.Title>
                        <Card.Title>
                            name: {lesson.lessonTitle}
                        </Card.Title>
                        <Card.Text>
                            level: {lesson.level}
                        </Card.Text>
                        <Card.Text>
                            Gender: {lesson.gender ? "Male" : "Femal"}
                        </Card.Text>
                        <Card.Text>
                            EstimatedTime: {formatEstimatedTime(lesson.estimatedTime)}
                        </Card.Text>

                    </Card.Body>
                </Card>
            </Container>
        </div>
    )
}

export default Detail;