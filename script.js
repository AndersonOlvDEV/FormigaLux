// Variável global para rastrear o número de itens no carrinho
let cartCount = 0;

// 1. Função que será executada ao clicar no botão "Adicionar ao Carrinho"
function addToCart(event) {
    // Incrementa o contador
    cartCount++;

    // 2. Atualiza o texto do carrinho no cabeçalho
    updateCartDisplay();

    // Opcional: Efeito visual para mostrar que algo foi adicionado
    alert("🐜 Pantufa adicionada ao carrinho! Total: " + cartCount + " par(es).");
}

// 3. Função para atualizar o elemento visual do carrinho
function updateCartDisplay() {
    // Seleciona o elemento do carrinho no cabeçalho
    // Ele tem o texto original "🛒 (0)"
    const cartLink = document.querySelector('nav ul li a[href="#carrinho"]');

    if (cartLink) {
        // Atualiza o conteúdo do link com o novo número de itens
        cartLink.textContent = `🛒 (${cartCount})`;
    }
}

// 4. Espera o HTML carregar completamente antes de adicionar os "ouvintes de eventos"
document.addEventListener('DOMContentLoaded', () => {

    // Seleciona todos os botões com a classe 'add-to-cart'
    const addButtons = document.querySelectorAll('.add-to-cart');

    // Itera sobre a lista de botões e adiciona o "ouvinte de clique" em cada um
    addButtons.forEach(button => {
        button.addEventListener('click', addToCart);
        // --- Código para o Menu Responsivo ---

        // Seleciona o botão e o elemento de navegação
        const menuToggle = document.querySelector('.menu-toggle');
        const mainNav = document.querySelector('.main-nav');

        // Adiciona um ouvinte de evento para o clique no botão
        menuToggle.addEventListener('click', () => {
            // Alterna a classe 'open' na navegação
            // Se a classe existir, remove. Se não existir, adiciona.
            mainNav.classList.toggle('open');
        });

        // Opcional: Fechar o menu ao clicar em um link (boa prática em mobile)
        const navLinks = document.querySelectorAll('.main-nav a');

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Verifica se o menu está aberto antes de tentar fechar
                if (mainNav.classList.contains('open')) {
                    mainNav.classList.remove('open');
                }
            });
        });
        // ------------------------------------
    });
});