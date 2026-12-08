import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";

import ProtectedRoute from "./routes/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import AirportList from "./pages/airports/AirportList";
import TerminalList from "./pages/terminals/TerminalList";
import GateList from "./pages/gates/GateList";
import RouteList from "./pages/routes/RouteList";
import AircraftModelList from "./pages/fleet/AircraftModelList";
import AircraftList from "./pages/fleet/AircraftList";
import FlightList from "./pages/flights/FlightList";
import FlightDashboard from "./pages/flights/FlightDashboard";
import FlightDetails from "./pages/flights/FlightDetails";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
              <Route element={<AppLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/airports" element={<AirportList />} />
                <Route path="/terminals" element={<TerminalList />} />
                <Route path="/gates" element={<GateList />} />
                <Route path="/routes" element={<RouteList />} />
                <Route path="/aircraft-models" element={<AircraftModelList />} />
                <Route path="/aircraft" element={<AircraftList />} />
                <Route path="/flights" element={<FlightList />} />
                <Route path="/flight-dashboard" element={<FlightDashboard />} />
                <Route path="/flights/:id" element={<FlightDetails />} />
              </Route>
            </Route>

            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
