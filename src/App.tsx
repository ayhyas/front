import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/navbar';
import { Toaster } from '@/components/ui/sonner';
import { SignInPage } from '@/pages/auth/signin';
import { DashboardPage } from '@/pages/dashboard';
import { DevicesPage } from '@/pages/devices';
import { DeviceDetailsPage } from '@/pages/devices/[id]';
import { useLocalStorage } from '@/lib/hooks/use-local-storage';
import { useEffect } from 'react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useLocalStorage('authToken', false);
  // const isAuthenticated = localStorage.getItem('authToken') || sessionStorage.getItem('authToken') ? true : false;
  // useEffect(() => {
  //   console.log(isAuthenticated);
  // }
  // , [isAuthenticated]);
  // console.log(isAuthenticated);
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        {isAuthenticated && <Navbar 
        onLogOut={() => setIsAuthenticated(false)}  
        />}
        <main className={isAuthenticated ? 'container py-8' : ''}>
          <Routes>
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <Navigate to="/signin" replace />
                )
              }
            />
            <Route
              path="/signin"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" replace />
                ) : (
                  <SignInPage 
                  onSignIn={(access) => setIsAuthenticated(access)} 
                  />
                )
              }
            />
            <Route
              path="/dashboard"
              element={
                isAuthenticated ? (
                  <DashboardPage />
                ) : (
                  <Navigate to="/signin" replace />
                )
              }
            />
            <Route
              path="/devices"
              element={
                isAuthenticated ? (
                  <DevicesPage />
                ) : (
                  <Navigate to="/signin" replace />
                )
              }
            />
            <Route
              path="/devices/:id"
              element={
                isAuthenticated ? (
                  <DeviceDetailsPage />
                ) : (
                  <Navigate to="/signin" replace />
                )
              }
            />
          </Routes>
        </main>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}

export default App;