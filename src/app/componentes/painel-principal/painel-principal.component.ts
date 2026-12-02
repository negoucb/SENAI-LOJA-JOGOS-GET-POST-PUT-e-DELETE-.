import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Produto } from '../../models/produto';
import { ProdutoService } from '../../servicos/produto.service';

@Component({
  selector: 'app-painel-principal',
  templateUrl: './painel-principal.component.html',
  styleUrls: ['./painel-principal.component.css']
})
export class PainelPrincipalComponent implements OnInit {
  produtos: Produto[] = [];
  carregando = false;
  erro = '';

  constructor(private produtoService: ProdutoService, private router: Router) {}

  ngOnInit(): void {
    this.listarProdutos();
  }

  /** GET: busca os produtos na API. */
  listarProdutos(): void {
    this.carregando = true;
    this.erro = '';
    this.produtoService.obterProdutos().subscribe({
      next: (dados) => {
        this.produtos = dados;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Não foi possível carregar os produtos. Verifique se o JSON-Server está rodando (npm run api).';
        this.carregando = false;
      }
    });
  }

  /** DELETE: remove o produto após confirmação e atualiza a lista. */
  excluirProduto(id: number | undefined): void {
    if (id === undefined) { return; }
    if (confirm('Deseja realmente excluir este produto?')) {
      this.produtoService.deletarProduto(id).subscribe({
        next: () => {
          alert('Produto excluído com sucesso!');
          this.listarProdutos();
        },
        error: () => alert('Erro ao excluir o produto.')
      });
    }
  }

  /** Abre o formulário de cadastro em modo edição (/cadastro-produto/:id). */
  editarProduto(id: number | undefined): void {
    if (id === undefined) { return; }
    this.router.navigate(['/cadastro-produto', id]);
  }
}
