import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const CsvUpload = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!file) {
            setMessage("Please select a CSV file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);
        setLoading(true);
        try {
            const res = await api.post("users/import-csv", formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );
            window.alert(res.data);
            setMessage("");
            setFile(null);
            e.target.reset();
        } catch (err) {
            console.error(err);
            window.alert("Error uploading file.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="form-container">
                <h2 className="form-title">Upload CSV</h2>
                <form onSubmit={handleSubmit} className="form">
                    <input type="file" accept=".csv" onChange={handleFileChange} className="form-input" />
                    <br /><br />
                    <button type="submit" className="form-button" disabled={loading}>{loading ? "Uploading..." : "Upload"}</button>
                </form>
                {message && <p>{message}</p>}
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
};

export default CsvUpload;
