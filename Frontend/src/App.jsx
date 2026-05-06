import { BrowserRouter, Routes, Route } from "react-router-dom";
import Students from "./Students";
import Create from "./create";
import Update from "./update";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Students />} />
        <Route path="/create" element={<Create />} />
        <Route path="/update/:id" element={<Update />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
