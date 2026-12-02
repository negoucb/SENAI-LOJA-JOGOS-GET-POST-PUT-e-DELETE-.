import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProdutoService } from './produto.service';

describe('ProdutoService', () => {
  let service: ProdutoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [HttpClientTestingModule] });
    service = TestBed.inject(ProdutoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('obterProdutos faz GET em /produtos', () => {
    service.obterProdutos().subscribe(lista => expect(lista.length).toBe(1));
    const req = http.expectOne('http://localhost:3000/produtos');
    expect(req.request.method).toBe('GET');
    req.flush([{ id: 1, produto: 'Jogo', descricao: 'd', foto: 'x.png', preco: 10 }]);
  });

  it('adicionarProduto faz POST em /produtos', () => {
    const novo = { produto: 'Jogo', descricao: 'd', foto: 'x.png', preco: 10 };
    service.adicionarProduto(novo).subscribe();
    const req = http.expectOne('http://localhost:3000/produtos');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(novo);
    req.flush({ id: 2, ...novo });
  });

  it('atualizarProduto faz PUT e deletarProduto faz DELETE em /produtos/:id', () => {
    const p = { id: 3, produto: 'Jogo', descricao: 'd', foto: 'x.png', preco: 10 };
    service.atualizarProduto(3, p).subscribe();
    expect(http.expectOne('http://localhost:3000/produtos/3').request.method).toBe('PUT');
    service.deletarProduto(3).subscribe();
    expect(http.expectOne('http://localhost:3000/produtos/3').request.method).toBe('DELETE');
  });
});
