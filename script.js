(function() {
    // ----- GERAÇÃO DA FOTO DE PERFIL (PNG via Canvas) -----
    function generateAvatarPNG() {
        const canvas = document.createElement('canvas');
        canvas.width = 400;
        canvas.height = 400;
        const ctx = canvas.getContext('2d');

        // Fundo gradiente
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, '#4f46e5');
        grad.addColorStop(1, '#7c3aed');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(canvas.width/2, canvas.height/2, canvas.width/2, 0, Math.PI*2);
        ctx.fill();

        // Iniciais "LM"
        ctx.fillStyle = '#ffffff';
        ctx.font = `bold ${canvas.width * 0.3}px "Poppins", "Segoe UI"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('LM', canvas.width/2, canvas.height/2 - 10);

        // Ícone de foguete (Font Awesome)
        ctx.font = `${canvas.width * 0.12}px "Font Awesome 6 Free"`;
        ctx.fillStyle = '#ffedd5';
        ctx.fillText('\uf4b9', canvas.width/2, canvas.height/2 + 60);

        // Borda branca
        ctx.strokeStyle = 'white';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(canvas.width/2, canvas.height/2, canvas.width/2 - 5, 0, Math.PI*2);
        ctx.stroke();

        return canvas.toDataURL('image/png');
    }

    // ----- DADOS DOS PROJETOS (para gerar thumbnails) -----
    const projetosInfo = [
        { titulo: "projeto", tags: ["ainda sera feito"], desc: "Painel ", icone: "\uf080", cor1: "#2563eb", cor2: "#1e40af" },
       
    ];

    function generateProjectThumbnail(title, iconCode, color1, color2) {
        const canvas = document.createElement('canvas');
        canvas.width = 600;
        canvas.height = 340;
        const ctx = canvas.getContext('2d');

        // Gradiente de fundo
        const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        grad.addColorStop(0, color1);
        grad.addColorStop(1, color2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Ícone grande
        ctx.fillStyle = '#ffffffcc';
        ctx.font = `100px "Font Awesome 6 Free"`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(iconCode, canvas.width/2, canvas.height/2 - 20);

        // Título do projeto
        ctx.fillStyle = 'white';
        ctx.font = `bold 28px "Poppins", sans-serif`;
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 6;
        ctx.fillText(title, canvas.width/2, canvas.height - 50);
        ctx.shadowColor = 'transparent';

        // Detalhes decorativos
        ctx.fillStyle = 'rgba(255,255,255,0.2)';
        for(let i = 0; i < 6; i++) {
            ctx.beginPath();
            ctx.arc(50 + i * 90, 60, 20, 0, Math.PI*2);
            ctx.fill();
        }
        return canvas.toDataURL('image/png');
    }

    // ----- INSERIR IMAGENS NA PÁGINA -----
    const avatarImg = document.getElementById('profilePNG');
    if (avatarImg) {
        avatarImg.src = generateAvatarPNG();
    }

    const projectsContainer = document.getElementById('projectsGrid');
    if (projectsContainer) {
        projectsContainer.innerHTML = '';
        projetosInfo.forEach(proj => {
            const thumbDataURL = generateProjectThumbnail(proj.titulo, proj.icone, proj.cor1, proj.cor2);
            const card = document.createElement('div');
            card.className = 'project-card';
            card.innerHTML = `
                <img class="card-img" src="${thumbDataURL}" alt="${proj.titulo}">
                <div class="card-content">
                    <h3>${proj.titulo}</h3>
                    <div class="project-tags">
                        ${proj.tags.map(tag => `<span>${tag}</span>`).join('')}
                    </div>
                    <p>${proj.desc}</p>
                    <a href="#" class="card-link">Ver demo <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            projectsContainer.appendChild(card);
        });
    }

    // ----- MENU RESPONSIVO (hamburger) -----
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId && targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    history.pushState(null, null, targetId);
                }
                if (navLinks.classList.contains('active')) {
                    navLinks.classList.remove('active');
                    if (hamburger) {
                        const icon = hamburger.querySelector('i');
                        icon.classList.remove('fa-times');
                        icon.classList.add('fa-bars');
                    }
                }
            }
        });
    });

    // Fechar menu ao clicar fora (mobile)
    document.addEventListener('click', function(event) {
        if (navLinks && navLinks.classList.contains('active')) {
            const isClickInsideNav = navLinks.contains(event.target);
            const isClickOnHamburger = hamburger && hamburger.contains(event.target);
            if (!isClickInsideNav && !isClickOnHamburger) {
                navLinks.classList.remove('active');
                if (hamburger) {
                    const icon = hamburger.querySelector('i');
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        }
    });

    // ----- FORMULÁRIO DE CONTATO (simulação) -----
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('✅ Mensagem enviada com sucesso! Entrarei em contato em breve.');
            contactForm.reset();
        });
    }

    // ----- SCROLL SPY (destacar link ativo) -----
    const sections = document.querySelectorAll('section');
    function updateActiveSection() {
        let current = '';
        const scrollPosition = window.scrollY + 110;
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', () => requestAnimationFrame(updateActiveSection));
    window.addEventListener('resize', updateActiveSection);
    updateActiveSection();

    // Se houver hash na URL ao carregar, rola suavemente
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    }
})();