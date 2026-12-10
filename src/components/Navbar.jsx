import { Link } from "react-router-dom";

const Navbar = () => {
    return <header className="navbar">
        <div className="logo">
            <Link to="/">🐶 Fetch!</Link>
        </div>
        <nav>
            <ul className="nav-links">
                <li><Link to="/">Home</Link></li>
                <li><Link to="/breeds">Breeds</Link></li>
                <li><Link to="/contact">Contact</Link></li>
            </ul>
        </nav>
    </header>
}

export { Navbar }