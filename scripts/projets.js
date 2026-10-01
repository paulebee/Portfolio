const projets = [
    {
        logo:'<img src="images/LogoEneville.png" alt="logo eneville" style="width: 40em; margin-bottom: 1em;">',
        idName: "detailsEneville",
        categorie : ["UX DESIGN"],
        backgroundImage: 'background-image: url(../images/eneville3.png);',
        details: `  <h3 class="text-purple">Contexte</h3>
                    <p>
                        Dans le cadre de mon <strong>master DIMI</strong>, nous avons été amenés à participer à un <strong>“hackathon”</strong> de design où plusieurs entreprises étaient conviées afin de proposer un projet ou soumettre une problématique à laquelle nous devions répondre par groupe de cinq en une semaine.
                    </p>
                    <h3 class="text-purple">La demande</h3>
                    <p> 
                        L’entreprise rattachée à notre groupe était <strong>Eneville</strong>, une entreprise proposant des données et des       stratégies de décarbonisation à destination des acteurs du domaine de la rénovation énergétique immobilière. <br>
                        Leur demande portait sur la création d'une nouvelle charte graphique, d'un nouveau parcours utilisateur pour leur site web ainsi que la création d'une interface pour une carte de prospection.
                    </p>
                    <h3 class="text-purple">Processus de travail</h3>
                    <p>
                        Afin de correctement analyser la demande nous avons tout d'abord échangé avec l’entreprise lors d’une première réunion. Cela nous a été utile afin de préciser les éléments du <strong>parcours utilisateur</strong> à modifier ainsi que les données à intégrer dans l'interface de la carte.
                        <br><br>
                        Une fois les demandes bien comprises par notre groupe, nous nous sommes répartis les tâches de <strong>benchmark</strong> et de création de <strong>personas</strong>. Ces étapes nous ont permis de nous assurer que nos productions seraient cohérentes avec le secteur et les cibles visées. <br>
                        Je me suis personnellement occupé du benchmark pour la carte interactive de prospection.
                        <br><br>
                        Nous nous sommes ensuite réunis pour réfléchir à l'userflow du site web et à l’intégration du nouvel outil de carte interactive dans celui-ci. À l’aide de post-it, nous avons réfléchi sur l’agencement des pages et des actions de l’utilisateur. Nous avons également réfléchi à la disposition de l’interface de la carte interactive en nous basant sur les données fournies par l’entreprise.
                        <br><br></p>
                        <figure class="figure item text-center">
                            <img src="images/eneville4.png" class="figure-img img-fluid rounded mx-auto" alt="Page d'accueil du prototype du site">
                            <figcaption class="figure-caption">Maquette de l'interface de la carte interactive</figcaption>
                        </figure>
                        <p>
                        Après une réunion avec l'entreprise pour valider notre userflow, nous nous sommes répartis les tâches pour la phase de maquettage. <br>
                        Certains membres de mon groupe se sont chargés du <strong>logo</strong> et de la <strong>charte graphique</strong>, tandis qu'avec un autre membre de mon groupe je me suis occupé de la création de la <strong>maquette</strong> du site web.
                        <br><br>
                        Nous avons ensuite eu une réunion avec l’entreprise afin de leur proposer plusieurs logos et de valider  la maquette du site.
                        <br>
                        Une fois ces éléments validés, nous avons pu passer au maquettage et au prototypage de la carte interactive, tout en finalisant la maquette du site.
                        </p>
                        <figure class="figure item text-center">
                            <img src="images/eneville3.png" class="figure-img img-fluid rounded mx-auto" alt="Page d'accueil du prototype du site">
                            <figcaption class="figure-caption">Page d'accueil de l'espace client ajouté à la suite du nouvel Userflow</figcaption>
                        </figure>
                        `, 
    },
    {
        logo:'<h2>MONO-PIANO</h2>',
        idName: "detailsMP",
        categorie : ["DISPOSITIF INTERACTIF"],
        backgroundImage: 'background-image: url(../images/monoP1.png);',
        details: `  <h3 class="text-red">Contexte</h3>
                    <p>
                        Dans le cadre de mon <strong>BUT MMI</strong>, j'ai dû effectuer un stage en 
                        entreprise afin de mettre en œuvre les compétences acquises au cours de ma formation dans un
                        contexte professionnel. J'ai donc réalisé un stage de 14 semaines au sein de <strong>PUCE MUSE</strong>, une 
                        association d'art numérique spécialisée dans la musique visuelle. L'objectif de 
                        ce stage était le développement d'un logiciel de <strong>Musique Assistée par Ordinateur (MAO)</strong> 
                        appelé  <strong>Mono-Piano</strong>.
                    </p>
                    <h3 class="text-red">Le Mono-Piano</h3>
                    <p> Le Mono-Piano s'inspire d'une ancienne application de PUCE MUSE appelée
                        le Méta-Piano. À l'origine, le Méta-Piano est une création du musicien et chercheur <strong>Jean Haury</strong>. L'objectif 
                        de cette application est de permettre à n'importe qui d'interpréter n'importe quelle partition au piano, quel 
                        que soit son niveau.<br><br> Chaque fois que l'utilisateur appuie et relâche les boutons du support de son choix 
                        (clavier, manette, ...), la note ou l'accord à venir dans la partition est joué. Cela laisse donc à 
                        l'utilisateur une notion  <strong>d'interprétation</strong>, puisqu'il choisit la manière dont il joue (vitesse, intensité).
                    </p>
                    <h3 class="text-red">L'affichage</h3>
                    <p>
                        Pour le développement du Mono-Piano, j'ai utilisé le code de l'ancienne application Méta-Piano comme 
                        base de travail. En plus de m'assurer que les notes étaient correctement jouées lors de l'appui de l'utilisateur 
                        sur les touches, j'ai également dû mettre en oeuvre l'affichage. <br><br>Cet affichage sous la forme d'un 
                        <strong>piano roll</strong>, permet de visualiser les notes à venir dans la partition. J'ai veillé à ce que l'affichage 
                        soit correct par rapport à la partition et qu'il réagisse de manière appropriée aux actions de l'utilisateur. 
                        De plus, j'ai ajouté des paramètres de <strong>personnalisation</strong> tels que la couleur, le nombre de notes affichées 
                        et la largeur des notes. 
                    </p>
                    <figure class="figure text-center col">
                        <img src="images/monoP1.png" class="figure-img img-fluid rounded" alt="Affichage des notes">
                        <figcaption class="figure-caption">Affichage des notes</figcaption>
                    </figure>

                    <h3 class="text-red">Le parseur MIDI</h3>
                    <p>Une nouveauté par rapport à l'ancienne version de l'application était l'ajout d'un 
                        <strong>parseur MIDI</strong>. Les fichiers MIDI sont des fichiers utilisés pour partager des partitions musicales. L'objectif de ce 
                        parseur est de permettre à l'utilisateur d'importer n'importe quel fichier MIDI pour pouvoir le jouer
                        grâce au Mono-Piano. Étant donné que le Mono-Piano utilise un format spécifique pour lire les partitions, 
                        il a donc fallu que je développe un parseur transformant les fichiers MIDI en ce format.
                    </p>   
                    <figure class="figure text-center">
                        <img src="images/monoP2.png" class="figure-img img-fluid rounded" alt="Résultat du parseur MIDI">
                        <figcaption class="figure-caption mx-auto">Résultat du parseur MIDI, lisible par le Mono-Piano</figcaption>
                    </figure>

                    <h3 class="text-red">L'interface</h3>
                    <p>La dernière étape était d'intégrer le logiciel dans un <strong>template</strong> d'interface Mono puisque toutes les 
                        applications Mono de PUCE MUSE ont une interface similaire. En raison de la durée limitée de mon stage je n'ai pas mis en 
                        place moi-même l'interface mais j'ai veillé à ce que le code soit le plus clair est commenté possible pour permettre une 
                        intégration rapide.  
                    </p>
                    <figure class="figure text-center">
                        <img src="images/monoP3.png" class="figure-img img-fluid rounded" alt="Interface de Mono-Map">
                        <figcaption class="figure-caption">Interface de Mono-Map, un logiciel du groupe Mono</figcaption>
                    </figure>
                        `
    },
    {
        logo:'<div style="display: flex;justify-content: center;"><h2>HARMONIZE</h2><img src="images/LogoHarmonize.png" id="logoHarmonize" alt="logo harmonize"></div>',
        idName: "detailsHarmonize",
        categorie : ["DÉVELOPPEMENT WEB", "UX DESIGN"],
        backgroundImage: 'background-image: url(../images/harmonizeBG.png);',
        details: `  <h3 class="text-blue">Contexte</h3>
                    <p class="mx-auto">
                        Ce projet était le projet principal de ma troisième année de <strong>BUT MMI</strong>, nous devions créer par groupe de trois une application sur le sujet de notre choix. Notre groupe ayant pour passion commune la musique nous avons décidés de créer une application web de <strong>pédagogique musicale</strong>. 
                    </p>
                    <h3 class="text-blue">L'application</h3>
                    <p class="mx-auto">
                        L’objectif de notre application était de mettre en relation des profs de musique et des élèves tout en leur mettant à disposition un moyen de communication dédié au monde musical avec des outils et des jeux éducatifs développés pour l’apprentissage de la musique.
                    </p>
                    <h3 class="text-blue">Le développement</h3>
                    <p class="mx-auto">
                        Dans un premier temps, pour le maquettage de l’application nous avons utilisés <strong>Figma</strong>. <br>
                        Une fois la maquette réalisée, nous avons réparti les tâches pour le développement. Un membre de mon groupe s’est occupé du back-end pendant que l’autre membre et moi nous sommes réparti le développement front-end. <br>
                        Pour le <strong>front-end</strong> nous avons décidés d’utiliser la bibliothèque <strong>React.js</strong>.<br>
                        Je me suis notamment occupé des pages de la partie professeur, de la messagerie, du calendrier, du mode clair ainsi que des outils présent sur l’application. Ce groupe d’outils était composé d’un accordeur, d’un métronome, d’une boite à rythme et d’un éditeur de partition. 
                        <br>
                        Au niveau du <strong>back-end</strong>, une base de données comportaient toutes les informations relatives aux utilisateurs, aux cours, aux exercices et aux partitions. Un membre de mon groupe s’est chargé de développer une API afin de nous permettre de récupérer simplement les informations et des les intégrer avec React. 
                        <br>
                        Tout au long de ce projet nous avons utilisé <strong>Git</strong> et <strong>GitHub</strong> pour le versionning.
                    </p>
                    <div class="rowflex" id="detailsHarmonize">
                        <figure class="figure item text-center" >
                            <img src="images/harmonize1.jpg"  class="figure-img img-fluid rounded mx-auto" alt="Page explorer">
                            <figcaption class="figure-caption">Page "Explorer" contenant les cours et outils</figcaption>
                        </figure>
                        <figure class="figure item text-center" >
                            <img src="images/harmonize2.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Page accueil élève">
                            <figcaption class="figure-caption">Page d'accueil d'un élève</figcaption>
                        </figure>
                        <figure class="figure item text-center" >
                            <img src="images/harmonize3.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Page messagerie">
                            <figcaption class="figure-caption">Page de messagerie</figcaption>
                        </figure>
                    </div>
                    <figure class="figure item text-center">
                        <img src="images/harmonize4.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Lecteur partition Flat" style="width: 60%;">
                        <figcaption class="figure-caption">Le lecteur de partitions de Flat.io</figcaption>
                    </figure>                  `
    },
    {
        logo:'<img src="images/LogoStereo.png" alt="logo stereo" style="width: 20em; margin-bottom: 1em;">',
        idName: "detailsStereo",
        categorie : ["DÉVELOPPEMENT WEB", "UX DESIGN"],
        backgroundImage: 'background-image: url(../images/stereo1.png);',
        details: `  <h3 class="text-blue">Contexte</h3>
                    <p class="mx-auto">Au cours de notre formation nous sommes amenés à mettre en pratique nos connaissances dans des <strong>projets 
                        multidisciplinaires</strong>. <br>
                          Un de ces projets était la réalisation par groupe de trois personnes d'un site web de vente de musique en ligne. 
                          Une <strong>base de données</strong> comprenant des utilisateurs, des albums, des titres et des playlists nous était fournie. Un <strong>cahier des
                          charges</strong> détaillé spécifiait les attentes pour les différentes pages et fonctionnalités. C'était ensuite à nous de définir
                          l'aspect graphique du site ainsi que l'arborescence. Pour ce projet, j'ai été en charge en partie du wireframe, de 
                          l'intégration de la base de données et de la stylisation grâce au framework CSS <strong>Tailwind</strong>.
                      </p>
                    <div class="rowflex">
                        <figure class="figure item text-center">
                            <img src="images/stereo1.png" class="figure-img img-fluid rounded mx-auto" alt="Page d'accueil du prototype du site">
                            <figcaption class="figure-caption">Page d'accueil du prototype du site</figcaption>
                        </figure>
                        <figure class="figure item text-center">
                            <img src="images/stereo2.png" class="figure-img img-fluid rounded  mx-auto" alt="Page d'historique du site">
                            <figcaption class="figure-caption">Page d'historique du site</figcaption>
                        </figure>
                    </div>
                    <figure class="figure item text-center">
                        <img src="images/stereo3.png" class="figure-img img-fluid rounded  mx-auto" alt="Wireframe du site">
                        <figcaption class="figure-caption">Wireframe du site</figcaption>
                    </figure>                `
    },
    {
        logo:'<h2>PROJET UNITY</h2>',
        idName: "detailsPU",
        categorie : ["DISPOSITIF INTERACTIF", "GRAPHISME"],
        backgroundImage: 'background-image: url(../images/ile1.png);',
        details: `  <h3 class="text-red">Contexte</h3>
                        <p class="mx-auto">Réalisé lors de ma deuxième année de BUT MMI, le but de ce projet était de 
                            créer une expérience en réalité virtuelle sur une île grâce au moteur de jeu <strong>Unity</strong>. Pour cette 
                            expérience, nous devions créer un scénario simple. L'objectif de mon expérience était 
                            d'empêcher la destruction de l'île par une créature géante en trouvant son enfant caché quelque 
                            part sur l'île. Cette sorte de chasse au trésor visait à encourager l'exploration.
                        </p>
                        <figure class="figure text-center col">
                            <img src="images/ile1.png" class="figure-img img-fluid rounded" alt="Image de l'île">
                            <figcaption class="figure-caption text-center">L'île du projet</figcaption>
                        </figure>
                        <p>
                            Afin de guider
                            l'utilisateur, des Personnages Non Joueurs (PNJ) étaient positionnés à différents endroits de
                            l'île. Chaque PNJ indiquait l'emplacement du prochain PNJ, guidant ainsi l'utilisateur à 
                            travers toute l'île. Le dernier PNJ donnait un indice sur l'emplacement de l'enfant.
                        </p>
                        <figure class="figure text-center col">
                            <img src="images/ile3.png" class="figure-img img-fluid rounded" alt="Ville principale">
                            <figcaption class="figure-caption">Ville principale</figcaption>
                        </figure>
                        <p class="mx-auto">Cette île était constituée <strong>d'assets</strong> libres de droits disposés de manière
                            à créer un environnement cohérent et varié. L'expérience démarre dans une ville avec un château,
                            l'utilisateur traverse ensuite une forêt, une petite île isolée, un désert, des montagnes,
                            et enfin un volcan. Les PNJ servant de guide étaient présents dans chacun de ces environnements.<br><br>
                            En s'approchant, il était possible d'interagir avec eux pour afficher un dialogue. J'ai créé 
                            moi-même le modèle d'un de ces PNJ avec le logiciel de modélisation 3D <strong>Blender</strong>.
                        </p>
                        
                        <p class="mx-auto">N'ayant pas de casque pour véritablement expérimenter la réalité virtuelle, 
                            j'ai utilisé mon téléphone pour contrôler la caméra en fonction des mouvements. Une partie de 
                            l'écran permettait d'avancer.
                        </p> 
                        <div class="rowflex" style="justify-content: center;align-items: center;">
                            <figure class="figure" style="width: 30em;">
                                <img src="images/ile6.png"  class="figure-img img-fluid rounded" alt="Image île"
                                >
                                <figcaption class="figure-caption">Vue depuis l'île</figcaption>
                            </figure> 
                            <div style="width: 25em">   
                                <figure class="figure col-sm">
                                    <img src="images/ile2.png" class="figure-img img-fluid rounded" alt="Cabane">
                                    <figcaption class="figure-caption">Vue de la forêt</figcaption>
                                </figure> 
                                <figure class="figure col-sm">
                                    <img src="images/ile4.png" class="figure-img img-fluid rounded" alt="Personnage Blender" >
                                    <figcaption class="figure-caption">Personnage dans Blender</figcaption>
                                </figure>
                            </div> 
                        </div>                 `
    },
    {
        logo:'<h2>QUOTIDIEN <br> NUMÉRIQUE</h2>',
        idName: "detailsQN",
    categorie : ["DÉVELOPPEMENT WEB", "CRÉATION GRAPHIQUE"],
        backgroundImage: 'background-image: url(../images/urban1.png); background-position: top;',
        details: `  <p class="mx-auto">Un autre projet réalisé lors de ma première année de BUT MMI était la conception, 
                        en groupe de 4 personnes, d'un site dédié à <strong>l'innovation</strong>. Ce site devait comporter un motion design 
                        présentant l'une de ces innovations. Nous avons choisi de présenter <strong>Urban Canopee</strong>, des mobiliers urbains 
                        végétaux écologiques. J'ai été chargé de concevoir le design du personnage principal, des Urban Canopee
                         et d'un camion. J'ai également animé une partie du motion design à l'aide d'<strong>After Effects</strong>.
                    </p>
                    <figure class="figure text-center item">
                        <img src="images/urban1.png" class="figure-img img-fluid rounded w-75" alt="Visuel principal du site">
                        <figcaption class="figure-caption">Visuel principal du site</figcaption>
                    </figure>
                    <figure class="figure text-center item">
                        <video controls class="w-75">
                            <source src="/images/motionDesign.mp4" type="video/mp4" />
                        </video>
                        <figcaption class="figure-caption">Motion design</figcaption>
                    </figure>               `
    },
    {
        logo:'<h2>FLYERS</h2>',
        idName: "detailsFlyers",
    categorie : ["CRÉATION GRAPHIQUE"],
        backgroundImage: 'background-image: url(../images/flyer1.jpg);',
        details: ` <p class="m-3 mx-auto">Un autre projet réalisé lors de mon BUT MMI était la création de <strong>flyers</strong> de présentation de l'IUT, de la formation ainsi que de la ville de Saint-Lô. 
                        Ces flyers en anglais ayant pour but d'attirer des élèves étrangers pour un échange universitaire. 
                    </p>
                    <div class="rowflex">
                        <figure class="figure text-center item">
                            <img src="images/flyer1.jpg" style="width: 70%;" class="figure-img img-fluid rounded" alt="Recto Flyer">
                            <figcaption class="figure-caption">Présentation de Saint-Lô</figcaption>
                        </figure>
                        <figure class="figure text-center item">
                            <img src="images/flyer2.jpg" style="width: 70%;" class="figure-img img-fluid rounded" alt="Verso Flyer">
                            <figcaption class="figure-caption">Présentation du BUT MMI</figcaption>
                        </figure>
                    </div>               `
    },
    
];

