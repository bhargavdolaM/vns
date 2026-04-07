import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import TrainingsPage from './pages/TrainingsPage';
import CourseDetailPage from './pages/CourseDetailPage';
import CertificationsPage from './pages/CertificationsPage';
import ImmigrationPage from './pages/ImmigrationPage';
import PlacementPage from './pages/PlacementPage';
import InterviewPrepPage from './pages/InterviewPrepPage';
import ContactPage from './pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/trainings" element={<TrainingsPage />} />
          <Route path="/trainings/:courseSlug" element={<CourseDetailPage />} />
          <Route path="/certifications" element={<CertificationsPage />} />
          <Route path="/immigrations" element={<ImmigrationPage />} />
          <Route path="/placement" element={<PlacementPage />} />
          <Route path="/interview-prep" element={<InterviewPrepPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
