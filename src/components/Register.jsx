import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Form, Button, Card, Container } from "react-bootstrap";
import { notifyError, notifySuccess } from '../utils/toast'
import { useRegisterAuthMutation } from "../services";
import { useEffect } from "react";


export default function Register({ setIsLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [reqRegister, resRegister] = useRegisterAuthMutation();
  const navigate = useNavigate();

   const submit = async e => {
      e.preventDefault();
      reqRegister({ email, password });
    };
  
    useEffect(() => {
      if (resRegister.isSuccess) {  
        navigate("/");
      }
    }, [
      resRegister.isSuccess,
    ]);

  return (
    <Card style={{ width: "400px" }}>
      <Card.Body>
        <h4 className="mb-3">Register</h4>

        <Form onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Control
              placeholder="Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Control
              type="password"
              placeholder="Password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </Form.Group>

          <Button type="submit" className="w-100" disabled={resRegister.isLoading}>
            {resRegister.isLoading ? 'Loading': 'Register'}
          </Button>
        </Form>

        <div className="text-center mt-3">
          <div style={{ cursor: "pointer" }} onClick={() => setIsLogin(true)}>Back to Login</div>
        </div>
      </Card.Body>
    </Card>
  );
}
