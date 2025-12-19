import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { AuthProvider } from "./context/authProvider";
import "./App.css";
import { AppRouter } from "./Router/AppRouter";

function App() {
  return (
    <AuthProvider>
      <MantineProvider>
        <AppRouter />
      </MantineProvider>
    </AuthProvider>
  );
}

export default App;
