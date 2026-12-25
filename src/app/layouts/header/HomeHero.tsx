import { Link } from "react-router";
// import drone from "../../../shared/assets/drone.png";
import styles from "./HomeHero.module.css";

export function HomeHero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>
        Технології
        <br />
        які змінюють реальність
      </h1>

      <div className={styles.media}>
        {/* <img
          className={styles.image}
          src={drone}
          alt="Дрон"
        /> */}
      </div>

      <div className={styles.aside}>
        <p className={styles.text}>
          Передові технології в одному місці.
          <br />
          Обирай найкраще для найважливішого.
        </p>

        <Link to="/catalog" className={styles.button}>
          До каталогу
        </Link>
      </div>
    </section>
  );
}