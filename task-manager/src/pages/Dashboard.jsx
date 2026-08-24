import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskControls from "../components/TaskControls";
import TaskList from "../components/TaskList";


function Dashboard() {

    // ==========================
    // STATE
    // ==========================

    const [tasks, setTasks] = useState([]);

    const [title, setTitle] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [editingTitle, setEditingTitle] = useState("");

    const [search, setSearch] = useState("");

    const [filter, setFilter] = useState("all");

    const [error, setError] = useState("");

    const [loading, setLoading] = useState(true);


    // ==========================
    // AUTH
    // ==========================

    const navigate = useNavigate();

    const {
        user,
        logout: authLogout
    } = useAuth();


    // ==========================
    // LOAD TASKS
    // ==========================

    async function fetchTasks() {

        try {

            setLoading(true);

            setError("");

            const response = await api.get("/tasks");

            setTasks(response.data);

        } catch (error) {

            console.error(
                "Failed to load tasks:",
                error
            );

            // Token invalid or expired
            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {

                authLogout();

                navigate("/login");

                return;
            }

            setError(
                error.response?.data?.message ||
                "Failed to load tasks"
            );

        } finally {

            setLoading(false);

        }
    }


    // ==========================
    // LOAD TASKS WHEN PAGE OPENS
    // ==========================

    useEffect(() => {

        fetchTasks();

    }, []);


    // ==========================
    // ADD TASK
    // ==========================

    async function addTask(e) {

        e.preventDefault();

        if (!title.trim()) {
            return;
        }

        try {

            setError("");

            const response = await api.post(
                "/tasks",
                {
                    title: title.trim()
                }
            );

            setTasks(prevTasks => [

                response.data,

                ...prevTasks

            ]);

            setTitle("");

        } catch (error) {

            console.error(
                "Failed to add task:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to add task"
            );
        }
    }


    // ==========================
    // TOGGLE TASK
    // ==========================

    async function toggleTask(task) {

        try {

            setError("");

            const response = await api.put(
                `/tasks/${task.id}`,
                {
                    completed: !task.completed
                }
            );

            setTasks(prevTasks =>

                prevTasks.map(t =>

                    t.id === task.id
                        ? response.data
                        : t

                )

            );

        } catch (error) {

            console.error(
                "Failed to update task:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to update task"
            );
        }
    }


    // ==========================
    // START EDITING
    // ==========================

    function startEditing(task) {

        setEditingId(task.id);

        setEditingTitle(task.title);
    }


    // ==========================
    // SAVE EDIT
    // ==========================

    async function saveEdit(id) {

        if (!editingTitle.trim()) {
            return;
        }

        try {

            setError("");

            const response = await api.put(
                `/tasks/${id}`,
                {
                    title: editingTitle.trim()
                }
            );

            setTasks(prevTasks =>

                prevTasks.map(task =>

                    task.id === id
                        ? response.data
                        : task

                )

            );

            setEditingId(null);

            setEditingTitle("");

        } catch (error) {

            console.error(
                "Failed to edit task:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to edit task"
            );
        }
    }


    // ==========================
    // DELETE TASK
    // ==========================

    async function deleteTask(id) {

        try {

            setError("");

            await api.delete(
                `/tasks/${id}`
            );

            setTasks(prevTasks =>

                prevTasks.filter(
                    task => task.id !== id
                )

            );

        } catch (error) {

            console.error(
                "Failed to delete task:",
                error
            );

            setError(
                error.response?.data?.message ||
                "Failed to delete task"
            );
        }
    }


    // ==========================
    // LOGOUT
    // ==========================

    function logout() {

        authLogout();

        navigate("/login");
    }


    // ==========================
    // SEARCH + FILTER
    // ==========================

    const filteredTasks = tasks.filter(task => {

        const totalTasks = tasks.length;

        const completedTasks = tasks.filter(
            task => task.completed
        ).length;

        const pendingTasks = tasks.filter(
            task => !task.completed
        ).length;

        const matchesSearch =
            task.title
                .toLowerCase()
                .includes(
                    search.toLowerCase()
                );


        const matchesFilter =
            filter === "all" ||

            (
                filter === "completed" &&
                task.completed
            ) ||

            (
                filter === "pending" &&
                !task.completed
            );


        return (
            matchesSearch &&
            matchesFilter
        );
    });


    // ==========================
    // STATISTICS
    // ==========================

    const totalTasks = tasks.length;

    const completedTasks =
        tasks.filter(
            task => task.completed
        ).length;

    const pendingTasks =
        tasks.filter(
            task => !task.completed
        ).length;


    // ==========================
    // UI
    // ==========================

    return (

        <div className="dashboard">


            {/* NAVBAR */}

            <Navbar
                user={user}
                logout={logout}
            />


            <main>

                <div className="task-stats">

                <div>
                    <strong>{totalTasks}</strong>
                    <span> Total</span>
                </div>

                <div>
                    <strong>{completedTasks}</strong>
                    <span> Completed</span>
                </div>

                <div>
                    <strong>{pendingTasks}</strong>
                    <span> Pending</span>
                </div>

            </div>

                {/* ADD TASK */}

                <TaskForm
                    title={title}
                    setTitle={setTitle}
                    addTask={addTask}
                />


                {/* SEARCH + FILTER */}

                <TaskControls
                    search={search}
                    setSearch={setSearch}
                    filter={filter}
                    setFilter={setFilter}
                />


                {/* STATISTICS */}

                <div className="task-stats">

                    <p>
                        Total: {totalTasks}
                    </p>

                    <p>
                        Completed: {completedTasks}
                    </p>

                    <p>
                        Pending: {pendingTasks}
                    </p>

                </div>


                {/* ERROR */}

                {error && (

                    <p className="error">
                        {error}
                    </p>

                )}


                {/* TASK LIST */}

                {loading ? (

                    <p>
                        Loading tasks...
                    </p>

                ) : (

                    <TaskList
                        tasks={filteredTasks}

                        editingId={editingId}

                        editingTitle={editingTitle}

                        setEditingTitle={
                            setEditingTitle
                        }

                        startEditing={
                            startEditing
                        }

                        saveEdit={
                            saveEdit
                        }

                        toggleTask={
                            toggleTask
                        }

                        deleteTask={
                            deleteTask
                        }
                    />

                )}


            </main>

        </div>
    );
}


export default Dashboard;