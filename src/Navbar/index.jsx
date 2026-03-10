import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

const NavbarLayout = () => {

    return (
        <>
            <Navbar bg="dark" data-bs-theme="dark">
                <Container>
                    <Nav className="me-auto">
                        <Nav.Link href="/">Home</Nav.Link>
                        <Nav.Link href="/qe123123/all-lessons">All Lessons</Nav.Link>
                        <Nav.Link href="/qe123123/completed-lesson">Completed Lessons</Nav.Link>
                        <Nav.Link href="/add">Add</Nav.Link>
                        {/* <Nav.Link href="/management">Management</Nav.Link> */}
                    </Nav>
                </Container>
            </Navbar>
        </>
    )
}

export default NavbarLayout