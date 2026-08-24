function Navbar({ user, logout }) {

    return (

        <header className="navbar">

            <div>

                <h1>Task Manager</h1>

                {user && (
                    <p>
                        Welcome, {user.name}
                    </p>
                )}

            </div>

            <button onClick={logout}>
                Logout
            </button>

        </header>
    );
}

export default Navbar;