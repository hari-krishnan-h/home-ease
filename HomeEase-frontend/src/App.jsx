import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";

import CustomerStatus from "./pages/CustomerStatus";
import CustomerRegister from "./pages/CustomerRegister";
import Notifications from "./pages/Notifications";
import RatingReview from "./pages/RatingReview";
import TechnicianReviews from "./pages/TechnicianReviews";
import TechnicianRegister from "./pages/TechnicianRegister";
import NotFound from "./pages/NotFound";
import PaymentHistory from "./pages/PaymentHistory";
import Invoice from "./pages/Invoice";
import ServiceHistory from "./pages/ServiceHistory";
import CustomerReviews from "./pages/CustomerReviews";

import AdminDashboard from "./pages/AdminDashboard";
import ServiceCategoryManagement from "./pages/ServiceCategoryManagement";
import AdminLogin from "./pages/AdminLogin";
import DsaLab from "./pages/DsaLab";

import CustomerLogin from "./pages/CustomerLogin";
import CustomerDashboard from "./pages/CustomerDashboard";
import CustomerProfile from "./pages/CustomerProfile";

import TechnicianProfile from "./pages/TechnicianProfile";
import TechnicianLogin from "./pages/TechnicianLogin";
import TechnicianDashboard from "./pages/TechnicianDashboard";
import TechnicianJobs from "./pages/TechnicianJobs";
import TechnicianEarnings from "./pages/TechnicianEarnings";
import TechnicianNotifications from "./pages/TechnicianNotifications";

import BookService from "./pages/BookService";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* CUSTOMER */}
        <Route path="/customer/register" element={<CustomerRegister />} />

        <Route path="/customer/login" element={<CustomerLogin />} />

        <Route path="/customer/dashboard" element={<CustomerDashboard />} />

        <Route path="/customer/profile" element={<CustomerProfile />} />

        <Route path="/customer/book-service" element={<BookService />} />

        <Route path="/customer/status" element={<CustomerStatus />} />

        <Route path="/customer/notifications" element={<Notifications />} />

        <Route path="/customer/rating" element={<RatingReview />} />

        <Route path="/customer/reviews" element={<CustomerReviews />} />

        <Route path="/customer/payments" element={<PaymentHistory />} />

        <Route path="/customer/invoice/:paymentId" element={<Invoice />} />

        <Route path="/customer/history" element={<ServiceHistory />} />

        {/* TECHNICIAN */}
        <Route path="/technician/login" element={<TechnicianLogin />} />
        <Route path="/technician/register" element={<TechnicianRegister />} />
        <Route path="/technician/earnings" element={<TechnicianEarnings />} />

        <Route path="/technician/dashboard" element={<TechnicianDashboard />} />

        <Route path="/technician/profile" element={<TechnicianProfile />} />

        <Route path="/technician/jobs" element={<TechnicianJobs />} />

        <Route
          path="/technician/notifications"
          element={<TechnicianNotifications />}
        />

        <Route path="/technician/reviews" element={<TechnicianReviews />} />

        {/* ADMIN */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/dsa" element={<DsaLab />} />

        <Route
          path="/admin/categories"
          element={<ServiceCategoryManagement />}
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
