import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Footer from "./components/Footer";

function App() {
    return (
        <div className="min-h-screen bg-slate-950 flex flex-col">
            <div className="flex-grow">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/movie/:id" element={<MovieDetails />} />
                </Routes>
            </div>
            <Footer />
        </div>
    );
}

export default App;