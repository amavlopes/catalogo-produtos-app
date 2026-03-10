import { NextResponse } from "next/server";
import { produtos } from "../data";

export async function GET(
  request: Request,
  context: { params: { slug: string } },
) {
  const slug = (await context.params).slug;

  const produto = produtos.find((p) => p.slug === slug);

  if (!produto) {
    return NextResponse.json(
      { message: "Produto não encontrado" },
      { status: 404 },
    );
  }

  return NextResponse.json(produto);
}
