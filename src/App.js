// App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

import './App.css';
import Home from './Pages/Home';
import About from './Pages/About';
import Services from './Pages/Services';
import ServiceDetail from './Pages/ServiceDetail';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/services" element={<Services />} />
            <Route path="/serviceDetail" element={<ServiceDetail/>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;