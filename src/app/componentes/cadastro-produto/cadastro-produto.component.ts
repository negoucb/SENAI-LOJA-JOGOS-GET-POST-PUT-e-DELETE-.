import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Produto } from '../../models/produto';
import { ProdutoService } from '../../servicos/produto.service';

@Component({
  selector: 'app-cadastro-produto',
  templateUrl: './cadastro-produto.component.html',
  styleUrls: ['./cadastro-produto.component.css']
})
export class CadastroProdutoComponent implements OnInit {
  produto: Produto = {
    produto: '',
    descricao: '',
    foto: '',
    preco: null
  };
  imagemValida = true;

  constructor(
    private produtoService: ProdutoService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  /** Se a URL tiver :id, carrega o produto para edição. */
  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.produtoService.obterProdutoPorId(Number(id)).subscribe({
        next: (dados) => (this.produto = dados),
        error: () => {
          alert('Produto não encontrado.');
          this.router.navigate(['/painel-principal']);
        }
      });
    }
  }

  /** PUT quando há id (edição); POST quando é um produto novo. */
  salvarProduto(): void {
    if (this.produto.id) {
      this.produtoService.atualizarProduto(this.produto.id, this.produto).subscribe({
        next: () => {
          alert('Produto atualizado com sucesso!');
          this.router.navigate(['/painel-principal']);
        },
        error: () => alert('Erro ao atualizar o produto.')
      });
    } else {
      this.produtoService.adicionarProduto(this.produto).subscribe({
        next: () => {
          alert('Produto cadastrado com sucesso!');
          this.router.navigate(['/painel-principal']);
        },
        error: () => alert('Erro ao cadastrar o produto. Verifique se o JSON-Server está rodando.')
      });
    }
  }
}
