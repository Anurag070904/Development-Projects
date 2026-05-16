import { useApp } from './core/AppContext';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Onboarding from './screens/Onboarding';
import Home from './screens/Home';
import Chat from './screens/Chat';
import Profile from './screens/Profile';
import Search from './screens/Search';
import Saved from './screens/Saved';
import Dashboard from './screens/Dashboard';
import PropertyDetails from './screens/PropertyDetails';
import { Layout } from './shared/Navigation';

function AppContent() {
  const { role } = useApp();

  if (!role) {
    return <Onboarding />;
  }

  return (
    <Layout>
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/property/:id" element={<PropertyDetails />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/search" element={<Search />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
