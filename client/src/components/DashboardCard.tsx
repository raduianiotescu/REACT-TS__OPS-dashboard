import styles from "./DashboardCard.module.css";

type Props = {
  title: string;
  description: string;
  onClick: () => void;
};

export function DashboardCard({ title, description, onClick }: Props) {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>

      <span className={styles.cta}>Open</span>
    </div>
  );
}
