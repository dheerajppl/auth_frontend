import { ToastContainer } from "react-toastify";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";

export default function App({ children }) {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (token) {
      navigate("/Dashboard");
    } else {
      navigate("/");
    }
  }, [])
  return (
    <>
      {children}
      <ToastContainer />
    </>
  );
}
