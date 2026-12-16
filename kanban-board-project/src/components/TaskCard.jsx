import React from "react";
import { AppContext } from "../App";
import { Badge, Button, Card, Image } from "react-bootstrap";
import binIcon from "../assets/bin-svgrepo-com.svg";

export default function TaskCard({ task }) {
    const { handleUpdateTaskStatus, handleDeleteTask } = React.useContext(AppContext);
        
    // Function that returns a personalised formatted date
    const handleFormatDate = (timestamp) => {
        if (!timestamp) return "";

        const date = timestamp.toDate();
        return date.toLocaleString("en-GB", {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const statusDetails = {
        "to-do": { label: "To do", variant: "primary" },
        "in-progress": { label: "In progress", variant: "warning" },
        done: { label: "Done", variant: "success" },
    }[task.status] || { label: task.status, variant: "secondary" };

    return (
        <Card className="task-card border-0 shadow-sm">
            <Card.Body className="p-3">
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                    <Badge className={`bg-${statusDetails.variant}-subtle text-${statusDetails.variant}-emphasis`}>
                        {statusDetails.label}
                    </Badge>
                    <small className="text-body-secondary text-end">
                        {handleFormatDate(task.createdAt)}
                    </small>
                </div>
                <Card.Text className="text-break mb-0">{task.text}</Card.Text>

                <div className="task-actions d-flex flex-wrap align-items-center justify-content-between gap-2 mt-3 pt-3 border-top">
                    <div className="move-actions d-flex flex-wrap gap-2">
                        {task.status !== "to-do" && (
                            <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() =>
                                    handleUpdateTaskStatus(task.id, "to-do")
                                }
                            >
                                To Do
                            </Button>
                        )}

                        {task.status !== "in-progress" && (
                            <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() =>
                                    handleUpdateTaskStatus(task.id, "in-progress")
                                }
                            >
                                In Progress
                            </Button>
                        )}

                        {task.status !== "done" && (
                            <Button
                                variant="outline-secondary"
                                size="sm"
                                onClick={() =>
                                    handleUpdateTaskStatus(task.id, "done")
                                }
                            >
                                Done
                            </Button>
                        )}
                    </div>

                    <Button
                        variant="danger"
                        size="sm"
                        aria-label={`Delete task: ${task.text}`}
                        onClick={() => handleDeleteTask(task.id)}
                    
                    >
                        <Image src={binIcon} alt="" className="delete-icon" width="25"/>
                    </Button>
                </div>
            </Card.Body>
        </Card>
    );
}





/*import React from 'react';
import { AppContext } from '../App';
import binIcon from '../assets/bin-svgrepo-com.svg';

export default function TaskCard({ task }) {
    const { handleUpdateTaskStatus, handleDeleteTask } = React.useContext(AppContext);
    
    const handleFormatDate = (timestamp) => {
        if(!timestamp) return "";
        const date = timestamp.toDate();
        return date.toLocaleString("en-GB", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
    }

    return (
        <>
            <div className="task-card">
                <div className="task-detail">
                    <p>{task.text}</p>
                    <span className="task-date">{handleFormatDate(task.createdAt)}</span>
                </div>
                <div className="task-actions">
                    <div className="move-actions">
                        {task.status !== "to-do" && (
                            <button onClick={() => handleUpdateTaskStatus(task.id, "to-do")}>To Do</button>
                        )}
                        {task.status !== "in-progress" && (
                            <button onClick={() => handleUpdateTaskStatus(task.id, "in-progress")}>In Progress</button>
                        )}
                        {task.status !== "done" && (
                            <button onClick={() => handleUpdateTaskStatus(task.id, "done")}>Done</button>
                        )}
                    </div>
                    <button onClick={() => handleDeleteTask(task.id)}>
                        <img className="delete-icon" src={binIcon} alt="Delete" />
                    </button>
                </div>
            </div>
        </>
    )


}*/