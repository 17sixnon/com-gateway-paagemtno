// File: /salvamento-web/salvamento-web/src/scripts/carrinho.js

$(document).ready(function() {
    let cartItems = [];
    let totalAmount = 0;

    function updateCartDisplay() {
        const cartContainer = $('.carrinho-itens');
        cartContainer.empty();

        if (cartItems.length === 0) {
            cartContainer.append('<p>Seu carrinho está vazio.</p>');
        } else {
            cartItems.forEach(item => {
                cartContainer.append(`<div class="cart-item">
                    <p>${item.name} - R$ ${item.price.toFixed(2)}</p>
                    <button class="remove-item" data-name="${item.name}">Remover</button>
                </div>`);
            });
        }

        $('.carrinho-total h3').text(`Total: R$ ${totalAmount.toFixed(2)}`);
    }

    function addItemToCart(name, price) {
        cartItems.push({ name, price });
        totalAmount += price;
        updateCartDisplay();
    }

    function removeItemFromCart(name) {
        const itemIndex = cartItems.findIndex(item => item.name === name);
        if (itemIndex > -1) {
            totalAmount -= cartItems[itemIndex].price;
            cartItems.splice(itemIndex, 1);
            updateCartDisplay();
        }
    }

    $(document).on('click', '.remove-item', function() {
        const itemName = $(this).data('name');
        removeItemFromCart(itemName);
    });

    $('#finalizarBtn').click(function() {
        if (cartItems.length === 0) {
            alert('Seu carrinho está vazio. Adicione itens antes de finalizar a compra.');
            return;
        }

        const nome = $('#nome').val();
        const telefone = $('#telefone').val();
        const endereco = $('#endereco').val();

        if (!nome || !telefone || !endereco) {
            alert('Por favor, preencha todos os campos do pedido.');
            return;
        }

        // Aqui você pode integrar com a API de pagamento ou enviar os dados do pedido
        alert('Compra finalizada com sucesso!');
        cartItems = [];
        totalAmount = 0;
        updateCartDisplay();
    });

    // Exemplo de adição de itens ao carrinho
    addItemToCart('Produto 1', 29.99);
    addItemToCart('Produto 2', 49.99);
});