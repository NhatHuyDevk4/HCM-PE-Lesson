import { useEffect, useState } from "react";
import { getAllStudents } from "../../api/student";
import Container from 'react-bootstrap/Container';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {useNavigate} from "react-router-dom"
import './style.css'

const Home = () => {

    const [students, setStudent] = useState([])

    const navigate = useNavigate();

    useEffect(() => {
        const featchApi = async () => {
            const reponse = await getAllStudents();
            setStudent(reponse);
        }

        featchApi();
    }, [])

    console.log(students.class)

    return (
        <div style={{ marginTop: "20px" }}>
            <Container className="container" >
                {students.map((item) => (
                    <Card style={{ width: '18rem' }} key={item.id}>
                        <Card.Img variant="top" src={item.image} style={{
                            height: '190px'
                        }} />
                        <Card.Body>
                            <Card.Title>
                                id: {item.id}
                            </Card.Title>
                            <Card.Title>
                                name: {item.name}
                            </Card.Title>
                            <Card.Text>
                                date of birth: {item.dateofbirth}
                            </Card.Text>
                            <Card.Text>
                                Gender: {students.gender ? "Male" : "Femal"}
                            </Card.Text>
                            <Card.Text>
                                Class: {students?.class}
                            </Card.Text>
                            <Button variant="primary" onClick={() => navigate(`/student/${item.id}`)}>Detail</Button>
                        </Card.Body>
                    </Card>
                ))}
            </Container>
        </div>
    )
}

export default Home;