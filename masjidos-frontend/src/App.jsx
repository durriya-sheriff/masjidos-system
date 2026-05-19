import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import AddMember from "./pages/members/AddMember";
import Students from "./pages/Students";
import Families from "./pages/Families";

function App() {

  return (
    <BrowserRouter>

      <DashboardLayout>

        <Routes>

          <Route path="/" element={<Dashboard />} />

          <Route path="/members" element={<AddMember />} />

          <Route path="/students" element={<Students />} />

          <Route path="/families" element={<Families />} />

        </Routes>

      </DashboardLayout>

    </BrowserRouter>
  );
}

export default App;