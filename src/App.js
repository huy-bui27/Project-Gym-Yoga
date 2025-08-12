import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './components/home/HomePage';
import AboutPage from './components/about/AboutPage';
import TrainersPage from './components/trainers/TrainersPage';
import ContactPage from './components/contact/ContactPage';
import ComingSoonPage from './components/coming-soon/ComingSoonPage';
import Header from './layouts/header/Header';
import Footer from "./layouts/footer/Footer";

function App() {
    return (
        <Router>
            <Header />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/trainers" element={<TrainersPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/coming-soon" element={<ComingSoonPage />} />
            </Routes>
            <Footer />
        </Router>
    );
}

export default App;
