import React, { useState, useEffect } from "react";
import api from "../services/api";
import { useNavigate, useParams } from "react-router-dom";
import validateUser from "../utils/Validation";

function UpdateUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    accountNumber: "",
    phoneNumber: "",
    gender: "",
    address: ""
  });


  useEffect(() => {
    api.get(`/users/${id}`)
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateUser(user);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;
    setLoading(true);

    try {
      await api.put(`/users/${id}`, user);
      alert("User updated successfully!");
      navigate("/users");
    } catch (err) {
      if (err.response && err.response.status === 400) {
        setErrors(err.response.data.messages); // backend error messages per field
      }else {
        alert("Something went wrong!");
      } 
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="form-container">
        <h2 className="form-title">Update User</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
            className="form-input"
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            // type="email"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
            className="form-input"
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
            className="form-input"
          />
          {errors.password && <span className="error">{errors.password}</span>}

          <input
            type="text"
            name="accountNumber"
            placeholder="Account Number"
            value={user.accountNumber}
            onChange={handleChange}
            className="form-input"
          />
          {errors.accountNumber && <span className="error">{errors.accountNumber}</span>}

          <input
            type="text"
            name="phoneNumber"
            placeholder="Phone Number"
            value={user.phoneNumber}
            onChange={handleChange}
            className="form-input"
          />
          {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}

          <select
            name="gender"
            value={user.gender}
            onChange={handleChange}
            className="form-input"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <span className="error">{errors.gender}</span>}

          <input
            type="text"
            name="address"
            placeholder="Address"
            value={user.address}
            onChange={handleChange}
            className="form-input"
          />
          {errors.address && <span className="error">{errors.address}</span>}

          <button type="submit" className="form-button" disabled={loading}>
            {loading ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
      <div className="nav-buttons">
        <button
          type="button"
          className="nav-button"
          onClick={() => navigate("/")}
        >
          Back
        </button>
      </div>
    </>
  );
}

export default UpdateUser;
