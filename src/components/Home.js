import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="home-container">
            <img src="/album/management.png" alt = "mine"/>
            <h1 className="app-title">Account Management</h1>
            <div className="nav-buttons">
                <Link to="/users">
                    <button className="nav-button">Users</button>
                </Link>
                <Link to="/create">
                    <button className="nav-button">Create User</button>
                </Link>
                <Link to="/upload">
                    <button className="nav-button">Upload CSV</button>
                </Link>
            </div>
        </div>
    )
}

export default Home;    