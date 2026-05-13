// B.1. Base de dados (JSON) 

const data = {
  "produtos": [
    {
      "id": 1,
      "nome": "Smartphone Galaxy S23",
      "preco": 3499.90,
      "categoria": "Smartphones & Tablets",
      "imagem": "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=800&auto=format&fit=crop",
      "descricao": "Smartphone com 128GB de armazenamento, câmera de alta resolução e excelente desempenho.",
      "emEstoque": true
    },
    {
      "id": 2,
      "nome": "Notebook Dell Inspiron 15",
      "preco": 4599.00,
      "categoria": "Computadores",
      "imagem": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop",
      "descricao": "Notebook com processador Intel i7, 16GB de RAM e SSD de 512GB.",
      "emEstoque": false
    },
    {
      "id": 3,
      "nome": "Fone Bluetooth JBL Tune 510BT",
      "preco": 299.90,
      "categoria": "Áudio & Smart Devices",
      "imagem": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      "descricao": "Fone sem fio com bateria de longa duração e som potente.",
      "emEstoque": true
    },
    {
      "id": 4,
      "nome": "Console PlayStation 5",
      "preco": 4299.90,
      "categoria": "Gaming",
      "imagem": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop",
      "descricao": "Console de última geração com gráficos avançados.",
      "emEstoque": true
    },
    {
      "id": 5,
      "nome": "Mouse Gamer Logitech G502",
      "preco": 249.99,
      "categoria": "Periféricos & Acessórios",
      "imagem": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop",
      "descricao": "Mouse gamer com iluminação RGB e alta precisão.",
      "emEstoque": true
    },
    {
      "id": 6,
      "nome": "Smart TV LG 55 Polegadas",
      "preco": 3199.00,
      "categoria": "Displays & Monitores",
      "imagem": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop",
      "descricao": "Smart TV 4K com acesso a aplicativos de streaming.",
      "emEstoque": true
    },
    {
      "id": 7,
      "nome": "Monitor Gamer Samsung Odyssey G5",
      "preco": 1899.90,
      "categoria": "Displays & Monitores",
      "imagem": "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=800&auto=format&fit=crop",
      "descricao": "Monitor gamer curvo com resolução QHD e taxa de atualização de 144Hz.",
      "emEstoque": true
    },
    {
      "id": 8,
      "nome": "Tablet Samsung Galaxy Tab S8",
      "preco": 2799.90,
      "categoria": "Smartphones & Tablets",
      "imagem": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop",
      "descricao": "Tablet com tela de alta resolução e ótimo desempenho.",
      "emEstoque": true
    },
    {
      "id": 9,
      "nome": "Smartwatch Apple Watch Series 9",
      "preco": 3999.00,
      "categoria": "Áudio & Smart Devices",
      "imagem": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop",
      "descricao": "Relógio inteligente com monitoramento de saúde.",
      "emEstoque": true
    },
    {
      "id": 10,
      "nome": "Teclado Mecânico Redragon Kumara",
      "preco": 189.90,
      "categoria": "Periféricos & Acessórios",
      "imagem": "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
      "descricao": "Teclado mecânico compacto com iluminação LED.",
      "emEstoque": true
    },
    {
      "id": 11,
      "nome": "Câmera Canon EOS Rebel T7",
      "preco": 3899.90,
      "categoria": "Fotografia",
      "imagem": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop",
      "descricao": "Câmera DSLR ideal para fotos e vídeos em alta qualidade.",
      "emEstoque": false
    },
    {
      "id": 12,
      "nome": "Caixa de Som Alexa Echo Dot 5",
      "preco": 349.90,
      "categoria": "Áudio & Smart Devices",
      "imagem": "https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=800&auto=format&fit=crop",
      "descricao": "Assistente virtual inteligente com comando de voz.",
      "emEstoque": true
    },
    {
      "id": 13,
      "nome": "Impressora HP DeskJet 2774",
      "preco": 499.90,
      "categoria": "Periféricos & Acessórios",
      "imagem": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800&auto=format&fit=crop",
      "descricao": "Impressora multifuncional com conexão Wi-Fi.",
      "emEstoque": true
    },
    {
      "id": 14,
      "nome": "Roteador Wi-Fi Mesh TP-Link Deco X20",
      "preco": 799.90,
      "categoria": "Computadores",
      "imagem": "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?q=80&w=800&auto=format&fit=crop",
      "descricao": "Sistema Wi-Fi Mesh de alta performance para cobertura completa em casa ou escritório.",
      "emEstoque": true
    },
    {
      "id": 15,
      "nome": "Monitor Gamer AOC Hero 24''",
      "preco": 1199.90,
      "categoria": "Displays & Monitores",
      "imagem": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop",
      "descricao": "Monitor gamer com taxa de atualização de 144Hz.",
      "emEstoque": false
    }
  ]
};

console.log("%c[Sistema] Mini Ecommerce inicializado com sucesso!", "color: blue; font-weight: bold; font-size: 14px;");
console.log(`[Database] Total de produtos carregados: ${data.produtos.length}`);

// B.2. Seleção de elementos (DOM)

// Selecionando elementos com getElementById
const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");
const btnRender = document.getElementById("btnRender");

// Selecionando elementos com querySelector
const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");

