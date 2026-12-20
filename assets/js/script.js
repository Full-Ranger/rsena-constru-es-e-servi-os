/**
 * R-SENA Construções e Serviços
 * Main Script - Premium Interactivity (Optimized for WebP)
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Data Management ---
    const projects = [
        {
            id: 'obra-florais-chapada',
            title: 'Obra Condomínio Florais Chapada',
            location: 'Condomínio Florais, Chapada dos Guimarães - MT',
            status: 'Em Execução',
            category: 'execucao',
            categories: ['residencial', 'execucao'],
            typeLabel: 'Condomínio Fechado • Alto Padrão',
            description: 'Construção residencial de alto padrão em andamento no Condomínio Florais, em Chapada dos Guimarães. Execução completa desde as fundações, vigas baldrame e concretagem de laje até a estruturação do segundo pavimento, alvenaria, pilares reforçados e execução da escada.',
            mainImg: 'assets/img/IMAGENS/OBRA-FLORAIS-CHAPADA/20261210_05_fachada-sobrado.webp',
            folder: 'assets/img/IMAGENS/OBRA-FLORAIS-CHAPADA/',
            images: [
                '20261210_05_fachada-sobrado.webp', '20261210_04_lateral-sobrado.webp',
                '20261210_03_escada-degraus.webp', '20261210_02_escada-lateral.webp',
                '20261210_01_escada-estrutura.webp', '20261207_112626_fachada-alvenaria.webp',
                '20261207_112537_frente-obra.webp', '20261116_084854_pavimento-superior-pilares.webp',
                '20261116_084853_pavimento-superior-alvenaria.webp', '20261116_084706_escoramento-laje.webp',
                '20260918_14_fundacao-sapata.webp', '20260918_13_baldrame-formas.webp',
                '20260918_12_baldrame-geral.webp', '20260918_11_baldrame-ferragem.webp',
                '20260918_10_concretagem-base.webp', '20260918_09_equipe-fundacao.webp',
                '20260918_08_equipe-pilares.webp', '20260918_07_canteiro-equipe.webp',
                '20260918_06_canteiro-vista.webp', '20260918_05_armacao-ferragens.webp',
                '20260918_04_escavacao-sapatas.webp', '20260918_03_gabarito-obra.webp',
                '20260918_02_marcacao-terreno.webp', '20260918_01_tapume-inicio.webp',
                '20260902_141943_fundacao-geral.webp', '20260902_141122_sapata-armada.webp'
            ]
        },
        {
            id: 'residencia-florais',
            title: 'Residência Condomínio Florais',
            location: 'Condomínio Florais, Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['residencial', 'concluida'],
            typeLabel: 'Condomínio Fechado • Alto Padrão',
            description: 'Construção residencial de alto padrão em condomínio fechado. Obra executada do alicerce ao acabamento fino com ampla garagem, pavimentação moderna com pedras e alto padrão de sofisticação.',
            mainImg: 'assets/img/IMAGENS/OBRA-FLORAIS/IMG_0608.webp',
            folder: 'assets/img/IMAGENS/OBRA-FLORAIS/',
            images: [
                'IMG_0608.webp', 'IMG_0607.webp',
                '20260804_103641.webp', '20260804_103631.webp', '20260804_103629.webp', '20260804_103441.webp',
                '20260804_103439.webp', '20260804_103437.webp', '20260804_103433.webp', '20260804_103431.webp',
                '20260804_103424.webp', '20260804_103418.webp', '20260723_101325.webp', '20260723_101323.webp',
                '20260708_105639.webp', '20260708_105635.webp'
            ]
        },
        {
            id: 'edmundo-italia',
            title: 'Residência Jardim Itália 2',
            location: 'Bairro Jardim Itália, Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['residencial', 'reforma', 'concluida'],
            typeLabel: 'Reforma de Luxo, Piscina & Gourmet',
            description: 'Projeto de reforma integral e modernização completa. Inclui construção de piscina personalizada, nova cobertura e criação de área gourmet de alto luxo com iluminação planejada e acabamentos nobres.',
            mainImg: 'assets/img/IMAGENS/OBRA-EDMUNDO-ITALIA/IMG_0106.webp',
            folder: 'assets/img/IMAGENS/OBRA-EDMUNDO-ITALIA/',
            images: [
                'IMG_0161.webp', 'IMG_0160.webp', 'IMG_0110.webp', 'IMG_0109.webp', 'IMG_0106.webp',
                'IMG_0064.webp', 'IMG_0049.webp', 'IMG_0047.webp', '20260812_101407.webp', '20260812_101031.webp',
                '20260804_095531.webp', '20260804_095522.webp', '20260804_095519.webp', '20260804_095449.webp',
                '20260804_095447.webp', '20260804_095104.webp', '20260804_095101.webp', '20260804_095053.webp',
                '20260804_095038.webp', '20260720_160944.webp', '20260720_160804.webp', '20260720_160635.webp',
                '20260720_160621.webp', '20260720_160617.webp', '20260713_092028.webp', '20260519_131213.webp',
                '20260513_102542.webp', '20260513_102540.webp', '20260513_102537.webp', '20260512_103806.webp',
                '20260512_103757.webp', '20260512_095859.webp', '20260512_095855.webp', '20260512_090022.webp',
                '20260512_084011.webp', '20260430_101628.webp', '20260429_093300.webp', '20260427_143257.webp',
                '20260424_094500.webp', '20260409_110718.webp', '20260409_110701.webp', '20260409_110617.webp',
                '20260409_110610.webp', '20260409_110604.webp', '20260409_110600.webp', '20260401_123500.webp',
                '20260401_123425.webp', '20260401_123418.webp', '20260401_123409.webp', '20260401_123353.webp',
                '20260319_100648.webp', '20260319_080853.webp', '20260317_131337.webp', '20260317_131333.webp',
                '20260317_123917.webp', '20260317_081006.webp', '20260314_082012.webp', '20260314_081959.webp',
                '20260314_081913.webp', '20260314_081347.webp', '20260314_081339.webp', '20260311_140253.webp',
                '20260311_100741.webp', '20260311_100731.webp', '20260309_152009.webp', '20260218_124723.webp',
                '20260210_162456.webp', '20260130_141010.webp', '20260130_082129.webp', '20260130_082126.webp',
                '20260128_113327.webp', '20260127_142648.webp', '20260122_082547.webp', '20260121_152452.webp',
                '20260121_152437.webp', '20260116_143556.webp', '20260116_143548.webp', '20260113_094433.webp',
                '20260113_094428.webp', '20260112_124139.webp', '20260112_103354.webp', '20260109_172701.webp',
                '20260109_172656.webp', '20260106_104250.webp', '20251218_105557.webp', '20251218_105412.webp',
                '20251218_092813.webp', '20251218_092808.webp', '20251212_170538.webp', '20251212_170513.webp',
                '20251212_154037.webp', '20251212_154024.webp', '20251212_154005.webp', '20251211_093824.webp',
                '20251210_082758.webp', '20251209_164202.webp', '20251204_132224.webp', '20251204_132207.webp',
                '20251203_163329.webp', '20251202_103048.webp', '20251128_133150.webp', '20251128_131219.webp',
                '20251124_102048.webp'
            ]
        },
        {
            id: 'centro-labisa',
            title: 'Renovação Comercial Labisa',
            location: 'Centro, Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'reforma', 'concluida'],
            typeLabel: 'Reforma Comercial & Telhado',
            description: 'Ampla reforma comercial e preparação técnica para nova identidade visual. O projeto inclui revitalização completa do telhado frontal e reestruturação interna.',
            mainImg: 'assets/img/IMAGENS/OBRA-CENTRO-LABISA/TELHADOPRONTO-1.webp',
            folder: 'assets/img/IMAGENS/OBRA-CENTRO-LABISA/',
            images: [
                'TELHADOPRONTO-2.webp', 'TELHADOPRONTO-1.webp', 'ESTRTUTURA-TELHADO.webp', '20260418_175759.webp',
                '20260418_174406.webp', '20260418_174405.webp', '20260417_171126.webp', '20260411_154614.webp',
                '20260411_154155.webp', '20260411_131115.webp', '20260411_090227.webp', '20260411_085716.webp',
                '20260411_085712.webp', '20260403_103903.webp', '20260403_103755.webp', '20260403_103717.webp',
                '20260331_135550.webp', '20260331_110838.webp', '20260329_170147.webp', '20260327_173044.webp',
                '20260326_175932.webp', '20260323_154704.webp', '20260221_134826.webp'
            ]
        },
        {
            id: 'leblon-reforma',
            title: 'Reforma Leblon',
            location: 'Bairro Leblon, Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['residencial', 'reforma', 'concluida'],
            typeLabel: 'Reforma Residencial & Barracão',
            description: 'Projeto versátil de reforma residencial incluindo revitalização total de barracão e casa principal, priorizando modernização de acabamentos e infraestrutura.',
            mainImg: 'assets/img/IMAGENS/OBRA-LEBLON-REFORMA/20260211_154200.webp',
            folder: 'assets/img/IMAGENS/OBRA-LEBLON-REFORMA/',
            images: [
                '20260713_120243.webp', '20260713_120230.webp', '20260713_120214.webp', '20260713_120105.webp',
                '20260713_120057.webp', '20260713_120049.webp', '20260713_120039.webp', '20260713_120028.webp',
                '20260713_120022.webp', '20260519_093352.webp', '20260519_093348.webp', '20260519_093345.webp',
                '20260508_093931.webp', '20260508_093814.webp', '20260508_093741.webp', '20260508_093732.webp',
                '20260502_133821.webp', '20260502_133806.webp', '20260502_103848.webp', '20260502_103151.webp',
                '20260428_165946.webp', '20260428_165943.webp', '20260428_165937.webp', '20260428_165933.webp',
                '20260428_165928.webp', '20260427_141033.webp', '20260427_141031.webp', '20260211_154200.webp',
                '20260211_154154.webp'
            ]
        },
        {
            id: 'obra-manso',
            title: 'Reserva do Manso',
            location: 'Lago do Manso - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['residencial', 'concluida'],
            typeLabel: 'Residencial & Área de Lazer',
            description: 'Construção de área de lazer em terreno complexo. Logística diferenciada para garantir o padrão R-SENA em área de difícil acesso.',
            mainImg: 'assets/img/IMAGENS/OBRA-MANSO/13-ObraManso.webp',
            folder: 'assets/img/IMAGENS/OBRA-MANSO/',
            images: ['13-ObraManso.webp']
        },
        {
            id: 'obra-juina',
            title: 'Expansão Juína',
            location: 'Juína - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'concluida'],
            typeLabel: 'Obra Estrutural no Interior',
            description: 'Obra de escala média no interior do estado. Provamos nossa capacidade logística de mobilizar equipe e materiais para garantir a qualidade fora da capital.',
            mainImg: 'assets/img/IMAGENS/OBRA-JUINA/14-ObraJuina.webp',
            folder: 'assets/img/IMAGENS/OBRA-JUINA/',
            images: ['14-ObraJuina.webp', '15-ObraJuina.webp']
        },
        {
            id: 'centro-sul',
            title: 'Reforma Centro Sul',
            location: 'Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'reforma', 'concluida'],
            typeLabel: 'Reforma Comercial & Fachada',
            description: 'Revitalização de espaço comercial com troca de fachadas, pisos e instalações elétricas corporativas.',
            mainImg: 'assets/img/IMAGENS/OBRA-CENTRO-SUL/16-ObraCentroSul.webp',
            folder: 'assets/img/IMAGENS/OBRA-CENTRO-SUL/',
            images: [
                '16-ObraCentroSul.webp', '17-ObraCentroSul.webp', 'IMG_20220416_131230827.webp',
                'IMG_20220416_143325214.webp', 'IMG_20220416_143330841.webp', 'IMG_20220416_143931779.webp'
            ]
        },
        {
            id: 'centro-norte',
            title: 'Manutenção Centro Norte',
            location: 'Cuiabá - Centro',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'reforma', 'concluida'],
            typeLabel: 'Manutenção Predial & Estrutural',
            description: 'Manutenção estrutural e reformas em edifícios comerciais no coração da capital, com foco em segurança e preservação.',
            mainImg: 'assets/img/IMAGENS/OBRA-CENTRO-NORTE/18-ObraCentroNorte.webp',
            folder: 'assets/img/IMAGENS/OBRA-CENTRO-NORTE/',
            images: ['18-ObraCentroNorte.webp', '19-ObraCentroNorte.webp']
        },
        {
            id: 'televideo',
            title: 'Infraestrutura Televídeo',
            location: 'Centro, Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'concluida'],
            typeLabel: 'Infraestrutura Corporativa',
            description: 'Instalações comerciais e infraestrutura tecnológica. Especializada em ambientes de alta tecnologia e datacenter.',
            mainImg: 'assets/img/IMAGENS/OBRA-TELEVIDEO/20-ObraTelevideo.webp',
            folder: 'assets/img/IMAGENS/OBRA-TELEVIDEO/',
            images: ['20-ObraTelevideo.webp', '21-ObraTelevideo.webp']
        },
        {
            id: 'muro-contencao',
            title: 'Muros de Contenção',
            location: 'Cuiabá - MT',
            status: 'Concluída',
            category: 'concluida',
            categories: ['comercial', 'residencial', 'concluida'],
            typeLabel: 'Engenharia de Contenção & Arrimo',
            description: 'Engenharia de contenção e muros de arrimo com foco em segurança máxima e sistema de drenagem eficiente.',
            mainImg: 'assets/img/IMAGENS/OBRA-MURO/22-ObraMuro.webp',
            folder: 'assets/img/IMAGENS/OBRA-MURO/',
            images: ['22-ObraMuro.webp']
        }
    ];

    const galleryContainer = document.getElementById('gallery-container');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const modal = document.getElementById('project-modal');
    const closeModalBtn = document.querySelector('.close-modal');
    const carouselTrack = document.getElementById('carousel-track');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const indicatorsContainer = document.getElementById('carousel-indicators');
    const carouselCounter = document.getElementById('carousel-counter');
    
    let currentSlide = 0;
    let slidesCount = 0;

    // Atualiza contadores dos filtros automaticamente
    function updateTabCounts() {
        tabBtns.forEach(btn => {
            const filter = btn.dataset.filter;
            const countEl = btn.querySelector('.tab-count');
            if (!countEl) return;
            const count = filter === 'all'
                ? projects.length
                : projects.filter(p => (p.categories && p.categories.includes(filter)) || p.category === filter).length;
            countEl.textContent = count;
        });
    }
    
    // --- Gallery Logic ---
    function renderProjects(filter = 'all') {
        if (!galleryContainer) return;
        galleryContainer.innerHTML = '';
        
        const filtered = projects.filter(p => {
            if (filter === 'all') return true;
            if (p.categories && p.categories.includes(filter)) return true;
            return p.category === filter;
        });
        
        filtered.forEach(project => {
            const photosTotal = [...new Set(project.images)].length;
            const card = document.createElement('div');
            card.className = 'project-card reveal';
            card.innerHTML = `
                <div class="project-status ${project.category === 'concluida' ? 'completed' : ''}">
                    ${project.status}
                </div>
                <div class="project-photo-count">
                    <i class="fas fa-camera"></i> ${photosTotal} ${photosTotal > 1 ? 'fotos' : 'foto'}
                </div>
                <img src="${project.mainImg}" alt="${project.title} em ${project.location} - R-SENA Construções" loading="lazy" decoding="async">
                <div class="project-overlay">
                    <p>${project.location}</p>
                    <h3>${project.title}</h3>
                    <div class="view-btn">
                        <span>Ver Galeria da Obra (${photosTotal})</span>
                        <i class="fas fa-arrow-right"></i>
                    </div>
                </div>
            `;
            
            card.addEventListener('click', () => openModal(project));
            galleryContainer.appendChild(card);
        });
        
        setTimeout(handleReveal, 100);
    }

    // Carrega apenas o slide atual e os vizinhos imediatos (evita baixar 100+ fotos ao abrir o modal)
    function hydrateSlide(index) {
        if (!carouselTrack || slidesCount === 0) return;
        const normalized = (index + slidesCount) % slidesCount;
        const slide = carouselTrack.children[normalized];
        if (!slide) return;
        const img = slide.querySelector('img[data-src]');
        if (img) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }
    }

    function openModal(project) {
        if (!modal || !carouselTrack) return;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        document.getElementById('modal-title').innerText = project.title;
        document.getElementById('modal-location').innerText = project.location;
        document.getElementById('modal-status').innerText = project.status;
        document.getElementById('modal-description').innerText = project.description;
        document.getElementById('modal-badge').innerText = project.typeLabel || (project.category === 'execucao' ? 'Obra em Execução' : 'Obra Concluída');
        
        // Carousel setup
        carouselTrack.innerHTML = '';
        indicatorsContainer.innerHTML = '';
        currentSlide = 0;
        
        // Sort and unique images, placing mainImg first
        const mainImgName = project.mainImg.split('/').pop();
        let sortedImages = [...new Set(project.images)].sort((a, b) => {
            const isADate = /^\d{8}/.test(a);
            const isBDate = /^\d{8}/.test(b);
            if(isADate && isBDate) return b.localeCompare(a); 
            return a.localeCompare(b);
        });
        if (mainImgName && sortedImages.includes(mainImgName)) {
            sortedImages = [mainImgName, ...sortedImages.filter(img => img !== mainImgName)];
        }

        slidesCount = sortedImages.length;

        const photosCountEl = document.getElementById('modal-photos-count');
        if (photosCountEl) {
            photosCountEl.innerText = `${slidesCount} ${slidesCount > 1 ? 'fotos reais desta obra' : 'foto registrada da obra'}`;
        }

        const modalWhatsappBtn = document.getElementById('modal-whatsapp-btn');
        if (modalWhatsappBtn) {
            const customMsg = `Olá Mestre Ivanildo! Vi a obra "${project.title}" (${project.location}) no site da R-SENA e gostaria de solicitar um orçamento.`;
            modalWhatsappBtn.href = `https://wa.me/5565984590908?text=${encodeURIComponent(customMsg)}`;
        }
        
        sortedImages.forEach((imgName, index) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide';
            slide.innerHTML = `<img data-src="${project.folder}${imgName}" alt="${project.title} - Foto ${index + 1}" decoding="async">`;
            carouselTrack.appendChild(slide);
            
            const dot = document.createElement('div');
            dot.className = `dot ${index === 0 ? 'active' : ''}`;
            dot.addEventListener('click', (e) => {
                e.stopPropagation();
                goToSlide(index);
            });
            indicatorsContainer.appendChild(dot);
        });

        updateCarousel();
        
        // UI visibility
        if (slidesCount <= 1) {
            prevBtn.style.display = 'none';
            nextBtn.style.display = 'none';
            indicatorsContainer.style.display = 'none';
        } else {
            prevBtn.style.display = 'flex';
            nextBtn.style.display = 'flex';
            indicatorsContainer.style.display = 'flex';
        }
    }

    function updateCarousel() {
        if (!carouselTrack) return;
        hydrateSlide(currentSlide);
        hydrateSlide(currentSlide + 1);
        hydrateSlide(currentSlide - 1);

        carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        const dots = document.querySelectorAll('.dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === currentSlide);
        });

        if (carouselCounter) {
            carouselCounter.innerText = `Foto ${currentSlide + 1} de ${slidesCount}`;
        }
    }

    function goToSlide(index) {
        currentSlide = index;
        updateCarousel();
    }

    function nextSlide() {
        if (slidesCount <= 1) return;
        currentSlide = (currentSlide + 1) % slidesCount;
        updateCarousel();
    }

    function prevSlide() {
        if (slidesCount <= 1) return;
        currentSlide = (currentSlide - 1 + slidesCount) % slidesCount;
        updateCarousel();
    }

    if (prevBtn && nextBtn && carouselTrack && modal && closeModalBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            prevSlide();
        });
        
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            nextSlide();
        });

        // Swipe support
        let touchStartX = 0;
        let touchEndX = 0;

        carouselTrack.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        }, {passive: true});

        carouselTrack.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, {passive: true});

        function handleSwipe() {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) nextSlide();
            if (touchEndX > touchStartX + swipeThreshold) prevSlide();
        }

        function closeModal() {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }

        closeModalBtn.addEventListener('click', closeModal);
        window.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        window.addEventListener('keydown', (e) => {
            if (!modal.classList.contains('active')) return;
            if (e.key === 'Escape') closeModal();
            if (e.key === 'ArrowRight') nextSlide();
            if (e.key === 'ArrowLeft') prevSlide();
        });
    }

    // --- Tab Filtering ---
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });

    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const questionBtn = item.querySelector('.faq-question');
        if (!questionBtn) return;
        questionBtn.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(other => {
                other.classList.remove('active');
                const btn = other.querySelector('.faq-question');
                if (btn) btn.setAttribute('aria-expanded', 'false');
            });
            if (!isOpen) {
                item.classList.add('active');
                questionBtn.setAttribute('aria-expanded', 'true');
            }
        });
    });

    // --- Quick Quote Simulator (WhatsApp Lead Generator) ---
    const quickQuoteForm = document.getElementById('quick-quote-form');
    if (quickQuoteForm) {
        quickQuoteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const service = document.getElementById('quote-service').value;
            const location = document.getElementById('quote-location').value;
            const urgency = document.getElementById('quote-urgency').value;
            const stageEl = document.getElementById('quote-stage');
            const stage = stageEl ? stageEl.value : '';

            const message = `Olá Mestre Ivanildo! Vim pelo site da R-SENA e gostaria de solicitar um orçamento:\n\n` +
                `*Serviço:* ${service}\n` +
                `*Local da Obra:* ${location}\n` +
                (stage ? `*Situação Atual:* ${stage}\n` : '') +
                `*Previsão de Início:* ${urgency}\n\n` +
                `Podemos conversar sobre o projeto?`;

            const whatsappUrl = `https://wa.me/5565984590908?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // --- Engineering Partnership Routing (B2B WhatsApp Lead Generator) ---
    const partnerRoutingForm = document.getElementById('partner-routing-form');
    const partnerPills = document.querySelectorAll('.partner-pill');
    const partnerScenarioInput = document.getElementById('partner-scenario');
    const partnerCardTriggers = document.querySelectorAll('.partner-select-trigger');
    const partnerRoutingCol = document.getElementById('canal-engenheiros');

    function setPartnerScenario(value) {
        if (partnerScenarioInput) partnerScenarioInput.value = value;
        partnerPills.forEach(pill => {
            pill.classList.toggle('active', pill.dataset.value === value);
        });
    }

    partnerPills.forEach(pill => {
        pill.addEventListener('click', () => {
            setPartnerScenario(pill.dataset.value);
        });
    });

    partnerCardTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const scenario = trigger.dataset.partnerScenario;
            if (scenario) setPartnerScenario(scenario);
            if (partnerRoutingCol) {
                partnerRoutingCol.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        });
    });

    if (partnerRoutingForm) {
        partnerRoutingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const scenario = partnerScenarioInput ? partnerScenarioInput.value : 'Parceria Técnica';
            const workType = document.getElementById('partner-type').value;
            const region = document.getElementById('partner-region').value;
            const role = document.getElementById('partner-role').value;

            const message = `Olá Mestre Ivanildo! Sou ${role} e acessei o canal exclusivo de parcerias no site da R-SENA.\n\n` +
                `*Formato da Parceria:* ${scenario}\n` +
                `*Perfil da Obra:* ${workType}\n` +
                `*Região:* ${region}\n\n` +
                `Gostaria de alinhar a execução dessa obra em parceria com sua equipe.`;

            const whatsappUrl = `https://wa.me/5565984590908?text=${encodeURIComponent(message)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // --- Scroll Animations (Intersection Observer) ---
    function handleReveal() {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', handleReveal);
    
    // Header Blur on Scroll
    window.addEventListener('scroll', () => {
        const header = document.getElementById('header');
        if (window.scrollY > 50) {
            header.style.padding = '0.4rem 0';
        } else {
            header.style.padding = '0.7rem 0';
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            nav.classList.toggle('active');
            
            // Prevent scrolling when menu is open
            if (nav.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = 'auto';
            }
        });

        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                nav.classList.remove('active');
                document.body.style.overflow = 'auto';
            });
        });
    }

    // Initial render
    if (galleryContainer) {
        updateTabCounts();
        renderProjects();
    }
    handleReveal();
});
