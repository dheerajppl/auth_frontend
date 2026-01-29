import { useEffect, useState } from "react";
import { Container } from "react-bootstrap";
import Login from '../components/Login'
import Register from "../components/Register";

export default function Home() {
  const [isLogin, setIsLogin] = useState(true)


  return (
    <Container className="d-flex justify-content-center mt-5">
      {
        isLogin ? <Login setIsLogin={setIsLogin} /> : <Register setIsLogin={setIsLogin} />
      }
    </Container>
  );
}
