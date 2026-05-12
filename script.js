// 1. GESTÃO DE DADOS (Cards Dinâmicos)
const db_cards = [
    { title: "Energia Limpa", text: "Uso de biogás e painéis solares para autossuficiência energética nas fazendas." },
    { title: "Carbono Zero", text: "Projetos de sequestro de carbono através do plantio direto e manejo de pastagens." },
    { title: "Rastreabilidade", text: "Tecnologia Blockchain para garantir a origem sustentável de cada grão." }
];

// 2. RENDERIZAÇÃO INICIAL
document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('grid-cards');
    
    db_cards.forEach(item => {
        const card = document.createElement('article');
        card.className = 'card reveal';
        card.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.text}</p>
        `;
        grid.appendChild(card);
    });

    initTabs();
    initScrollReveal();
    initContrast();
});

// 3. ACESSIBILIDADE: CONTROLE DE FONTE
let fontSizeBase = 16;
function adjustFont(change) {
    fontSizeBase += (change * 2);
    document.documentElement.style.setProperty('--font-size', fontSizeBase + 'px');
}

// 4. ACESSIBILIDADE: ALTO CONTRASTE
function initContrast() {
    const btn = document.getElementById('btn-contrast');
    btn.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const isPressed = document.body.classList.contains('high-contrast');
        btn.setAttribute('aria-pressed', isPressed);
    });
}

// 5. COMPONENTE: ABAS (TABS)
function initTabs() {
    const tabs = document.querySelectorAll('[role="tab"]');
    const panels = document.querySelectorAll('[role="tabpanel"]');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('aria-controls');

            // Reset
            tabs.forEach(t => t.setAttribute('aria-selected', false));
            panels.forEach(p => p.hidden = true);

            // Activate
            tab.setAttribute('aria-selected', true);
            document.getElementById(target).hidden = false;
        });
    });
}

// 6. ANIMAÇÃO DE SCROLL (REVEAL)
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    // Observa elementos existentes e os novos criados pelo JS
    setTimeout(() => {
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    }, 100);
}
