import React, { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import validateUser from "../utils/Validation";

function CreateUser({ onSuccess }) {
  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
    accountNumber: "",
    phoneNumber: "",
    gender: "",
    address: "",
    status: "",
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();




  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validateUser(user);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      return;
    }

    setLoading(true);
    try {
      await api.post("/users", user);
      alert("User created successfully");
      setUser({
        name: "",
        email: "",
        password: "",
        accountNumber: "",
        phoneNumber: "",
        gender: "",
        address: "",
      });
      onSuccess && onSuccess();
      navigate("/users");
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setErrors(error.response.data.messages); // backend error messages per field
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
        <h2 className="form-title">Create User</h2>
        <form onSubmit={handleSubmit} className="form">
          <input
            className="form-input"
            name="name"
            placeholder="Name"
            value={user.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}

          <input
            className="form-input"
            name="email"
            placeholder="Email"
            value={user.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}

          <input
            className="form-input"
            type="password"
            name="password"
            placeholder="Password"
            value={user.password}
            onChange={handleChange}
          />
          {errors.password && <span className="error">{errors.password}</span>}

          <input
            className="form-input"
            name="accountNumber"
            placeholder="Account Number"
            value={user.accountNumber}
            onChange={handleChange}
          />
          {errors.accountNumber && <span className="error">{errors.accountNumber}</span>}

          <input
            className="form-input"
            name="phoneNumber"
            placeholder="Phone Number"
            value={user.phoneNumber}
            onChange={handleChange}
          />
          {errors.phoneNumber && <span className="error">{errors.phoneNumber}</span>}

          <select
            className="form-input"
            name="gender"
            value={user.gender}
            onChange={handleChange}
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <span className="error">{errors.gender}</span>}

          <input
            className="form-input"
            name="address"
            placeholder="Address"
            value={user.address}
            onChange={handleChange}
          />
          {errors.address && <span className="error">{errors.address}</span>}

          <button className="form-button" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </button>
        </form>
      </div>
      <div className="nav-buttons"><button className="nav-button" onClick={() => navigate("/")}>
        Back
      </button>
      </div>
    </>
  );
}

export default CreateUser;
