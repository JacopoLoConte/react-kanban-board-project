import React from "react";
import TaskCard from "./TaskCard";
import { AppContext } from "../App";
import { Badge } from "react-bootstrap";

export default function Columns({ title, statusClass }) {
    const { tasks } = React.useContext(AppContext);

    // filtro per selezionare solo le tasks che hanno lo status che corrisponde alla classe della colonna
    const filteredTasks = tasks?.filter(task => task.status === statusClass)

    // AI coded solution that applies a class based on the current statusClass. Similar to the clsx library.
    const accent = {
        "to-do": "primary",
        "in-progress": "warning",
        "done": "success",
        "expired": "secondary"
    }[statusClass];

    return (
        <section
            className={`list ${statusClass} h-100 bg-white border border-top border-4 border-${accent} rounded-3 shadow-sm p-3 p-lg-4`}
            aria-labelledby={`column-${statusClass}`}
        >
            <div className="list-header d-flex justify-content-between align-items-center pb-2 border-bottom">
                <h2 id={`column-${statusClass}`} className="h5 fw-bold ">{title}</h2>
                <Badge className="bg-light text-dark border rounded-pill">
                    {filteredTasks.length}
                </Badge>
            </div>
            <div className="d-flex flex-column gap-3 pt-3">
                {filteredTasks.length > 0 ? (
                    filteredTasks.map(task => (
                        <TaskCard key={task.id} task={task} />
                    ))
                ) : (
                    <p className="text-body-secondary text-center border rounded-3 p-3 mb-0">
                        No tasks yet
                    </p>
                )}
            </div>
        </section>
    )
}