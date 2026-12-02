/** Estrutura de um produto (jogo) conforme o db.json do JSON-Server. */
export interface Produto {
  id?: number;
  produto: string;
  descricao: string;
  foto: string;
  preco: number | null;
}
