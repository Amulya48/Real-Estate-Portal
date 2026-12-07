import { Link } from "react-router-dom";

function Navbar() {

    return (

<nav className="navbar navbar-expand-lg navbar-dark bg-dark">

<div className="container">

<Link className="navbar-brand" to="/">
Real Estate Portal
</Link>

<div>

<Link className="btn btn-outline-light me-2" to="/">
Home
</Link>

<Link className="btn btn-outline-light me-2" to="/favorites">
Favorites
</Link>

<Link className="btn btn-warning me-2" to="/login">
Login
</Link>

<Link className="btn btn-success" to="/register">
Register
</Link>

</div>

</div>

</nav>

    );

}

export default Navbar;