import { useState } from 'react';
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Sidebar from './admin/Sidebar';
import LatestBooking from './admin/LatestBooking';
import Appointments from './admin/Appointments';
import AddDoctor from './admin/AddDoctor';
import AddNurse from './admin/AddNurse';
import AddReceptionist from './admin/AddReceptionist';
import DoctorsList from './admin/DoctorsList';

import Applayout from "./Components/Layout/Applayout";
import Home from "./Pages/Home";
import Doctors from "./Pages/Doctors/Doctors";
import Contact from "./Pages/Contact/Contact";
import Service from "./Pages/Service/Service";
import Category from "./Pages/Category/Category";
import Login from "./Components/auth/Login";
import Registration from "./Components/auth/Registration";
import BookAppointment from "./Pages/BookAppointment/BookAppointment";
import DrProfile from "./Pages/Doctors/DrProfile";
import CategoryDoctors from "./Pages/Category/CategoryDoctors";
import PatientProfileUpdate from "./Pages/PatientProfileUpdate/PatientProfileUpdate";
import DoctorCards from "./Pages/Doctors/DoctorCards";
import Myprofile from "./Pages/MyProfile(users)/Myprofile";
import Slidebar from "./Pages/Dr.Dashboard/Slidebar";
import Appointment from "./Pages/Dr.Dashboard/Appointment";
import PatientsApp from "./Pages/MyProfile(users)/PatientsApp";

import './App.css';

const AdminLayout = () => {
  const [page, setPage] = useState('booking');

  const renderPage = () => {
    switch (page) {
      case 'booking': return <LatestBooking />;
      case 'appointments': return <Appointments />;
      case 'addDoctor': return <AddDoctor />;
      case 'addNurse': return <AddNurse />;
      case 'addReceptionist': return <AddReceptionist />;
      case 'doctorsList': return <DoctorsList />;
      default: return <LatestBooking />;
    }
  };

  return (
    <div className="main-layout">
      <Sidebar setPage={setPage} />
      <div className="main-content">
        {renderPage()}
      </div>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "doctors", element: <Doctors /> },
      { path: "contact", element: <Contact /> },
      { path: "service", element: <Service /> },
      { path: "category", element: <Category /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Registration /> },
      { path: "/appointment/:doctorName", element: <BookAppointment /> },
      { path: "dashboard/update", element: <DrProfile /> },
      { path: "/category/:category", element: <CategoryDoctors /> },
      { path: "/patient/myprofile", element: <Myprofile /> },
      { path: "/bookappointment/:doctorName", element: <BookAppointment /> },
      { path: "/searchdoctor", element: <DoctorCards /> },
      { path: "/update", element: <PatientProfileUpdate /> },
      { path: "/doctor/dashboard", element: <Slidebar /> },
      { path: "/dashboards/appointments", element: <Appointment /> },
      { path: "my-appointments", element: <PatientsApp /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;