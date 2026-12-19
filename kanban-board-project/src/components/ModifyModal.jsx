import { Button, Modal, Form } from "react-bootstrap"
import { useState, useContext } from "react";
import { AppContext } from "../App";


export default function ModifyModal({ task }) {
    const { handleModifyTask, handleUpdateTaskStatus, today, date, setDate } = useContext(AppContext)
    const [show, setShow] = useState(false)
    const [text, setText] = useState(task.text)
    const [status, setStatus] = useState(task.status)
    
    const handleClose = () => {
        setShow(false)
        setDate(today)
    };
    const handleShow = () => {
        setDate(today)
        setShow(true)
    };

    function handleModal (taskId, newText, newDate, newStatus, showSetter) {
        handleModifyTask(taskId, newText, newDate)
        handleUpdateTaskStatus(taskId, newStatus)
        showSetter(false)
    }

    const isDisabled = date === today ? true : false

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
                <Modal.Header closeButton >
                <Modal.Title>Modify Task</Modal.Title>
                
                </Modal.Header>
                <Modal.Body >
                    {task.status === "expired" && <p className="text-danger">The current task is expired, please select a new expiration date first.</p>}
                    <Form id="modifyForm" className="d-flex flex-column gap-2">
                        <Form.Control
                            type="text"
                            aria-label="Modify task"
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
                        <h5>Where would you like to move the task to?</h5>
                        <Form.Select aria-label="Task status" onChange={e => setStatus(e.target.value)} >

                            <option value="to-do">To do</option>
                            <option value="in-progress">In progress</option>
                            <option value="done">Done</option>
                        </Form.Select>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                    Close
                </Button>
                <Button variant="primary" form="modifyForm" onClick={() => handleModal(task.id, text, date, status, setShow)}>
                    Modify Task
                </Button>
                </Modal.Footer>
            </Modal>
        
        </>
    )

}

// New modal component

/*

<Modal show={show} onHide={handleClose}>
    <Modal.Header closeButton >
    <Modal.Title>Modify Task</Modal.Title>
    
    </Modal.Header>
    <Modal.Body className="d-flex flex-column gap-2">
        {task.status === "expired" && <p className="text-danger">The current task is expired, please select a new expiration date first.</p>}
        <Form id="modifyForm">
            <Form.Control
                type="text"
                aria-label="Modify task"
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
            <h5>Where would you like to move the task to?</h5>
            <Form.Select aria-label="Task status">
                <option>What is the status of your current task?</option>
                <option value="to-do">To do</option>
                <option value="in-progress">In progress</option>
                <option value="done">Done</option>
            </Form.Select>
        </Form>
    </Modal.Body>
    <Modal.Footer>
    <Button variant="secondary" onClick={handleClose}>
        Close
    </Button>
    <Button variant="primary" form="modifyForm" onClick={() => handleModal(task.id, text, setShow)}>
        Modify Task
    </Button>
    </Modal.Footer>
</Modal>

*/


// Older modal component, to be inserted after the modal toggle button:

/*

<Modal show={show} onHide={handleClose}>
    <Modal.Header closeButton >
    <Modal.Title>Modify Task</Modal.Title>
    
    </Modal.Header>
    <Modal.Body className="d-flex flex-column gap-2">
        {task.status === "expired" && <p className="text-danger">The current task is expired, please select a new expiration date first.</p>}
        <Form.Control
            type="text"
            aria-label="Modify task"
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
        <h5>Where would you like to move the task to?</h5>
        <StatusBtn
            status="to-do"
            updaterFunc={handleUpdateTaskStatus}
            taskId={task.id}
            disabled={isDisabled}
        />
        <StatusBtn
            status="in-progress"
            updaterFunc={handleUpdateTaskStatus}
            taskId={task.id}
            disabled={isDisabled}
        />
        <StatusBtn
            status="done"
            updaterFunc={handleUpdateTaskStatus}
            taskId={task.id}
            disabled={isDisabled}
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

*/