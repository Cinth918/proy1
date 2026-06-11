import { Link } from "react-router-dom";
function Navbar(){
 return(
    <div className="bg-success text-white">
        <h1 >Dia del Trabajo en Bolivia</h1>
            <nav className="navbar navbar-expand-lg bg-body-success">
                <div className="container-fluid bg-success ">
                    <a className="navbar-brand text-white" href="#">Menu</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link active text-white" aria-current="page" to={"/"}>Bienvenida</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-white" to={"/historia"}>Historia</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-white" to={"/personajes"}>Personajes</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link text-white" to={"/feriado"}>Feriado</Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
    </div>
 );
}
export default Navbar;