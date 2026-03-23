document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Lógica do Botão Voltar ao Topo e Scroll Reveal ---
    const backToTopBtn = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('active');
        } else {
            backToTopBtn.classList.remove('active');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Reveal animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    const hiddenElements = document.querySelectorAll('.reveal');
    hiddenElements.forEach((el) => observer.observe(el));


    // --- 2. Lógica dos Sliders de Imagem ---
    
    // Configuração dos sliders (IDs dos sliders no HTML)
    const sliderIds = ['slider-1', 'slider-2', 'slider-3'];
    
    // Objeto para guardar os intervalos de tempo (para podermos parar se quisermos)
    const slideIntervals = {};

    // Inicializar cada slider
    sliderIds.forEach((id, index) => {
        startSlider(id, index + 1);
    });
});

// Função para iniciar um slider específico
function startSlider(sliderId, sliderNum) {
    let slideIndex = 0;
    const sliderContainer = document.getElementById(sliderId);
    if (!sliderContainer) return; // Se não existir na página, sai

    const slides = sliderContainer.querySelectorAll('.slides img');
    const dots = sliderContainer.querySelectorAll('.dot');

    // Função para mudar o slide
    function showSlides() {
        // Remover classe active de todos
        for (let i = 0; i < slides.length; i++) {
            slides[i].classList.remove('active');
            dots[i].classList.remove('active');
        }
        
        slideIndex++;
        if (slideIndex > slides.length) { slideIndex = 1 }

        // Adicionar active ao atual (ajustando indice para array 0-based)
        slides[slideIndex - 1].classList.add('active');
        dots[slideIndex - 1].classList.add('active');
    }

    // Iniciar rotação automática (a cada 4 segundos)
    // Guardamos o intervalo numa variável global para podermos reiniciar se o user clicar
    window['timer' + sliderNum] = setInterval(showSlides, 4000);
}

// Função chamada quando o utilizador clica numa bolinha (dot)
// sliderNum = 1, 2 ou 3 | slideIndex = 0, 1 ou 2 (qual foto quer ver)
function changeSlide(sliderNum, slideIndexToSet) {
    const sliderId = 'slider-' + sliderNum;
    const sliderContainer = document.getElementById(sliderId);
    const slides = sliderContainer.querySelectorAll('.slides img');
    const dots = sliderContainer.querySelectorAll('.dot');

    // Parar o timer automático temporariamente
    clearInterval(window['timer' + sliderNum]);

    // Limpar classes ativas
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active');
        dots[i].classList.remove('active');
    }

    // Ativar o slide selecionado
    slides[slideIndexToSet].classList.add('active');
    dots[slideIndexToSet].classList.add('active');

    // Reiniciar o timer automático (opcional, para continuar a rodar depois do clique)
    // Precisamos ajustar a variável interna do slide atual para a próxima rotação ser correta
    // Mas como o showSlides usa uma variavel local, a solução simples é apenas reiniciar o timer
    // Nota: O showSlides usa slideIndex local, para ser perfeito precisaria de escopo global,
    // mas para este efeito visual simples, reiniciar o timer funciona bem.
    
    window['timer' + sliderNum] = setInterval(() => {
        // Lógica simplificada para continuar a rodar
        let nextIndex = slideIndexToSet + 1;
        if (nextIndex >= slides.length) nextIndex = 0;
        // Chama-se a si mesma recursivamente simulando o auto-play
        changeSlide(sliderNum, nextIndex);
    }, 4000);
}