import BaseMap from "../../map/BaseMap/BaseMap";
import styles from "./RouteMapPreview.module.css";

export default function RouteMapPreview() {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <h2>نمای مسیر</h2>
          <p>نمایش مسیر پیشنهادی روی نقشه شهر ارومیه</p>
        </div>

        <span className={styles.status}>
          نقشه ارومیه
        </span>
      </div>

      <div className={styles.map}>
          <BaseMap/>
      </div>
    </section>
  );
}
