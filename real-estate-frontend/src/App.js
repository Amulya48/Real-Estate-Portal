import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PropertyDetails from "./pages/PropertyDetails";
import Favorites from "./pages/Favorites";
import ContactOwner from "./pages/ContactOwner";
import AdminDashboard from "./pages/AdminDashboard";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";

import "./App.css";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <div className="container-fluid p-0">
        <Routes>

          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Property */}
          <Route path="/property/:id" element={<PropertyDetails />} />

          {/* Favorites */}
          <Route path="/favorites" element={<Favorites />} />

          {/* Contact Owner */}
          <Route path="/contact-owner" element={<ContactOwner />} />

          {/* Admin */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/add-property" element={<AddProperty />} />
          <Route path="/edit-property/:id" element={<EditProperty />} />

        </Routes>
      </div>

      <Footer />

    </BrowserRouter>
  );
}

export default App;