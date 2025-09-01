import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaGithub, FaGoogle } from "react-icons/fa";
import { TextField } from "@mui/material";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import backlogin from "../components/images/backlogin.jpg";

export default function CreateAccount() {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Validation Regex
  const nameRegex = /^[A-Za-z\s]+$/; // only letters + spaces
  const userPassRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nameRegex.test(name)) {
      alert("Name must contain only letters.");
      return;
    }

    if (!userPassRegex.test(username)) {
      alert(
        "Username must be at least 8 characters, include 1 uppercase letter and 1 special character."
      );
      return;
    }

    if (!userPassRegex.test(password)) {
      alert(
        "Password must be at least 8 characters, include 1 uppercase letter and 1 special character."
      );
      return;
    }

    if (username === password) {
      alert("Username and Password cannot be the same.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert(
      `Account Created ✅ \nName: ${name}\nUsername: ${username}\nPassword: ${password}`
    );

    setName("");
    setUsername("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
      }}
    >
      <Container fluid className="px-3 px-md-4 login-card">
        <Row className="align-items-center justify-content-center">
          <Col
            xs={12}
            md={5}
            className="rounded-4 shadow-lg p-0"
            style={{
              backgroundImage: `url(${backlogin})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <div className="login-overlay">
              <div className="mb-4 text-center">
                <h2 className="fw-bold text-white fs-3 fs-md-2">
                  Create Your Account 👋
                </h2>
                <p className="text-light-50 small">
                  Fill in your details to register
                </p>
              </div>

              <Form onSubmit={handleSubmit}>
                {/* Name Field */}
                <TextField
                  fullWidth
                  label="Name"
                  variant="outlined"
                  margin="normal"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  InputProps={{
                    style: {
                      color: "white",
                      borderRadius: "12px",
                      boxShadow: "0 0 8px rgba(0,0,0,0.8)",
                    },
                  }}
                  InputLabelProps={{ style: { color: "#bbb" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "white" },
                      "&:hover fieldset": { borderColor: "white" },
                      "&.Mui-focused fieldset": { borderColor: "white" },
                    },
                  }}
                />

                {/* Username Field */}
                <TextField
                  fullWidth
                  label="Username"
                  variant="outlined"
                  margin="normal"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  InputProps={{
                    style: {
                      color: "white",
                      borderRadius: "12px",
                      boxShadow: "0 0 8px rgba(0,0,0,0.8)",
                    },
                  }}
                  InputLabelProps={{ style: { color: "#bbb" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "white" },
                      "&:hover fieldset": { borderColor: "white" },
                      "&.Mui-focused fieldset": { borderColor: "white" },
                    },
                  }}
                />

                {/* Password Field */}
                <TextField
                  fullWidth
                  label="Password"
                  variant="outlined"
                  type="password"
                  margin="normal"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  InputProps={{
                    style: {
                      color: "white",
                      borderRadius: "12px",
                      boxShadow: "0 0 8px rgba(0,0,0,0.8)",
                    },
                  }}
                  InputLabelProps={{ style: { color: "#bbb" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "white" },
                      "&:hover fieldset": { borderColor: "white" },
                      "&.Mui-focused fieldset": { borderColor: "white" },
                    },
                  }}
                />

                {/* Confirm Password Field */}
                <TextField
                  fullWidth
                  label="Confirm Password"
                  variant="outlined"
                  type="password"
                  margin="normal"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  InputProps={{
                    style: {
                      color: "white",
                      borderRadius: "12px",
                      boxShadow: "0 0 8px rgba(0,0,0,0.8)",
                    },
                  }}
                  InputLabelProps={{ style: { color: "#bbb" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "white" },
                      "&:hover fieldset": { borderColor: "white" },
                      "&.Mui-focused fieldset": { borderColor: "white" },
                    },
                  }}
                />

                <Button type="submit" className="w-100 mt-4 login-btn">
                  Create Account
                </Button>
              </Form>

              <div className="text-center mt-4">
                <span className="text-light small">Already have an account?</span>{" "}
                <Link to="/" className="text-warning fw-bold small">
                  Login
                </Link>
              </div>

              <div className="text-center my-4 text-light small">
                ────── or ──────
              </div>

              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light fs-5 hover-icon"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="https://www.twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light fs-5 hover-icon"
                >
                  <FaTwitter />
                </a>
                <a
                  href="https://www.github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light fs-5 hover-icon"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://www.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-light fs-5 hover-icon"
                >
                  <FaGoogle />
                </a>
              </div>
            </div>
          </Col>
        </Row>
      </Container>

      <style>{`
        .hover-icon:hover {
          color: #2575fc !important;
          transform: scale(1.2);
          transition: 0.3s;
        }
        .text-light-50 {
          color: rgba(255,255,255,0.7);
        }
        .login-overlay {
          background-color: rgba(0,0,0,0.65);
          border-radius: 10px;
          padding: 30px;
        }
        .login-btn {
          background: black;
          color: white;
          border: 1px solid grey;
          padding: 12px;
          font-weight: 600;
          border-radius: 12px;
          transition: 0.3s;
        }
        .login-btn:hover {
          background: black !important;
          color: white !important;
          border: 1px solid white !important;
        }
        @media (max-width: 768px) {

        .login-card {
             margin: 5px;          
          }

          .login-overlay { 
            padding: 25px 20px; /* increased padding for mobile */
          }
              
          .login-btn { padding: 10px; font-size: 14px; }
          h2 { font-size: 20px !important; }
          p, .small { font-size: 13px !important; }
        }
      `}</style>
    </div>
  );
}
