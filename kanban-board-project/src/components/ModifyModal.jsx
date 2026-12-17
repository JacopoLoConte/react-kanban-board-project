import { Button, Modal, Form } from "react-bootstrap"
import { useState, useContext } from "react";
import { AppContext } from "../App";

export default function ModifyModal({ task }) {
    const { handleModifyTask } = useContext(AppContext)
    const [show, setShow] = useState(false);
    const [text, setText] = useState(task.text)

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    function handleModal (taskId, newText, showSetter) {
        handleModifyTask(taskId, newText)
        showSetter(false)
    }

    return (
        <>
            <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleShow}
            >
                Modify
            </Button>
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                <Modal.Title>Modify Task</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Control
                        type="text"
                        aria-label="Modify task"
                        placeholder="What needs to be done?"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                    />
                </Modal.Body>
                <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
                <Button variant="primary" onClick={() => handleModal(task.id, text, setShow)}>
                    Modify Task
                </Button>
                </Modal.Footer>
            </Modal>
        
        </>
    )

}