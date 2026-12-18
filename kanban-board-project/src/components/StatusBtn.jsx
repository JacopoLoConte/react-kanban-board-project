import { Button } from "react-bootstrap";

export default function StatusBtn ({ status, updaterFunc, taskId, disabled }) {
    const statusDetails = {
        "to-do": { label: "To do", variant: "primary" },
        "in-progress": { label: "In progress", variant: "warning" },
        "done": { label: "Done", variant: "success" },
        "expired": { label: "Expired", variant: "secondary" }
    }[status]
    return (
        <>
            <Button
                variant={`outline-${statusDetails.variant}`}
                size="sm"
                onClick={() =>
                    updaterFunc(taskId, status)
                }
                disabled={disabled ? true : false}
                >
                {statusDetails.label}
                
            </Button>
        </>

    ) 
}