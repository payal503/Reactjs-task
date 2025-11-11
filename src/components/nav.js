import { Link } from "react-router-dom";

function NavBar() {
    return <>
        <nav class="navbar navbar-expand-lg navbar-light bg-light">
            <div class="container-fluid">
                <a class="navbar-brand" href="#">Navbar</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                            <Link class="nav-link active" aria-current="page" to="/home">Home</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task">Task</Link>
                        </li>

                        <li class="nav-item">
                            <Link class="nav-link" to="/task1" >Task1</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task3" >Task3</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task4" >Task4</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task5" >Task5</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task6" >Task6</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task7" >Task7</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task8" >Task8</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task9" >Task9</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task10" >Task10</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/task11" >Task11</Link>
                        </li>
                    </ul>
                    <form class="d-flex">
                        <input class="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                        <button class="btn btn-outline-success" type="submit">Search</button>
                    </form>
                </div>
            </div>
        </nav>
    </>
}

export default NavBar;