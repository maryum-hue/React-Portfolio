// src/config/React-Router.jsx
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Admin from "../components/Admin";
import Login from "../components/Login";
import PrivateRoute from "../components/PrivateRoute";
import Home from '../pages/Layout';

const ReactRouterSetup = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<PrivateRoute><Admin /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
};

export default ReactRouterSetup;
