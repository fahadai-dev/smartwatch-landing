import styles from './Navbar.module.css';

const Navbar = () => (
  <nav className={styles.nav}>
    <div className={styles.logo}>WatchPro</div>
    <button className={styles.btnPrimary}>Order Now</button>
  </nav>
);
export default Navbar;