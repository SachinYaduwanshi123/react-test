import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProtectedRoute from "./pages/routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard";
import Unauthorized from "./pages/Unauthorized";
import Login from "./pages/Login";
import FormHandling from "./pages/FormHandling";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="/form-handling" element={<FormHandling />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <h1>Admin Panel</h1>
              </ProtectedRoute>
            }
          />
          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
