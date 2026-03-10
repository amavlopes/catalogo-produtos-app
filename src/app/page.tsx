import styles from "@/app/styles.module.css";
import Image from "next/image";
import Link from "next/link";

interface ProdutoProps {
  id: number;
  slug: string;
  titulo: string;
  descricao: string;
  imagem: string;
}

async function delayFetch(url: string, delay: number) {
  await new Promise((resolve) => setTimeout(resolve, delay));
  const response = await fetch(url);
  return response.json();
}

async function getProdutos() {
  const produtos = await delayFetch("http://localhost:3000/api/produtos", 200);
  return produtos;
}

export default async function Home() {
  const produtos: ProdutoProps[] = await getProdutos();

  return (
    <>
      <h1 className="titulo">Lista de Produtos</h1>

      <ul className={styles.produtosLista}>
        {produtos.map((produto) => (
          <li key={produto.id} className={styles.produtoItem}>
            <Link
              className={styles.produtoLink}
              href={`produtos/${produto.slug}`}
            >
              <div className={styles.produtoImagemContainer}>
                {produto.imagem && (
                  <Image
                    className={styles.produtoImagem}
                    src={produto.imagem}
                    fill
                    alt={produto.titulo}
                    priority
                  />
                )}
              </div>
              <div className={styles.produtoContainer}>
                <h2 className={styles.produtoTitulo}>{produto.titulo}</h2>
                <p className={styles.produtoDescricao}>{produto.descricao}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
