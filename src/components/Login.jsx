import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Card } from "react-bootstrap";
import { useLoginAuthMutation } from "../services";
import { useEffect } from "react";
export default function Login({ setIsLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const [reqLogin, resLogin] = useLoginAuthMutation()

  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    reqLogin({ email, password });
  };

  useEffect(() => {
    if (resLogin.isSuccess) {
      navigate("/Dashboard");
    }
  }, [
    resLogin.isSuccess,
  ]);


  return (

    <Card style={{ width: "400px" }}>
      <Card.Body>
        <h4>Login</h4>

        <Form onSubmit={submit}>
          <Form.Control
            className="mb-3"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <Form.Control
            className="mb-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />

          <Button type="submit" className="w-100" disabled={resLogin.isLoading}>
            {resLogin.isLoading ? 'Loading' : 'Login'}
          </Button>
        </Form>

        <div className="text-center mt-3">
          <div
            style={{ cursor: "pointer" }}
            onClick={() => setIsLogin(false)}
          >
            Create account
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

