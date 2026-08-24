function TaskControls({
    search,
    setSearch,
    filter,
    setFilter
}) {

    return (

        <div className="task-controls">

            {/* Search */}

            <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />


            {/* All */}

            <button
                type="button"
                onClick={() =>
                    setFilter("all")
                }
            >
                All
            </button>


            {/* Pending */}

            <button
                type="button"
                onClick={() =>
                    setFilter("pending")
                }
            >
                Pending
            </button>


            {/* Completed */}

            <button
                type="button"
                onClick={() =>
                    setFilter("completed")
                }
            >
                Completed
            </button>

        </div>

    );
}

export default TaskControls;