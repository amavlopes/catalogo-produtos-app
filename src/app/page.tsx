import styles from "@/app/styles.module.css";
import Image from "next/image";
import Link from "next/link";

import consulImg from "../../public/assets/consul.webp";

export default function Home() {
  return (
    <>
      <h1 className={styles.titulo}>Lista de Produtos</h1>

      <ul className={styles.produtosLista}>
        <li className={styles.produtoItem}>
          <Link className={styles.produtoLink} href="/">
            <div className={styles.produtoImagemContainer}>
              <Image
                className={styles.produtoImagem}
                src={consulImg}
                fill
                alt=""
                priority
              />
            </div>
            <div className={styles.produtoContainer}>
              <h2 className={styles.produtoTitulo}>Geladeira Consul</h2>
              <p className={styles.produtoDescricao}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </Link>
        </li>

        <li className={styles.produtoItem}>
          <Link className={styles.produtoLink} href="/">
            <div className={styles.produtoImagemContainer}>
              <Image
                className={styles.produtoImagem}
                src={consulImg}
                fill
                alt=""
                priority
              />
            </div>
            <div className={styles.produtoContainer}>
              <h2 className={styles.produtoTitulo}>Geladeira Consul</h2>
              <div className={styles.produtoDescricaoContainer}></div>
              <p className={styles.produtoDescricao}>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                enim ad minim veniam, quis nostrud exercitation ullamco laboris
                nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </Link>
        </li>
      </ul>
    </>
  );
}
