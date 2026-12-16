import React from "react";
import { Button, Form, InputGroup } from "react-bootstrap";

export default function TaskForm({ onAddTask }) {
    const [text, setText] = React.useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!text.trim()) return;
        onAddTask(text);
        setText("");
    }

    return (
        <Form onSubmit={handleSubmit}>
            <InputGroup>
                <Form.Control
                    type="text"
                    aria-label="New task"
                    placeholder="What needs to be done?"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Button type="submit" variant="primary" disabled={!text.trim()}>
                    Add task
                </Button>
            </InputGroup>
        </Form>
    )
}