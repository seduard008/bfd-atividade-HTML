// Funções de interatividade para as páginas
function mostrarMensagem() {
    alert('Obrigado por clicar! Esta é uma demonstração de função JavaScript.');
}

function destacarCard(element) {
    element.classList.add('destaque');
}

function removerDestaque(element) {
    element.classList.remove('destaque');
}

function mudaCor(element) {
      const cor = "#" + Math.floor(Math.random()*16777215).toString(16);
      element.style.backgroundColor = cor;
}

function enviarFormulario(event) {
    event.preventDefault();
    alert('Formulário enviado com sucesso! (Esta é uma demonstração)');
    event.target.reset();
}

// Lógica para o menu mobile (funciona em todas as páginas)
document.querySelector('.hamburger').addEventListener('click', function() {
    this.classList.toggle('active');
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('show');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
        const navMenu = document.querySelector('.nav-menu');
        const hamburger = document.querySelector('.hamburger');
        navMenu.classList.remove('show');
        hamburger.classList.remove('active');
    });
});

// Lógica para o contador (somente na página inicial)
function iniciarContador() {
    const contadorSection = document.querySelector('.contador');
    const numeros = document.querySelectorAll('.numero');
    
    if (!contadorSection || numeros.length === 0) return;
    
    let contadorIniciado = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !contadorIniciado) {
                contadorIniciado = true;
                
                numeros.forEach(numero => {
                    const target = parseInt(numero.getAttribute('data-target'));
                    const incremento = Math.ceil(target / 100);
                    let valorAtual = 0;
                    
                    const timer = setInterval(() => {
                        valorAtual += incremento;
                        if (valorAtual >= target) {
                            valorAtual = target;
                            clearInterval(timer);
                        }
                        numero.textContent = valorAtual;
                    }, 20);
                });

                observer.unobserve(contadorSection);
            }
        });
    }, {
        threshold: 0.5
    });

    observer.observe(contadorSection);
}

// Iniciar quando a página carregar
window.addEventListener('load', function() {
    iniciarContador();
});