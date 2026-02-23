document.addEventListener('DOMContentLoaded', function() {
    const item = JSON.parse(localStorage.getItem('carrinhoItem'));
    if (item) {
        const carrinhoItens = document.querySelector('.carrinho-itens');
        carrinhoItens.innerHTML = `
            <div class="carrinho-item">
                <img src="${item.imagem}" alt="${item.produto}" style="width: 100px; height: 100px;">
                <div>
                    <h4>${item.produto} - Sabor: ${item.sabor}</h4>
                    <p>${item.descricao}</p>
                    <p>Preço: R$ ${item.preco.toFixed(2)}</p>
                    ${item.frete > 0 ? `<p>Frete: R$ ${item.frete.toFixed(2)}</p>` : ''}
                </div>
            </div>
        `;
        const total = item.preco + (item.frete || 0);
        document.querySelector('.carrinho-total h3').innerText = `Total: R$ ${total.toFixed(2)}`;
    }

    // Botão finalizar
    document.getElementById('finalizarBtn').addEventListener('click', async function() {
        const item = JSON.parse(localStorage.getItem('carrinhoItem'));
        if (!item) {
            alert('Carrinho vazio!');
            return;
        }

        const nome = document.getElementById('nome').value;
        const telefone = document.getElementById('telefone').value;
        const endereco = document.getElementById('endereco').value;

        if (!nome || !telefone || !endereco) {
            alert('Preencha todos os campos!');
            return;
        }

        const pedido = {
            produto: item.produto,
            preco: item.preco,
            telefone,
            sabor: item.sabor,
            frete: item.frete || 0,
            endereco,
            nome
        };

        try {
            // <-- USAR URL RELATIVA (remove hardcoded localhost)
            const response = await fetch('/pedido', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(pedido)
            });

            if (response.ok) {
                alert('Pedido enviado com sucesso!');
                localStorage.removeItem('carrinhoItem');
                localStorage.removeItem('freteCalculado');
                window.location.href = 'index.html';
            } else {
                const err = await response.json().catch(()=>({ erro: 'Resposta inválida do servidor' }));
                console.error('Erro /pedido:', err);
                alert(err.erro || 'Erro ao enviar pedido. Tente novamente.');
            }
        } catch (error) {
            console.error('Falha na requisição /pedido:', error);
            alert('Erro de conexão. Verifique se o servidor está rodando e abra a página via http://localhost:3000/carrinho.html');
        }
    });
});