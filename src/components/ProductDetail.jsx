import styles from './ProductDetail.module.css';

const ProductDetail = () => {
  return (
    <section className={styles.detailSection}>
      <div className={styles.container}>
        <div className={styles.specBox}>
          <h2>Technical <span style={{color: '#007bff'}}>Specs</span></h2>
          <ul className={styles.specList}>
            <li><strong>Display:</strong> 1.5" AMOLED, Always-on mode</li>
            <li><strong>Battery:</strong> Up to 10 days of power</li>
            <li><strong>Sensors:</strong> SpO2, Heart Rate, Sleep Tracker</li>
            <li><strong>Water Resistance:</strong> 5ATM (Up to 50m)</li>
          </ul>
        </div>
        <div className={styles.imageBox}>
          <img src="https://images.unsplash.com/photo-1517502474097-f9b30659dadb?q=80&w=1000" alt="Watch Sensor" className={styles.detailImg} />
        </div>
      </div>
    </section>
  );
};

export default ProductDetail;