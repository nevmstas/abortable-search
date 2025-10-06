import styles from "./SearchTemplate.module.css";

const SearchTemplate = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className={styles.main}>
      <header className={styles.header}>
        <h1 className={styles.h1}>Search</h1>
        <p className={styles.sub}>
          Enter your query — results load as you type.
        </p>
      </header>
      {children}
    </main>
  );
};

export default SearchTemplate;
