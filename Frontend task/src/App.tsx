import { Routes, Route } from "react-router-dom";
import TripList from "./pages/TripList";
import TripDetails from "./pages/TripDetails";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<TripList />} />
      <Route path="/trips/:id" element={<TripDetails />} />
    </Routes>
  );
}
