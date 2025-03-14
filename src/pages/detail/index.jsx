import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getStudentById } from "../../api/student";
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Container } from "react-bootstrap";

const Detail = () => {

    const { id } = useParams();

    console.log(id)

    const [detailStudent, setDetailStudent] = useState("");

    useEffect(() => {
        const featchApi = async () => {
            const reponse = await getStudentById(id);
            setDetailStudent(reponse);
        }

        featchApi();
    }, [])

    console.log(detailStudent)

    return (
        <>
            <Container style={{ marginTop: "20px", display: 'flex', justifyContent: 'center' }}>
                <Card style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={detailStudent.image} />
                    <Card.Body>
                        <Card.Title>
                            Name: {detailStudent.name}
                        </Card.Title>
                        <Card.Text>
                          Id: {detailStudent.id}
                        </Card.Text>
                        <Card.Text>
                          Class: {detailStudent.class}
                        </Card.Text>
                        <Card.Text>
                          Date of birth: {detailStudent.dateofbirth}
                        </Card.Text>
                        <Card.Text>
                          Feedback: {detailStudent.feedback}
                        </Card.Text>
                        <Card.Text>
                            Gender: {detailStudent.gender ? "Male" : "Femal"}
                        </Card.Text>
                    </Card.Body>
                </Card>
            </Container>
        </>
    )
}

export default Detail;