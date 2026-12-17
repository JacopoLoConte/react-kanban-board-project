import { useContext } from "react";
import { AppContext } from "../App";
import { Container, Row, Col, Button, Image } from "react-bootstrap";

export default function LoginPage() {
    const { handleLogin } = useContext(AppContext)

    return (
        <>
            <Container className="d-flex flex-column align-items-center gap-3 my-5" >

                    <h1>Kanban Board</h1>
                    <h3 className="text-muted">Login to set up your personal tasks.</h3>

                        <Button variant="light" onClick={handleLogin} >
                            <Row className="d-flex align-items-center g-3 py-2">
                                <Col md={7} >
                                    <h4 className="text-muted">Log in with Google</h4>
                                </Col>
                                <Col md={5} >
                                    <Image src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" width="50"/>
                                </Col>
                            </Row>                         
                        </Button>
                        
            </Container>
        </>
    )
}