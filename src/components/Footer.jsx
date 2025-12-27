import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <h2 className={styles.logo}>WatchPro</h2>
          <p>Elevating your lifestyle with smart technology.</p>
        </div>
        <div className={styles.links}>
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Features</li>
            <li>Support</li>
          </ul>
        </div>
      </div>
      <div className={styles.bottom}>
        <p>&copy; 2026 WatchPro. Project by Fahad.</p>
      </div>
    </footer>
  );
};

export default Footer;