const categoryClasses = {
    "UX DESIGN": "text-purple",
    "DÉVELOPPEMENT WEB": "text-blue",
    "GRAPHISME": "text-orange",
    "CRÉATION GRAPHIQUE": "text-orange",
    "DISPOSITIF INTERACTIF": "text-red",
};

function createProjectElement(projet, index) {
    const firstClass = index === 0 ? "P1first" : "";
    const moveOut = index > 5 ? "moveOut" : "";
    const nextProject = index === 0 ? "" : "hidden";

    return `
        <div class="projectImg ${firstClass} ${moveOut}">
            <div class="nextProject ${nextProject}">X</div>
            <div class="projectFace slide">
                ${projet.logo}
                <div class="categories">
                    ${projet.categorie.map(cat => `<p class="category ${categoryClasses[cat] ?? ''}">${cat}</p>`).join('')}
                </div>
                <button type="button" class="btn btn-lg">
                Détails 
                </button>
                <div class="background-image" style="${projet.backgroundImage}"></div>
                <div class="overlay"></div>
            </div>
            <div class="details d-none" id="${projet.idName}">
                ${projet.details}
                <div class="returnArrow">Haut de la page</div>
            </div>
        </div>
    `;
}

document.getElementById("liste-projets").innerHTML = projets
.map(createProjectElement)
.join("");