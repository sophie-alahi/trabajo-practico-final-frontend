import { Link } from "react-router-dom"

const Footer = () => {
    return <footer className="footer">
        <div>
            <h3>Useful links</h3>
            <nav>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/breeds">Breeds</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                </ul>
            </nav>
        </div>
        <p>Fetch!&copy;. Powered by Sophie Alahí 2026.</p>
    </footer>
}

export { Footer }