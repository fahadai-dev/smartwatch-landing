import styles from './Features.module.css';

const Features = () => (
  <section className={styles.features}>
    <h2>Why Choose WatchPro?</h2>
    <div className={styles.grid}>
      {['Heart Rate', 'Water Proof', '10-Day Battery'].map((item, index) => (
        <div key={index} className={styles.card}>
          <h3>{item}</h3>
          <p>Advanced technology for your daily lifestyle.</p>
        </div>
      ))}
    </div>
  </section>
);
export default Features;