import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import CreateItem from "./pages/CreateItem";
import ViewItems from "./pages/ViewItems";

function App() {

  return (

    <Router>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/user" element={<UserDashboard />} />

        <Route path="/create-item" element={<CreateItem />} />

        <Route path="/view-items" element={<ViewItems />} />

      </Routes>

    </Router>

  );

}

export default App;