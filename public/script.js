// B.1. Base de dados (JSON) 

const data = {
  "produtos": [
    {
      "id": 1,
      "nome": "Smartphone Galaxy S23",
      "preco": 3499.90,
      "categoria": "Celulares",
      "imagem": "https://images.unsplash.com/photo-1678911820864-e2c567c655d7?q=80&w=800&auto=format&fit=crop",
      "descricao": "Smartphone com 128GB de armazenamento, câmera de alta resolução e excelente desempenho.",
      "emEstoque": true
    },
    {
      "id": 2,
      "nome": "Notebook Dell Inspiron 15",
      "preco": 4599.00,
      "categoria": "Notebooks",
      "imagem": "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?q=80&w=800&auto=format&fit=crop",
      "descricao": "Notebook com processador Intel i7, 16GB de RAM e SSD de 512GB.",
      "emEstoque": false
    },
    {
      "id": 3,
      "nome": "Fone Bluetooth JBL Tune 510BT",
      "preco": 299.90,
      "categoria": "Áudio",
      "imagem": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop",
      "descricao": "Fone sem fio com bateria de longa duração e som potente.",
      "emEstoque": true
    },
    {
      "id": 4,
      "nome": "Console PlayStation 5",
      "preco": 4299.90,
      "categoria": "Games",
      "imagem": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=800&auto=format&fit=crop",
      "descricao": "Console de última geração com gráficos avançados.",
      "emEstoque": true
    },
    {
      "id": 5,
      "nome": "Mouse Gamer Logitech G502",
      "preco": 249.99,
      "categoria": "Periféricos",
      "imagem": "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?q=80&w=800&auto=format&fit=crop",
      "descricao": "Mouse gamer com iluminação RGB e alta precisão.",
      "emEstoque": true
    },
    {
      "id": 6,
      "nome": "Smart TV LG 55 Polegadas",
      "preco": 3199.00,
      "categoria": "TVs",
      "imagem": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=800&auto=format&fit=crop",
      "descricao": "Smart TV 4K com acesso a aplicativos de streaming.",
      "emEstoque": true
    },
    {
      "id": 7,
      "nome": "Monitor Gamer Samsung Odyssey G5",
      "preco": 1899.90,
      "categoria": "Monitores",
      "imagem": "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=800&auto=format&fit=crop",
      "descricao": "Monitor gamer curvo com resolução QHD e taxa de atualização de 144Hz.",
      "emEstoque": true
    },
    {
      "id": 8,
      "nome": "Tablet Samsung Galaxy Tab S8",
      "preco": 2799.90,
      "categoria": "Tablets",
      "imagem": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=800&auto=format&fit=crop",
      "descricao": "Tablet com tela de alta resolução e ótimo desempenho.",
      "emEstoque": true
    },
    {
      "id": 9,
      "nome": "Smartwatch Apple Watch Series 9",
      "preco": 3999.00,
      "categoria": "Wearables",
      "imagem": "https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=800&auto=format&fit=crop",
      "descricao": "Relógio inteligente com monitoramento de saúde.",
      "emEstoque": true
    },
    {
      "id": 10,
      "nome": "Teclado Mecânico Redragon Kumara",
      "preco": 189.90,
      "categoria": "Periféricos",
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
      "categoria": "Casa Inteligente",
      "imagem": "https://images.unsplash.com/photo-1543512214-318c7553f230?q=80&w=800&auto=format&fit=crop",
      "descricao": "Assistente virtual inteligente com comando de voz.",
      "emEstoque": true
    },
    {
      "id": 13,
      "nome": "Impressora HP DeskJet 2774",
      "preco": 499.90,
      "categoria": "Impressoras",
      "imagem": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?q=80&w=800&auto=format&fit=crop",
      "descricao": "Impressora multifuncional com conexão Wi-Fi.",
      "emEstoque": true
    },
    {
      "id": 14,
      "nome": "Ventilador Arno Turbo Silence",
      "preco": 229.90,
      "categoria": "Eletrodomésticos",
      "imagem": "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?q=80&w=800&auto=format&fit=crop",
      "descricao": "Ventilador silencioso com alta potência e oscilação.",
      "emEstoque": true
    },
    {
      "id": 15,
      "nome": "Monitor Gamer AOC Hero 24''",
      "preco": 1199.90,
      "categoria": "Monitores",
      "imagem": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=800&auto=format&fit=crop",
      "descricao": "Monitor gamer com taxa de atualização de 144Hz.",
      "emEstoque": false
    }
  ]
}