import TaskItem from "./TaskItem";

function TaskList({
    tasks,
    editingId,
    editingTitle,
    setEditingTitle,
    startEditing,
    saveEdit,
    toggleTask,
    deleteTask
}) {

    if (tasks.length === 0) {

        return (
            <p>
                No tasks found.
            </p>
        );
    }

    return (

        <ul>

            {tasks.map(task => (

                <TaskItem
                    key={task.id}
                    task={task}
                    editingId={editingId}
                    editingTitle={editingTitle}
                    setEditingTitle={setEditingTitle}
                    startEditing={startEditing}
                    saveEdit={saveEdit}
                    toggleTask={toggleTask}
                    deleteTask={deleteTask}
                />

            ))}

        </ul>
    );
}

export default TaskList;