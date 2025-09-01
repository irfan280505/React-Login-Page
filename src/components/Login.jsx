// src/components/Login.jsx
import React, { useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaFacebookF, FaTwitter, FaGithub, FaGoogle } from "react-icons/fa";
import { TextField } from "@mui/material";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import backlogin from "../components/images/backlogin.jpg";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // validation: 8+ chars, 1 uppercase, 1 special char
  const validateInput = (value) => {
    const regex = /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;
    return regex.test(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateInput(username)) {
      alert(
        "❌ Username must contain at least 8 characters, 1 uppercase letter, and 1 special character."
      );
      return;
    }

    if (!validateInput(password)) {
      alert(
        "❌ Password must contain at least 8 characters, 1 uppercase letter, and 1 special character."
      );
      return;
    }

    alert(`✅ Login submitted\nUsername: ${username}\nPassword: ${password}`);
    setUsername("");
    setPassword("");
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
          {/* Left Stats Panel */}
          <Col
            md={6}
            className="d-none d-md-flex flex-column align-items-center justify-content-center text-center"
          >
            <div className="d-flex gap-3 mt-4">
              <div className="stats-box">
                <h6 className="mb-1 text-info">Profit</h6>
                <p className="mb-0 text-light">
                  624k <span className="text-success fw-bold">+8.24%</span>
                </p>
              </div>
              <div className="stats-box">
                <h6 className="mb-1 text-warning">Orders</h6>
                <p className="mb-0 text-light">
                  124k <span className="text-success fw-bold">+12.6%</span>
                </p>
              </div>
            </div>
          </Col>

          {/* Login Card */}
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
                  Welcome to Panzz! 👋
                </h2>
                <p className="text-light-50 small">
                  Please sign-in to your account and start the adventure
                </p>
              </div>

              {/* Login Form */}
              <Form onSubmit={handleSubmit}>
                {/* Username */}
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

                {/* Password */}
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

                <div className="d-flex justify-content-center mt-2">
                  <Link
                    to="#!"
                    className="text-decoration-none fw-bold small"
                    style={{ color: "white" }}
                  >
                    Forgot password?
                  </Link>
                </div>

                <Button type="submit" className="w-100 mt-4 login-btn">
                  Login
                </Button>
              </Form>

             

              {/* Create Account Link */}
              <div className="text-center mt-4">
                <span className="text-light small">New on our platform?</span>{" "}
                <Link
                  to="/create-account"
                  className="text-warning fw-bold small"
                >
                  Create an account
                </Link>
              </div>


               {/* Or and Social Login */}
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

      {/* Inline CSS */}
      <style>{`
        .hover-icon:hover {
          color: #2575fc !important;
          transform: scale(1.2);
          transition: 0.3s;
        }
        .text-light-50 {
          color: rgba(255,255,255,0.7);
        }
        .stats-box {
          padding: 12px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,0.2);
          box-shadow: 0 0 8px rgba(0,0,0,0.5);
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
         /* MOBILE VIEW */
        @media (max-width: 768px) {

         .login-card {
             margin: 5px;          
          }

          .login-overlay { 
            padding: 25px 20px; /* increased padding for mobile */
          }
          .login-btn { 
            padding: 12px; 
            font-size: 15px; 
          }
          h2 { 
            font-size: 22px !important; 
          }
          p, .small { 
            font-size: 14px !important; 
          }
          .d-flex.flex-wrap { 
            justify-content: center; 
          }
        }
      `}</style>
    </div>
  );
}