import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Card, Button } from "react-bootstrap";
import { notifyError } from "../utils/toast";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";

export default function ProjectDetails() {
    const dispath = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector(store => store.auth)
    const handeLogout = (e) => {
        e.preventDefault();
        dispath(logout())
        navigate("/");
    }

    return (
        <Container className="mt-4">
            <>
                <Card className="mb-3">
                    <Card.Header className="d-flex justify-content-between">
                        <div>
                            Login Succesfully
                        </div>
                        <button onClick={(e) => {handeLogout(e)}}>
                            Logout
                        </button>
                    </Card.Header>
                    <Card.Body>
                        email: {user}
                    </Card.Body>
                </Card>
            </>
        </Container>
    );
}
