import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './components/About';
import Login from './components/Login';

const App = () => {
    return (
       <BrowserRouter>
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
       </Routes>
       </BrowserRouter>
    )
}

export default App
