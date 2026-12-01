import BaseMap from "../../map/BaseMap/BaseMap";

import styles from "./MapPreview.module.css";

export default function MapPreview() {
  
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <h2>پناهگاه‌های اطراف شما</h2>

        <span className={styles.status}>
          <span className={styles.statusDot} />
          نقشه ارومیه
        </span>
      </div>

      <div className={styles.map}>
        <BaseMap/>
      </div>

      <div className={styles.footer}>
        <p className={styles.description}>
         موقعیت کاربر و پناهگاه‌ها در مراحل بعدی به نقشه اضافه می‌شوند.
        </p>
      </div>
    </section>
  );
}