// Selecionando elementos com querySelectorAll
const initialCards = document.querySelectorAll(".card"); 

// B.3. Funções obrigatórias

function formatPrice(preco) {
  return preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function createProductCard(produto) {
  const card = document.createElement('div');
  card.classList.add('card');
  card.setAttribute('data-id', produto.id);

  // Ajuste visual obrigatório (opacidade reduzida se sem estoque)
  card.style.opacity = produto.emEstoque ? "1" : "0.6";

  card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/250x180?text=Imagem+Indisponível'">
      <span class="category-badge">${produto.categoria}</span>
      <h3>${produto.nome}</h3>
      <p class="price">${formatPrice(produto.preco)}</p>
      <div class="card-buttons"></div>
  `;

  const btnContainer = card.querySelector('.card-buttons');

  const btnVerDetalhes = document.createElement('button');
  btnVerDetalhes.textContent = "Ver detalhes";
  btnVerDetalhes.classList.add('details-btn');

  btnVerDetalhes.addEventListener('click', () => { // B.4 Evento Clique
    console.log(`[Ação] Botão 'Ver Detalhes' clicado para: ${produto.nome} (ID: ${produto.id})`);
    showProductDetails(produto);
  });

  const btnDestacar = document.createElement('button');
  btnDestacar.textContent = "Destacar";
  btnDestacar.classList.add('highlight-btn');

  btnDestacar.addEventListener('click', () => { // B.4 Evento Clique
    card.classList.toggle('highlight');
    const isHighlighted = card.classList.contains('highlight');
    console.log(`[Destaque] Produto ${produto.nome} -> Status: ${isHighlighted ? 'DESTACADO' : 'NORMAL'}`);
  });

  btnContainer.appendChild(btnVerDetalhes);
  btnContainer.appendChild(btnDestacar);

  return card;
}

function renderProducts(produtos) {
  productList.innerHTML = ""; 

  if(produtos.length === 0) {
    productList.innerHTML = "<p>Nenhum produto encontrado.</p>";
    return;
  }

  produtos.forEach(produto => {
    const cardElement = createProductCard(produto);
    productList.appendChild(cardElement);
  });

  // B.5. Uso de querySelectorAll 
  const cardsRenderizados = document.querySelectorAll('.card');

  console.group("%cListagem de data-id via querySelectorAll", "color: green; font-weight: bold;");
  console.log(`Total de cards renderizados no DOM: ${cardsRenderizados.length}`);
  cardsRenderizados.forEach(card => {
    console.log(`Elemento Card encontrado | data-id extraído: %c${card.getAttribute('data-id')}`, "color: #ff9800; font-weight: bold;");
  });
  console.groupEnd();
}

function renderCategories() {
  // Cria um array só com categorias e usa o Set para remover duplicados
  const categoriasUnicas = [...new Set(data.produtos.map(p => p.categoria))];
  
  categoriasUnicas.forEach(categoria => {
    const option = document.createElement('option');
    option.value = categoria;
    option.textContent = categoria;
    categorySelect.appendChild(option);
  });
  console.log(`[Filtro] Categorias carregadas no select: ${categoriasUnicas.join(", ")}`);
}

function showProductDetails(produto) {
  const statusText = produto.emEstoque ? 'Em Estoque' : 'Esgotado';
  const statusClass = produto.emEstoque ? 'in-stock' : 'out-of-stock';

  productDetails.innerHTML = `
      <h2>${produto.nome}</h2>
      <img src="${produto.imagem}" class="detail-img" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/300x200?text=Sem+Imagem'">
      <p><strong>Preço:</strong> <span style="color:#28a745; font-size: 1.2rem; font-weight:bold;">${formatPrice(produto.preco)}</span></p>
      <p><strong>Categoria:</strong> ${produto.categoria}</p>
      <p><strong>Status:</strong> <span class="status-badge ${statusClass}">${statusText}</span></p>
      <p style="margin-top: 15px;"><strong>Descrição:</strong><br>${produto.descricao}</p>
  `;
}

function filterProducts() {
  const termoBusca = searchInput.value.toLowerCase();
  const categoriaSelecionada = categorySelect.value;

  console.log(`[Filtro] Buscando por: "${termoBusca}" | Categoria: "${categoriaSelecionada}"`);

  const produtosFiltrados = data.produtos.filter(produto => {
    const matchBusca = produto.nome.toLowerCase().includes(termoBusca);
    const matchCategoria = categoriaSelecionada === "Todas" || produto.categoria === categoriaSelecionada;
    
    return matchBusca && matchCategoria;
  });

  renderProducts(produtosFiltrados);
}

// B.4. Listeners / Eventos
searchInput.addEventListener('input', filterProducts);
categorySelect.addEventListener('change', filterProducts);

btnRender.addEventListener('click', () => {
  console.warn("[Comando] Reiniciando catálogo e limpando filtros.");
  
  searchInput.value = "";
  categorySelect.value = "Todas";
  renderProducts(data.produtos);
  
  productDetails.innerHTML = `
      <h2>Detalhes do Produto</h2>
      <div class="empty-state">
          <p>Clique no botão <strong>"Ver detalhes"</strong> em um produto para visualizar suas informações completas aqui.</p>
      </div>
  `;
});

// Inicialização da página
renderCategories();
renderProducts(data.produtos);