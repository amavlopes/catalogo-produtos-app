import Image from "next/image";
import styles from "@/app/produtos/[slug]/styles.module.css";
import Produto from "@/interfaces/produto";

type Props = {
  params: Promise<{ slug: string }>;
};

export default async function ProdutoDetalhe(props: Props) {
  const { params } = await props;

  const slug = (await params).slug;

  if (!slug) return <p>Produto não encontrado</p>;

  const res = await fetch(`http://localhost:3000/api/produtos/${slug}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) return <p>Produto não encontrado</p>;

  const produto: Produto = await res.json();

  return (
    <>
      <h1 className="titulo">Detalhes</h1>

      <div className={styles.produtoItem}>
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
      </div>
    </>
  );
}
