import logo from "../assets/Logo.png";
import styles from "../components/Navbar.module.css";

const Navbar = () => {
  return (
    <>
      <nav className={`${styles.Navbar} container`}>
        <div className="logo">
          <div className="container">
            <img src={logo} alt="Logo" />
          </div>
        </div>

        <ul>
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Contact</a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
