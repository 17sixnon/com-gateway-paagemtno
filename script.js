$(document).ready(function () {
    $('#mobile_btn').on('click', function () {
        $('#mobile_menu').toggleClass('active');
        $('#mobile_btn').find('i').toggleClass('fa-x');
    });
});

// Detectar se é dispositivo móvel (iOS ou Android)
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Sabores por produto
const productFlavors = {
    "IGNITE V80 8K (NOVA EDIÇÃO)": ["Morango", "Uva", "Maçã Verde", "Cereja"],
    "IGNITE V55 5K": ["Banana", "Laranja", "Limão", "Abacaxi"],
    "NICSALT BLACK SHEEP": ["Caramelo", "Baunilha", "Chocolate", "Café"],
    "REFIL ELFBAR EW 16K": ["Menta", "Hortelã", "Eucalipto", "Gengibre"]
};

// Função para abrir modal do produto
function abrirModalProduto(produtoDiv) {
    const produto = produtoDiv.querySelector('.Produto-title').innerText;
    const descricao = produtoDiv.querySelector('.Produto-description').innerText;
    const preco = produtoDiv.querySelector('h4').innerText;
    const imagem = produtoDiv.querySelector('.Produto-image').src;

    // Preencher modal
    document.getElementById('modalTitle').innerText = produto;
    document.getElementById('modalImage').src = imagem;
    document.getElementById('modalDescription').innerText = descricao;
    document.getElementById('modalPrice').innerText = preco;

    // Sabores
    const flavorsList = document.getElementById('flavorsList');
    flavorsList.innerHTML = '';
    const flavors = productFlavors[produto] || ["Variedade de sabores"];
    flavors.forEach(flavor => {
        const li = document.createElement('li');
        li.innerText = flavor;
        li.addEventListener('click', function() {
            // Remover seleção de outros
            document.querySelectorAll('#flavorsList li').forEach(item => item.classList.remove('selected'));
            // Adicionar seleção a este
            this.classList.add('selected');
        });
        flavorsList.appendChild(li);
    });

    // Mostrar modal
    document.getElementById('productModal').style.display = 'block';
}

// Em dispositivos móveis, clicar no produto abre o modal
if (isMobileDevice()) {
    document.querySelectorAll('.Produto').forEach(produto => {
        produto.addEventListener('click', function() {
            abrirModalProduto(this);
        });
    });
}

document.querySelectorAll('.fa-basket-shopping').forEach(botao => {
    botao.addEventListener('click', function (e) {
        // Prevenir propagação em dispositivos móveis
        if (isMobileDevice()) {
            e.stopPropagation();
        }
        
        const produtoDiv = this.closest('.Produto');
        abrirModalProduto(produtoDiv);
    });
});

// Fechar modal
document.querySelector('.close').addEventListener('click', function() {
    document.getElementById('productModal').style.display = 'none';
});

window.addEventListener('click', function(event) {
    if (event.target == document.getElementById('productModal')) {
        document.getElementById('productModal').style.display = 'none';
    }
});

