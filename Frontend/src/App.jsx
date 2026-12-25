import { Route, Routes, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDash from "./pages/UserDash";
import ArtistDash from "./pages/ArtistDash";
import ProtectedRoute from './components/ProtectedRoute';

const App = () => {

  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />

      <Route element={<ProtectedRoute allowedRole="artist" />}>
        <Route path="/artistDash" element={<ArtistDash />} />
      </Route>

      <Route element={<ProtectedRoute allowedRole="user" />}>
        <Route path="/userDash" element={<UserDash />} />
      </Route>
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default App;
