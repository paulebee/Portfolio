document.addEventListener('DOMContentLoaded', (event) => {

    let nextProjectDivs = document.querySelectorAll('.nextProject');

    let project1 = document.querySelector('.projectImg');

    let projectsDiv = document.querySelectorAll('.projectImg');

    let buttons = document.querySelectorAll('.btn');

    let returnArrows = document.querySelectorAll('.returnArrow');

    let footer = document.querySelector('footer');

    let order = [...Array(projectsDiv.length)].map((_, i) => i + 1); //rempli avec le nombre de projets, ex: [1, 2, 3, 4, 5]

    const VISIBLE_COUNT = 5;   // nombre de projets visibles simultanément
    const FIRST_POSITION = 1;  // position au premier plan


    //Ajoute les addEventListener sur les croix pour fermer les projets et sur les flèches pour revenir en haut de la page
    projectsDiv.forEach((projectDiv) => {
        let nextProjectDiv = projectDiv.querySelector('.nextProject');
        nextProjectDiv.addEventListener('click', (event) => {
            changePositions();
            footer.classList.remove('hidden');
        });

        let returnArrow = projectDiv.querySelector('.returnArrow');
        returnArrow.addEventListener('click', (event) => {
            document.getElementById("projetsTitre").scrollIntoView({behavior: 'smooth'});
        });
    });
 
    buttons.forEach((button, index) => {
        button.addEventListener('click', (event) => {
            let projectDiv = projectsDiv[index];
            projectDiv.querySelector('div:nth-child(2)').classList.remove('slide');
            projectDiv.querySelector('div:nth-child(2)').classList.add('slideMini');
            button.classList.add('d-none');
            projectDiv.querySelector('.details').classList.remove('d-none');
            footer.classList.add('hidden');
        });
    });

    function rotateOrder(order) {
        const newOrder = [...order];
        const last = newOrder.pop();
        newOrder.unshift(last);
        return newOrder;
    }

    function slideTo(projectDiv, targetClass) {
        const content = projectDiv.querySelector('.projectFace'); 
        content.classList.remove('slide', 'slideMini');
        content.classList.add(targetClass);
    }

    function changePositions(){
        order = rotateOrder(order);

        projectsDiv.forEach((projectDiv, index) => {
            const position = order[index];
            projectDiv.style.setProperty('--position', position);

            if (position > VISIBLE_COUNT) { 
                slideTo(projectDiv, 'slide');
                projectDiv.classList.add('moveOut');
                projectDiv.addEventListener('transitionend', () => {
                    projectDiv.querySelector('.details').classList.add('d-none');
                }, { once: true });
                return;
            }

            if (position === VISIBLE_COUNT) {
                projectDiv.classList.remove('moveOut');
                projectDiv.querySelector('.nextProject').classList.add('hidden');
                slideTo(projectDiv, 'slide');
                projectDiv.querySelector('button').classList.remove('d-none');
                return;
            }

            if (position === 1) {
                projectDiv.querySelector('.nextProject').classList.remove('hidden');
            }
        });
    }

    //Animation affichage des projets
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting){ 
                project1.classList.remove('P1first');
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

    //Animation affichage titre
    const elementToHide = document.getElementById('portfolioTitre');
    const triggerElement = document.querySelector('.aPropos');
    function checkPosition() {
        const triggerRect = triggerElement.getBoundingClientRect();
        const hideRect = elementToHide.getBoundingClientRect();
    
        if (triggerRect.top < hideRect.top) {
          elementToHide.classList.add('hidden2');
        } else {
          elementToHide.classList.remove('hidden2');
        }
    }

    window.addEventListener('scroll', checkPosition);

    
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

});