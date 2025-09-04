import { useState } from "react";
import AdminPanel from "../components/admin-panel";
import LoginModal from "../components/login-modal";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginModal onLogin={() => setIsAuthenticated(true)} />;
  }

  return <AdminPanel />;
}
