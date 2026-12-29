document.addEventListener('DOMContentLoaded', (event) => {

    let project1 = document.querySelector('.projectImg');

    let projectsDiv = document.querySelectorAll('.projectImg');

    let buttons = document.querySelectorAll('.btn');

    let footer = document.querySelector('footer');

    let order = [...Array(projectsDiv.length)].map((_, i) => i + 1); //rempli avec le nombre de projets, ex: [1, 2, 3, 4, 5]

    const VISIBLE_COUNT = 5;   // nombre de projets visibles simultanément

    //Ajoute les addEventListener sur les flèches précédent / suivant et sur le retour en haut de la page
    projectsDiv.forEach((projectDiv) => {
        let nextProjectDiv = projectDiv.querySelector('.nextProject');
        nextProjectDiv.addEventListener('click', (event) => {
            changePositions(1);
            footer.classList.remove('hidden');
        });

        let previousProjectDiv = projectDiv.querySelector('.previousProject');
        previousProjectDiv.addEventListener('click', (event) => {
            changePositions(-1);
            footer.classList.remove('hidden');
        });

        let returnArrow = projectDiv.querySelector('.returnArrow');
        returnArrow.addEventListener('click', (event) => {
            document.querySelector('.projets-pin').scrollIntoView({behavior: 'smooth'});
        });
    });

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.projectImg .btn');
        if (btn) {
            const card = btn.closest('.projectImg');
            card.classList.add('open');

            const pin = document.querySelector('.projets-pin');
            const projets = document.getElementById('projets');
            const headerHeight = document.querySelector('header').offsetHeight;

            // position du projet dans la section, indépendamment du blocage
            const offset = card.getBoundingClientRect().top - projets.getBoundingClientRect().top;
            const target = window.scrollY + pin.getBoundingClientRect().top + offset - headerHeight;

            window.scrollTo({ top: target, behavior: 'smooth' });
            return;
        }

        // les deux flèches referment le projet ouvert
        const close = e.target.closest('.projectImg.open .nextProject, .projectImg.open .previousProject');
        if (close) close.closest('.projectImg').classList.remove('open');
    });

    function rotateOrder(order, direction = 1) {
        const newOrder = [...order];
        if (direction === 1) {
            const last = newOrder.pop();
            newOrder.unshift(last);
        } else {
            const first = newOrder.shift();
            newOrder.push(first);
        }
        return newOrder;
    }

    function slideTo(projectDiv, targetClass) {
        const content = projectDiv.querySelector('.projectFront'); 
        content.classList.remove('slide', 'slideMini');
        content.classList.add(targetClass);
    }

    // Place le projet hors écran à gauche sans animation, puis le fait glisser jusqu'à sa place
    function enterFromLeft(projectDiv) {
        projectDiv.style.transition = 'none';
        projectDiv.style.left = '-110%';
        projectDiv.offsetWidth; // force le navigateur à appliquer cette position de départ
        projectDiv.style.transition = '';
        projectDiv.style.left = '';
    }

    function changePositions(direction = 1){
        order = rotateOrder(order, direction);

        projectsDiv.forEach((projectDiv, index) => {
            const position = order[index];
            projectDiv.style.setProperty('--position', position);

            if (position > VISIBLE_COUNT) { 
                slideTo(projectDiv, 'slide');
                projectDiv.classList.add('moveOut');
               
                return;
            }

            if (position === VISIBLE_COUNT) {
                projectDiv.classList.remove('moveOut');
                projectDiv.querySelector('.nextProject').classList.add('hidden');
                slideTo(projectDiv, 'slide');
                return;
            }

            if (position === 1) {
                projectDiv.classList.remove('moveOut');
                projectDiv.querySelector('.nextProject').classList.remove('hidden');
                if (direction === -1) enterFromLeft(projectDiv);
            }
        });
    }

    //Animation affichage des projets
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting){ 
                project1.classList.remove('P1first');
                document.getElementById("liste-projets").classList.remove('ProjectsBasePosition');
                projectsDiv.forEach((projectDiv, index) => {
                    projectDiv.style.setProperty('--position', order[index]);
                });
                observer.unobserve(entry.target);
            } 
        });
    }, {
        root: null,
        rootMargin: '-50% 50px -50% 50px', 
        threshold: 0
    });

    observer.observe(project1);

    // Animation affichage titre
    const titre = document.getElementById('portfolioTitre');
    const bandeauAPropos = document.querySelector('.aPropos');

    function checkPosition() {
        const bandeauTop = bandeauAPropos.getBoundingClientRect().top;
        const titreBottom = titre.getBoundingClientRect().bottom;

        // Hauteur à couper en bas du titre pour s'arrêter au bord du bandeau
        const coupe = titreBottom - bandeauTop;

        // Les valeurs négatives évitent de rogner le haut et les côtés (h3 élargi par scale)
        titre.style.clipPath = `inset(-100vh -100vw ${coupe}px -100vw)`;
    }

    window.addEventListener('scroll', checkPosition, { passive: true });
    window.addEventListener('resize', checkPosition);
    window.addEventListener('load', checkPosition); // une fois les images chargées

    
    //Disparition du "Découvrir"
    let accueilBtm = document.getElementById('accueilBtm');
    window.addEventListener('scroll', function(){
        if(window.scrollY==0){
            accueilBtm.classList.remove('hidden');
        } 
        else {
            accueilBtm.classList.add('hidden');
        }
    });

    let aPropos = document.querySelector('.aPropos');
    const observer2 = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting){ 
                aPropos.querySelector(".hidden2").classList.add('visible');
                
                
                observer2.unobserve(entry.target);
            } 
        });
    }, {
        root: null,
        rootMargin: '-50% 50px -20% 50px', 
        threshold: 0
    });

    observer2.observe(aPropos);

    const projets = document.getElementById('projets');

    // bloque la section quand son bas atteint le bas de l'écran
    function updateSticky() {
        const headerHeight = document.querySelector('header').offsetHeight;
        const isOpen = projets.querySelector('.projectImg.open');

        // projet ouvert : on bloque en bas, pour pouvoir lire tous les détails
        const top = isOpen
            ? Math.min(headerHeight, window.innerHeight - projets.offsetHeight)
            : headerHeight; // projet fermé : on bloque juste sous le header

        projets.style.top = top + 'px';
    }

    new ResizeObserver(updateSticky).observe(projets);
    window.addEventListener('resize', updateSticky);

});
