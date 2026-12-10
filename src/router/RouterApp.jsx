import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Home } from "../views/Home";
import { Breeds } from "../views/Breeds";
import { Contact } from "../views/Contact";

const RouterApp = () => {
    return <BrowserRouter>
        <Navbar />
        <main className="container">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/breeds" element={<Breeds />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<h2>404 - Page not found :(</h2>} />
            </Routes>
        </main>
        <Footer />
    </BrowserRouter>
}

export { RouterApp }