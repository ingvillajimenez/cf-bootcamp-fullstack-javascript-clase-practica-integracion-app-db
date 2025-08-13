import styles from "./Header.module.css";

export default function BlogHeader() {
  return (
    <header className={styles.header}>
      <h1>CF Blog</h1>
      <nav>
        <a href="/blog">Inicio</a>
        <a href="#">Iniciar sesion</a>
      </nav>
    </header>
  );
}
