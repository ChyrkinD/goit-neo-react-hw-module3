import styles from "./SearchBox.module.css";

export default function SearchBox({ value, onFilter }) {
  const handleChange = (e) => {
    onFilter(e.target.value);
  };

  return (
    <div className={styles.wrapper}>
      <p>Find contacts by name</p>
      <input type="text" value={value} onChange={handleChange} />
    </div>
  );
}
