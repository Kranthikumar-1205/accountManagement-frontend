import React from "react";
import { BrowserRouter as Router, Routes, Route} from "react-router-dom";
import UserList from "./components/UserList";
import CreateUser from "./components/CreateUser";
import UpdateUser from "./components/UpdateUser";
import Home from "./components/Home";
import CsvUpload from "./components/CsvUpload"

import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<UserList />} />
          <Route path="/create" element={<CreateUser />} />
          <Route path="/update/:id" element={<UpdateUser />} />
          <Route path = "/upload" element = {<CsvUpload />}></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
