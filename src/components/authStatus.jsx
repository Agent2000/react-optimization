import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export function AuthStatus() {
  const auth = useAuth();
  const navigate = useNavigate();

  if (auth.user === null) {
    return <p>You are not logged in!</p>;
  }

  const handleSignout = () => {
    auth.signout(() => {
      navigate("/");
    });
  };

  return (
    <>
      <p>
        Welcome user {auth.user}! <button onClick={handleSignout}>Sign out</button>
      </p>
    </>
  );
}
