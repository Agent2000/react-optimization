import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export function Login() {
  const auth = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const userName = formData.get("username");

    auth.signin(userName, () => {
      navigate("/");
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="username"></input>
      <div style={{ textAlign: "center", marginTop: "10px" }}>
        <button type="submit">Войти</button>
      </div>
    </form>
  );
}
