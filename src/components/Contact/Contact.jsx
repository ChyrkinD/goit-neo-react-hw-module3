import styles from "./Contact.module.css";

export default function Contact({ data, onDelete }) {
  return (
    <div className={styles.contact}>
      <div>
        <div className={styles.label}>👤 {data.name}</div>
        <div className={styles.label}>📞 {data.number}</div>
      </div>
      <button className={styles.button} onClick={() => onDelete(data.id)}>
        Delete
      </button>
    </div>
  );
}
