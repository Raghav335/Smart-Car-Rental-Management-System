
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Bookings from "./pages/Bookings";
import ProtectedRoute from "./components/ProtectedRoute";
import AuthorDashboard from "./pages/AuthorDashboard";
import ManageCars from "./pages/ManageCars";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-layout">
          <Navbar />

          <div className="app-main">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Cars - Public Access */}
              <Route path="/cars" element={<Cars />} />

              {/* Customer Routes */}
              <Route
                path="/bookings"
                element={
                  <ProtectedRoute allowedRoles={["customer"]}>
                    <Bookings />
                  </ProtectedRoute>
                }
              />

              {/* Author Routes */}
              <Route
                path="/author/dashboard"
                element={
                  <ProtectedRoute allowedRoles={["author"]}>
                    <AuthorDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/author/cars"
                element={
                  <ProtectedRoute allowedRoles={["author"]}>
                    <ManageCars />
                  </ProtectedRoute>
                }
              />

              {/* 404 Route */}
              <Route
                path="*"
                element={
                  <div className="not-found-page">
                    <h1>404</h1>
                    <h2>Page Not Found</h2>
                    <p>The page you are looking for does not exist.</p>
                    <a href="/">Go to Home</a>
                  </div>
                }
              />
            </Routes>
          </div>

          <Footer />
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
