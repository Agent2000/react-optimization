// import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export function AuthStatus() {
  const auth = useAuth();

  return (
    <>
      <h2>Приветствую "{auth.user}" во Вселенной "Рика и Морти"!</h2>
    </>
  );
}
