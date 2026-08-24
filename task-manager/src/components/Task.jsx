function Task({
    task,
    onDelete,
    onToggle,
    onEdit,
    editingId,
    editText,
    setEditText,
    onSave
}) {

    const isEditing = editingId === task.id;

    return (
        <div className="task">

            <input
                type="checkbox"
                checked={task.completed}
                onChange={onToggle}
            />

            {isEditing ? (

                <>
                    <input
                        type="text"
                        value={editText}
                        onChange={(e) =>
                            setEditText(e.target.value)
                        }
                    />

                    <button onClick={onSave}>
                        Save
                    </button>
                </>

            ) : (

                <>
                    <span
                        className={
                            task.completed
                                ? "completed"
                                : ""
                        }
                    >
                        {task.title}
                    </span>

                    <button onClick={onEdit}>
                        Edit
                    </button>

                    <button onClick={onDelete}>
                        Delete
                    </button>
                </>

            )}

        </div>
    );
}

export default Task;