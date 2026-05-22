const jogos = [
    { id: 1, nome: "Cyber Nexus 2077", preco: 199.90, precoOld: 299.90, categoria: "rpg", img: "https://placehold.co/400x250/800080/fff?text=Cyber+Nexus" },
    { id: 2, nome: "FIFA Champions 26", preco: 249.90, precoOld: null, categoria: "esporte", img: "https://placehold.co/400x250/111184/fff?text=FIFA+26" },
    { id: 3, nome: "Call of Duty: Warzone", preco: 0, precoOld: null, categoria: "acao", img: "https://placehold.co/400x250/000/fff?text=Warzone" },
    { id: 4, nome: "Elden Ring II", preco: 279.90, precoOld: 349.90, categoria: "rpg", img: "https://placehold.co/400x250/4B0082/fff?text=Elden+Ring" },
    { id: 5, nome: "GTA V", preco: 349.90, precoOld: null, categoria: "acao", img: "https://placehold.co/400x250/8B0000/fff?text=GTA+VI" },
    { id: 6, nome: "Forza Horizon 6", preco: 229.90, precoOld: 289.90, categoria: "esporte", img: "https://placehold.co/400x250/FF8C00/fff?text=Forza+6" }
];

let carrinho = [];
const gamesGrid = document.getElementById('games-grid');
const cartModal = document.getElementById('cart-modal');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const cartCount = document.querySelector('.cart-count');

function renderJogos(filtro = 'todos', busca = '') {
    gamesGrid.innerHTML = '';
    
    let jogosFiltrados = jogos.filter(jogo => {
        const matchCategoria = filtro === 'todos' || 
                               jogo.categoria === filtro || 
                               (filtro === 'promocao' && jogo.precoOld);
        const matchBusca = jogo.nome.toLowerCase().includes(busca.toLowerCase());
        return matchCategoria && matchBusca;
    });

    jogosFiltrados.forEach(jogo => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.innerHTML = `
            <img src="${jogo.img}" alt="${jogo.nome}" class="game-img">
            <div class="game-info">
                <span class="game-tag">${jogo.categoria.toUpperCase()}</span>
                <h3>${jogo.nome}</h3>
                <div class="game-price">
                    ${jogo.precoOld ? `<span class="price-old">R$ ${jogo.precoOld.toFixed(2)}</span>` : ''}
                    <span class="price-current">${jogo.preco === 0 ? 'GRÁTIS' : `R$ ${jogo.preco.toFixed(2)}`}</span>
                </div>
                <button class="buy-btn" onclick="addCarrinho(${jogo.id})">
                    <i class='bx bxs-cart-add'></i> Adicionar
                </button>
            </div>
        `;
        gamesGrid.appendChild(card);
    });
}

function addCarrinho(id) {
    const jogo = jogos.find(j => j.id === id);
    const itemExistente = carrinho.find(item => item.id === id);
    
    if (itemExistente) {
        itemExistente.qtd++;
    } else {
        carrinho.push({...jogo, qtd: 1});
    }
    
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const totalItens = carrinho.reduce((sum, item) => sum + item.qtd, 0);
    cartCount.textContent = totalItens;
    
    if (carrinho.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Carrinho vazio</p>';
        cartTotal.textContent = 'R$ 0,00';
        return;
    }

    cartItems.innerHTML = '';
    let total = 0;

    carrinho.forEach(item => {
        total += item.preco * item.qtd;
        const div = document.createElement('div');
        div.className = 'cart-item';
        div.innerHTML = `
            <img src="${item.img}" alt="${item.nome}">
            <div class="cart-item-info">
                <h4>${item.nome}</h4>
                <p>R$ ${item.preco.toFixed(2)} x ${item.qtd}</p>
            </div>
            <button class="remove-item" onclick="removerItem(${item.id})">
                <i class='bx bx-trash'></i>
            </button>
        `;
        cartItems.appendChild(div);
    });

    cartTotal.textContent = `R$ ${total.toFixed(2)}`;
}

function removerItem(id) {
    carrinho = carrinho.filter(item => item.id !== id);
    atualizarCarrinho();
}

document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderJogos(btn.dataset.filter, document.getElementById('search-input').value);
    });
});

document.getElementById('search-input').addEventListener('input', (e) => {
    const filtroAtivo = document.querySelector('.filter-btn.active').dataset.filter;
    renderJogos(filtroAtivo, e.target.value);
});

document.getElementById('cart-button').addEventListener('click', () => {
    cartModal.classList.add('active');
});

document.getElementById('close-cart').addEventListener('click', () => {
    cartModal.classList.remove('active');
});

document.getElementById('logout').addEventListener('click', () => {
    window.location.href = 'index.html'; // nome do seu arquivo de login
});

renderJogos();