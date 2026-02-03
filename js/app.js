
let totalGeral = 0;
document.getElementById('lista-produtos').innerHTML = '';
document.getElementById('valor-total').textContent = '0';

function adicionar() {
    let produtos = document.getElementById('produto').value;
    let nome = produtos.split('-')[0];
    let valor = produtos.split('R$')[1];
    let quantidade = document.getElementById('quantidade').value;
    let total = document.getElementById('valor-total');

    let preco = quantidade * valor;

    let carrinho = document.getElementById('lista-produtos');
    carrinho.innerHTML = carrinho.innerHTML + `<section class="carrinho__produtos__produto">
          <span class="texto-azul">${quantidade}x</span> ${nome} <span class="texto-azul">R$${preco}</span>
        </section>`

    totalGeral += preco;
    let campoTotal = document.getElementById('valor-total');
    campoTotal.textContent = `R$${totalGeral}`;
    document.get.ElementById('quantidade').value = 0;

}

function limpar() {
    document.getElementById('lista-produtos').innerHTML = '';
    document.getElementById('valor-total').textContent = '0';
    totalGeral = 0;
}