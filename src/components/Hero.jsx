import styles from './Hero.module.css';
import watchImg from '../assets/watch.jpg';
const Hero = () => (
  <header className={styles.hero}>
    <div className={styles.content}>
      <h1>Intelligence On <br /> <span style={{color: '#007bff'}}>Your Wrist</span></h1>
      <p>Experience next-gen health tracking and 10-day battery life.</p>
      <button className={styles.btn}>Explore Features</button>
    </div>
    <div className={styles.imageBox}>
    <img 
        src={watchImg} 
        className={styles.img} 
        alt="Watch" 
    />
</div>
  </header>
);
export default Hero;