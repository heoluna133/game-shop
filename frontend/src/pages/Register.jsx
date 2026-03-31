import { useState } from "react"
import axios from "axios"
import { Link, useNavigate } from "react-router-dom"

function Register() {
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [show, setShow] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    if (password !== confirm) {
      setError("Passwords do not match")
      return
    }

    try {
      await axios.post("http://localhost:5000/api/register", {
        username,
        email,
        password,
      })

      setSuccess("Account created successfully!")
      setError("")

      setTimeout(() => {
        navigate("/login")
      }, 1000)
    } catch (err) {
      setError(err.response?.data?.message || "Register failed")
      setSuccess("")
    }
  }

  const passwordStrength = () => {
    if (password.length < 6) return "Weak"
    if (password.length < 10) return "Medium"
    return "Strong"
  }

  return (
    <div className="login-container">
      <div className="login-left">
        <h1>GameShop</h1>
        <p>Create your account and start buying games</p>

        <img
          src="https://cdn.cloudflare.steamstatic.com/steam/apps/1245620/header.jpg"
          alt="game"
        />
      </div>

      <div className="login-right">
        <form className="login-form" onSubmit={handleRegister}>
          <h2>Create Account</h2>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <input
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <div className="password-field">
            <input
              type={show ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <span
              className="show-btn"
              onClick={() => setShow(!show)}
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          <p className="strength">Password strength: {passwordStrength()}</p>

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />

          <button type="submit">Register</button>

          <p className="auth-link">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default Register