// Calcular frete
document.getElementById('calculateFreteBtn').addEventListener('click', async function() {
    const cep = document.getElementById('cepInput').value;
    if (cep.length === 8 && /^\d+$/.test(cep)) {
        // Verificar se é CEP de Curitiba (começa com 8)
        if (!cep.startsWith('8')) {
            document.getElementById('freteResult').innerText = 'Entrega disponível apenas em Curitiba.';
            return;
        }

        // Endereço fixo do usuário
        const enderecoUsuario = 'R. Delegado Ricardo Taborda Ribas, 245 - Ganchinho, Curitiba - PR, 81935-478';

        // Chave API do Google Maps (substitua pela sua chave)
        const apiKey = 'SUA_CHAVE_API_GOOGLE_MAPS_AQUI';

        try {
            // Buscar dados do CEP via ViaCEP
            const viaCepResponse = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
            const viaCepData = await viaCepResponse.json();
            if (viaCepData.erro || !viaCepData.logradouro) {
                document.getElementById('freteResult').innerText = 'CEP inválido ou não encontrado.';
                return;
            }
            const enderecoCep = `${viaCepData.logradouro}, ${viaCepData.bairro}, ${viaCepData.localidade} - ${viaCepData.uf}`;

            // Geocodificar endereço do CEP
            const cepResponse = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(enderecoCep)}&key=${apiKey}`);
            const cepData = await cepResponse.json();
            if (cepData.status !== 'OK') {
                document.getElementById('freteResult').innerText = 'Erro ao geocodificar CEP.';
                return;
            }
            const cepLatLng = cepData.results[0].geometry.location;

            // Geocodificar endereço do usuário
            const enderecoResponse = await fetch(`https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(enderecoUsuario)}&key=${apiKey}`);
            const enderecoData = await enderecoResponse.json();
            if (enderecoData.status !== 'OK') {
                document.getElementById('freteResult').innerText = 'Erro ao geocodificar endereço.';
                return;
            }
            const enderecoLatLng = enderecoData.results[0].geometry.location;

            // Calcular distância
            const distanceResponse = await fetch(`https://maps.googleapis.com/maps/api/distancematrix/json?origins=${cepLatLng.lat},${cepLatLng.lng}&destinations=${enderecoLatLng.lat},${enderecoLatLng.lng}&key=${apiKey}`);
            const distanceData = await distanceResponse.json();
            if (distanceData.status !== 'OK' || distanceData.rows[0].elements[0].status !== 'OK') {
                document.getElementById('freteResult').innerText = 'Erro ao calcular distância.';
                return;
            }
            const distanciaKm = distanceData.rows[0].elements[0].distance.value / 1000; // em km

            // Calcular frete: R$ 5 bandeirada + R$ 2.50 por km (baseado em Uber aproximado)
            const frete = 5 + (distanciaKm * 2.5);
            document.getElementById('freteResult').innerText = `Frete: R$${frete.toFixed(2)} (distância: ${distanciaKm.toFixed(2)} km)`;

            // Salvar frete no localStorage
            localStorage.setItem('freteCalculado', frete.toFixed(2));
        } catch (error) {
            document.getElementById('freteResult').innerText = 'Erro ao calcular frete. Tente novamente.';
            console.error(error);
        }
    } else {
        document.getElementById('freteResult').innerText = 'CEP inválido. Digite 8 dígitos.';
    }
});

// Fazer pedido
document.getElementById('orderBtn').addEventListener('click', function() {
    const produto = document.getElementById('modalTitle').innerText;
    const precoTexto = document.getElementById('modalPrice').innerText;
    const preco = Number(precoTexto.replace("R$", "").replace(",", "."));
    const imagem = document.getElementById('modalImage').src;
    const descricao = document.getElementById('modalDescription').innerText;

    // Pegar sabor selecionado
    const selectedFlavor = document.querySelector('#flavorsList li.selected');
    if (!selectedFlavor) {
        showNotification('É obrigatório selecionar um sabor antes de fazer o pedido.');
        return;
    }
    const sabor = selectedFlavor.innerText;

    // Pegar frete se calculado
    const frete = localStorage.getItem('freteCalculado') ? Number(localStorage.getItem('freteCalculado')) : 0;

    // Salvar no localStorage
    const item = { produto, preco, imagem, descricao, sabor, frete };
    localStorage.setItem('carrinhoItem', JSON.stringify(item));

    // Redirecionar para carrinho
    window.location.href = 'carrinho.html';
});

// Função para mostrar notificação
function showNotification(message) {
    const notification = document.getElementById('notification');
    const messageSpan = document.getElementById('notificationMessage');
    messageSpan.textContent = message;
    notification.classList.add('show');

    // Esconder após 3 segundos ou ao clicar no fechar
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);

    document.getElementById('closeNotification').addEventListener('click', function() {
        notification.classList.remove('show');
    });
}

async function checkoutExample() {
  const items = [
    { name: 'Pod Exemplo', unit_amount: 29.90, quantity: 1 }
  ];
  const res = await fetch('/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ items })
  });
  const data = await res.json();
  if (data.url) window.location = data.url;
}
// ligar ao botão:
// document.querySelector('#btn-checkout').addEventListener('click', checkoutExample);