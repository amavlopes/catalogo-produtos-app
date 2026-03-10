import styles from "@/components/header/styles.module.css";
import Link from "next/link";

export function Header() {
  return (
    <header className={styles.header}>
      <section className={styles.headerConteudo}>
        <nav className={styles.navegacao}>
          <Link href="/">
            <h1 className={styles.logo}>
              Meus<span>Produtos</span>
            </h1>
          </Link>
        </nav>

        <button className={styles.botaoLogin}>Acessar Perfil</button>
      </section>
    </header>
  );
}
