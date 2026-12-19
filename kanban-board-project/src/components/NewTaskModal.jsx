import { useContext, useState } from "react";
import { Button, Form, Modal } from "react-bootstrap";
import { AppContext } from "../App";


export default function NewTaskModal () {
    const { handleAddTask, today, date, setDate } = useContext(AppContext)
    
    
    const [text, setText] = useState("");
    const [show, setShow] = useState(false);

    const handleClose = () => {
        setShow(false)
        setDate(today)
    };
    const handleShow = () => {
        setDate(today)
        setShow(true)
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();
        if(!date || date < today) {
            console.error('Invalid date format')
            return
        }
        if(!text.trim()) return;
        handleAddTask(text, date);
        setText("");
        setDate(today)
        setShow(false)
    }



    return (
        <>
        <Button variant="outline-primary" onClick={handleShow}>
            +
        </Button>

        <Modal show={show} onHide={handleClose}>
            <Modal.Header closeButton>
            <Modal.Title>Add task</Modal.Title>
            </Modal.Header>
            <Modal.Body className="d-flex flex-column gap-2">
                <Form.Control
                    type="text"
                    aria-label="New task"
                    placeholder="What needs to be done?"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Form.Control
                    type="date"
                    aria-label="New expiration date"
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
            </Modal.Body>
            <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
                Close
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
                Add Task
            </Button>
            </Modal.Footer>
        </Modal>
        </>
    );
}