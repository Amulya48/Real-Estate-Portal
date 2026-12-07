import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/ApiService";

function Login() {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        loginUser(user)
            .then((response) => {

                if (response.data) {

                    localStorage.setItem(
                        "user",
                        JSON.stringify(response.data)
                    );

                    alert("Login Successful");

                    navigate("/");
                } else {
                    alert("Invalid Email or Password");
                }

            })
            .catch(() => {
                alert("Login Failed");
            });
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white text-center">

                            <h3>Login</h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Email</label>

                                    <input
                                        type="email"
                                        className="form-control"
                                        name="email"
                                        value={user.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <div className="mb-3">

                                    <label>Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="password"
                                        value={user.password}
                                        onChange={handleChange}
                                        required
                                    />

                                </div>

                                <button
                                    className="btn btn-primary w-100"
                                >
                                    Login
                                </button>

                            </form>

                            <div className="text-center mt-3">

                                Don't have an account?

                                <br />

                                <Link to="/register">
                                    Register Here
                                </Link>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;