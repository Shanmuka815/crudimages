import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function Update() {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [image, setImage] = useState(null);
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    axios.get("http://localhost:3010/students").then((res) => {
      const student = res.data.find((s) => s._id === id);
      if (student) setForm({ name: student.name, email: student.email, phone: student.phone });
    });
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    if (image) formData.append("image", image);

    await axios.put(`http://localhost:3010/update/${id}`, formData);
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2>Update Student</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={form.name} onChange={handleChange} required />
        <input type="text" name="email" value={form.email} onChange={handleChange} required />
        <input type="text" name="phone" value={form.phone} onChange={handleChange} required />
        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

export default Update;
