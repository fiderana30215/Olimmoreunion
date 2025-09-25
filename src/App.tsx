import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import { ToastContainer } from 'react-toastify';
import PropertyPages from './pages/PropetyPages';
import Hero from './components/Hero';
import AdminLogin from './pages/AdminLogin';
import { ProtectedRoute } from './components/ProtectedRoute';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';
import AdminMessages from './pages/AdminMessages';

function App() {
  return (
    <Router>
      <ToastContainer />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Hero />
        <main className="flex-grow">
            <Routes>
              <Route path="*" element={<NotFound />} />
              <Route path="/" element={<HomePage />} />
                <Route path="/property/:id" element={<PropertyPages />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route
                  path="/admin/dashboard"
                  element={
                    <ProtectedRoute>
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />
                <Route path="/admin/messages" 
                  element={
                    <ProtectedRoute>
                      <AdminMessages />
                    </ProtectedRoute>
                  }
                />
            </Routes>
           
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;