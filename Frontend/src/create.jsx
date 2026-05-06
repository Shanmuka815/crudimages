import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Create() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:3010/create", {
        name,
        email,
        phone,
      });

      alert("Student Added Successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Error adding student");
    }
  };

  return (
    <div className="container">
      <h2>Add Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
          required
        />
        <br />

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br />

        <input
          type="text"
          placeholder="Enter Phone"
          onChange={(e) => setPhone(e.target.value)}
          required
        />
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Create;