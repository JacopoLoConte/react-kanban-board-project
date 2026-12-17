import { Button, Image, Modal } from "react-bootstrap"
import { useContext, useState } from "react"
import { AppContext } from "../App"
import binIcon from "../assets/bin-svgrepo-com.svg";


export default function DeleteBtn({ task }) {
    const { handleDeleteTask } = useContext(AppContext)
    const [show, setShow] = useState(false);

    const handleDelete = () => {
        handleDeleteTask(task.id)
        setShow(false)
    };

    const handleClose = () => setShow(false)
    const handleShow = () => setShow(true);

    return (
        <>
            <Button
                variant="danger"
                size="sm"
                aria-label={`Delete task: ${task.text}`}
                onClick={handleShow}
                >
                <Image src={binIcon} alt="" className="delete-icon" width="25"/>
            </Button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                <Modal.Title>Warning!</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    Are you sure you want to delete this task?
                </Modal.Body>
                <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Back
                </Button>
                <Button variant="primary" onClick={handleDelete}>
                    Delete Task
                </Button>
                </Modal.Footer>
            </Modal>
        </>
    )
}

