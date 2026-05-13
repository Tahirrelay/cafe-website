import { useNavigate } from "react-router-dom";

function Authform() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/dashboard"); // login ke baad redirect
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>

      <input type="text" placeholder="Email" />
      <input type="password" placeholder="Password" />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Authform;