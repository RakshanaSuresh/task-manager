function TaskItem({
    task,
    editingId,
    editingTitle,
    setEditingTitle,
    startEditing,
    saveEdit,
    toggleTask,
    deleteTask
}) {

    const isEditing = editingId === task.id;

    return (

        <li>

            {isEditing ? (

                <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) =>
                        setEditingTitle(e.target.value)
                    }
                />

            ) : (

                <span
                    onClick={() =>
                        toggleTask(task)
                    }
                    style={{
                        textDecoration:
                            task.completed
                                ? "line-through"
                                : "none",
                        cursor: "pointer"
                    }}
                >
                    {task.title}
                </span>

            )}


            {isEditing ? (

                <button
                    type="button"
                    onClick={() =>
                        saveEdit(task.id)
                    }
                >
                    Save
                </button>

            ) : (

                <button
                    type="button"
                    onClick={() =>
                        startEditing(task)
                    }
                >
                    Edit
                </button>

            )}


            <button
                type="button"
                onClick={() =>
                    toggleTask(task)
                }
            >
                {task.completed
                    ? "Undo"
                    : "Complete"}
            </button>


            <button
                type="button"
                onClick={() =>
                    deleteTask(task.id)
                }
            >
                Delete
            </button>

        </li>
    );
}

export default TaskItem;