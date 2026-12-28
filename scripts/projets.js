const projets = [
    {
    logo:'<h2>MÉMOIRE</h2>',
        idName: "projetMemoire",
        categorie : ["UX DESIGN", "2026"],
        backgroundImage: 'background-image: url(../images/memoireBG.png);',
        details: `  <h3 class="text-purple">Contexte</h3>
                    <p>
                        Réalisé au long de mes deux années de master <b>DIMI</b> (Design d’Interface Multimédia et Internet), ce mémoire s’intéresse à la manière dont les interfaces de logiciels de musique assistées par ordinateur (MAO) influence la musique contemporaine. 
                    </p>
                    <p> 
                        Ce sujet m’est venu en raison de mon intérêt et de ma propre pratique de création musicale via ces logiciels. Les interfaces influençant en partie la manière dont les logiciels sont utilisés, je me suis ainsi questionné sur la façon dont cette influence se mettait en place dans le <b>processus créatif musical</b>.
                    </p>
                    <p>
                        Ce mémoire est organisé en cinq grandes parties. J’analyse dans un premier temps les <b>interfaces</b> de plusieurs logiciels de MAO, avant de m’intéresser aux notions de <b>créativité</b> et de processus créatif. J’étudie ensuite la manière dont ces logiciels transforment le rapport aux différents <b>éléments musicaux</b>, ainsi que les phénomènes de <b>standardisation</b> qu’ils peuvent engendrer et les limites induites par leurs interfaces. Enfin, je m’intéresse aux nouvelles manières de concevoir et d’organiser les interfaces dédiées aux logiciels de création musicale.
                    </p>
                    <div >
                        <button class="MemoireButton" onclick="window.open('../documents/Memoire_M2_DIMI_PaulLebee.pdf', '_blank')">
                        <span style="background-color:white; border-radius: 50%; padding: 5px;">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="#000000"><path d="M10,14h4V12H10v2Zm0-3h8V9H10v2Zm0-3h8V6H10V8ZM8,18q-0.82,0-1.41-0.59T6,16V4Q6,3.17 6.59,2.59T8,2H20q0.83,0 1.41,0.59T22,4V16q0,0.82-0.59,1.41T20,18H8Zm0-2H20V4H8V16ZM4,22q-0.82,0-1.41-0.59T2,20V6H4V20H18v2H4ZM8,4V16V4Z"/></svg>  
                        </span>
                        Lire le mémoire
                        </button>   
                    </div>
                        `, 
    },
    {
    logo:'<img src="images/Aponte_logo.png" alt="logo aponte" style="width: 20em;">',
        idName: "projetAponte",
        categorie : ["UX DESIGN", "2025"],
        // backgroundImage: 'background: #694BAC; background: linear-gradient(180deg, rgba(105, 75, 172, 1) 0%, rgba(147, 99, 196, 1) 100%);',
        // overlayClass: 'backdrop-filter: blur(0px); background-color: rgba(0, 0, 0, 10%);',
        backgroundImage: 'background-image: url(../images/Aponte_services.png);',
        details: `  <h3 class="text-purple">Contexte</h3>
                    <p>
                      Dans le cadre de mon master DIMI, nous avons été amenés à participer à un <b>hackathon</b> de design où plusieurs entreprises étaient conviées afin de proposer un projet ou soumettre une problématique à laquelle nous devions répondre par groupe de cinq en une semaine.
                    </p>
                    <h3 class="text-purple">La demande</h3>
                    <p>L’entreprise rattachée à notre groupe était <b>A Ponte</b>, une entreprise d'aide à la collaboration multiculturelle. Elle accompagne des équipes en Europe, en Amérique latine et à distance, via des ateliers, des formations et des accompagnements sur-mesure centrés sur l’humain. Le client souhaitait refondre son site pour valoriser son approche multiculturelle, améliorer sa visibilité au niveau du SEO et placer ses services au premier plan.</p>
                    <figure class="figure item text-center">
                        <img src="images/Aponte_landing.png" class="figure-img img-fluid rounded mx-auto" style="--w-desktop: 800px;" alt="Landing page du prototype du site">
                        <figcaption class="figure-caption">Landing page du prototype du nouveau site</figcaption>
                    </figure>
                    <h3 class="text-purple">Démarche</h3>
                    <p>
                       Nous avons commencé par comprendre l’entreprise grâce à la méthode des <b>5W</b>, puis mené des <b>entretiens utilisateurs</b> auprès de managers confrontés à des tensions ou à des difficultés d’intégration dans leurs équipes. Ces retours nous ont permis de construire un <b>user journey</b> qui a mis en avant la confusion, la frustration et la méfiance des visiteurs vis-à-vis du site.<br> L’audit a dégagé trois axes : clarifier la proposition de valeur, renforcer la confiance et adapter la charte graphique. <br>Nous avons formulé la problématique suivante : <b>comment aider des équipes multiculturelles à percevoir, dès les premières secondes, l’expertise et la fiabilité d’A Ponte ? </b><br>Un <b>storyboard</b> a ensuite illustré le parcours idéal, du problème d’intégration jusqu’à l’intervention de l’entreprise.
                    </p>
                    <figure class="figure item text-center">
                        <img src="images/Aponte_userJourney.png" class="figure-img img-fluid rounded mx-auto" style="--w-desktop: 800px;" alt="User journey">
                        <figcaption class="figure-caption">User journey de l'ancien site d'Aponte</figcaption>
                    </figure>
                    <h3 class="text-purple">Production</h3>
                    <p>
                      Après des <b>crazy 8</b> et des <b>wireframes</b> low fidelity pour valider l’architecture, nous avons défini la <b>direction artistique</b> : violet pour la créativité, jaune et rouge pour la diversité, formes arrondies et <b>illustrations dessinées à la main</b> pour le côté humain. Un <b>prototype Figma</b> a été conçu pour tester la compréhension de l’offre, la crédibilité et le passage à l’action, avec un <b>CTA</b> de contact toujours visible dans le header.
                    </p>
                    <div class="rowflex">
                        <figure class="figure item text-center">
                            <img src="images/Aponte_services.png" class="figure-img img-fluid rounded mx-auto" style="--w-desktop: 800px;" alt="Page de présentation des services">
                            <figcaption class="figure-caption">Page de présentation des services</figcaption>
                        </figure>
                        <figure class="figure item text-center">
                            <img src="images/Aponte_grok.png" class="figure-img img-fluid rounded  mx-auto" style="--w-desktop: 800px; border: 1px solid #ccc;" alt="Page d'achat du jeu GROK">
                            <figcaption class="figure-caption">Page d'achat du jeu GROK</figcaption>
                        </figure>
                    </div>
                     <h3 class="text-purple">Tests et résultats</h3>
                    <p>
                        Testé auprès de 4 participants, le prototype a donné une bonne première impression : l’identité visuelle et la dimension multiculturelle rassurent les visiteurs. Les retours nous ont suggéré d’ajouter des preuves concrètes, de mieux exploiter les illustrations avec des photos réelles et de mieux mettre en scène le jeu GROK.
                    </p>
                    <p>
                      Pour la suite des travaux, nous avons proposé une <b>stratégie SEO</b> : articles structurés, pages piliers, publication régulière, maillage interne, optimisation des balises et backlinks de qualité, avec une liste de mots-clés centrés sur l’interculturel.
                    </p>
                        `, 
    },
      {
    logo:'<div style="display: flex;justify-content: center; gap: 50px; padding-inline:20px"><div style="display:flex; align-items: center;"><h2  id="104title">MON <span style="color: #F04E23;">GUIDE</span><image id="GUIDE104img" src="images/directions_walk.svg"></h2></div><img src="images/logo104.png" id="logo104" alt="logo 104 paris" style="display: block; width: 200px; height: auto; max-width: 100%; object-fit: contain; flex-shrink: 0; margin: 0;"></div>',
        idName: "projet104",
        categorie : ["UX DESIGN", "2026"],
        backgroundImage: 'background-image: url(../images/104bg.jpg); background-position: top; filter: brightness(1.2);',
        overlayClass: 'background-color: rgba(0, 0, 0, 10%);',
        details: `  
                    <h3 class="text-purple">Contexte</h3>
                    <p>
                        Ce projet fut le projet majeur de ma seconde année de master DIMI. Réalisé par groupe de cinq, chaque groupe était lié à différentes parties prenantes et devait répondre à un besoin de design. 
Notre groupe à du répondre à une demande commune de deux partie prenantes : le <b>foyer Michel Cahen</b>, un foyer pour adultes en situation de handicap mental et/ou psychiques et le <b>Centquatre-Paris</b>, un espace culturel parisien.  
                    </p>
                    <p> 
                        La demande pour ce projet était de créer une solution permettant aux résidents du foyer de découvrir le Centquatre et faciliter leurs visites sur place. Le foyer Michel Cahen souhaitait valoriser les activités culturelles auprès des résidents, tandis que le Centquatre cherchait à améliorer l’accessibilité aux publics en situation de handicap mental et/ou psychiques.
                    </p>
                    <!-- Conteneur principal pour le carrousel -->
                    <div class="container">
                        <!-- Élément carrousel -->
                        <div class="carousel">
                            <!-- Conteneur interne pour les diapositives -->
                            <div class="carousel-inner">
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_accueil.png" alt="page d'accueil de l'application">
                                        <figcaption class="figure-caption">Page d'accueil de l'application</figcaption>
                                    </figure>
                                </div>
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_toutes_activites.png" alt="page d'activites de l'application">
                                        <figcaption class="figure-caption">Page d'activités</figcaption>
                                    </figure>
                                </div>
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_activite.png" alt="page des activités de l'application">
                                        <figcaption class="figure-caption">Détail d'une activité</figcaption>
                                    </figure>
                                </div>
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_plan.png" alt="plan présent surl'application">
                                        <figcaption class="figure-caption">Plan FALC</figcaption>
                                    </figure>
                                </div>
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_guidage.png" alt="page de guidage de l'application">
                                        <figcaption class="figure-caption">Page de guidage de l'application</figcaption>
                                    </figure>
                                </div>
                                <div class="slideCarousel">
                                    <figure class="figure item text-center">
                                        <img src="images/104_questionnaire.png" alt="page de questionnairede l'application">
                                        <figcaption class="figure-caption">Page de partage de ressenti</figcaption>
                                    </figure>
                                </div>
                            </div>
                            <!-- Conteneur pour les boutons de navigation -->
                            <div class="carousel-controls">
                                <!-- Bouton pour passer à la diapositive précédente -->
                                <button id="prev"><img src="images/chevron_left.svg" alt="Précédent" style="--w-desktop: 30px; --w-mobile: 40px;"></button>
                                <!-- Bouton pour passer à la diapositive suivante -->
                                <button id="next"><img src="images/chevron_right.svg" alt="Suivant" style="--w-desktop: 30px; --w-mobile: 40px;"></button>
                            </div>
                            <!-- Conteneur pour les points de navigation -->
                            <div class="carousel-dots"></div>
                        </div>
                    </div>
                    <h3 class="text-purple">Entretiens, collecte d’informations</h3>
                    <p>
                        Pour ce projet la première étape fut de comprendre notre public cible ainsi que les enjeux du projet. 
Pour mieux cerner ses besoins, ses attentes et ses problématiques, notre groupe a organisé une première visite au sein du foyer.
Lors de cette visite l’équipe du foyer nous a permis de rencontrer les résidents et d’avoir des temps d’échange avec eux. Nous avons pu leur expliquer le projet et recueillir de premières attentes via la mise en place d’un <b>focus group</b>. 
L’équipe nous a également fourni un document de projet d’établissement comportant de nombreuses données sur l’organisation du foyer et le profil de résidents. 
                    </p>
                     <p>
                        En plus de ce temps au foyer nous avons également organisé une visite au 104. Un responsable nous a fait découvrir le lieu à travers une visite personnalisée, en compagnie de plusieurs résidents du foyer. Cette visite fut l’occasion pour notre groupe de mener une <b>observation in-situ</b>, d’observer notre public cible dans le lieu, voir leurs réactions, leurs difficultés, recueillir leurs remarques. Cette étape nous a permis de déceler des points d’améliorations, notamment sur les repères visuels au sein du 104 et sur l’aspect bruyant et agité du lieu. 
                    </p>
                     <p>
                       À partir des informations recueillies, nous avons élaboré plusieurs <b>personas</b> représentant différents profils de résidents. Nous avons ensuite réalisé une carte d’empathie et une cartographie du parcours utilisateur afin d’identifier leurs envies, leurs difficultés et leur expérience lors d’une visite dans un lieu culturel comme le Centquatre. 
                    </p>
                     <p>
                    L’ensemble de ces étapes nous a permis de mieux cerner les besoins de notre public cible et de formuler la problématique à laquelle notre solution devait répondre :
                    </p>
                       <p>
                    <b>Comment pourrions-nous créer une solution inclusive, rassurante et non infantilisante qui présente le 104, lieu de vie socio-culturel, plus accessible et attrayant favorisant la compréhension du lieu et l’autonomie des personnes en situation de handicap psychique ou mental ?</b>
                    </p>
                    <figure class="figure text-center">
                        <img src="images/104_terrain.png" class="figure-img img-fluid rounded" alt="Etude de terrain" style="--w-desktop: 900px; --w-mobile: 100%;">
                        <figcaption class="figure-caption mx-auto">Éléments de recherche secondaires sur le 104</figcaption>
                    </figure>
    <h3 class="text-purple">Design, recherche de solution</h3>
                     <p>
 L’étape suivant de ce projet a été consacrée à l’idéation et à la conception de l’interface.
Nous avons organisé des séances de <b>brainstorming</b> en groupe afin de faire émerger différentes idées de solutions, en tenant compte des besoins et des fonctionnalités identifiés lors de notre phase de recherche.
La méthode de <b>tri de carte</b> nous a notamment permis d’organiser les fonctionnalités en thématiques afin de structurer notre solution et d’éliminer les solutions similaires. 
                    </p>
                     <p>
Nous avons ainsi choisi de concevoir une application permettant aux résidents de mieux comprendre le fonctionnement du Centquatre et de s’y repérer facilement.

La phase d’idéation nous a ensuite permis de définir un parcours utilisateur adapté à leurs besoins :
                    </p>
                     <p>
Pour le design de l’application nous nous sommes appuyés sur la charte graphique du 104. A partir de cette charte nous avons designé sur Figma les éléments d’interfaces en suivant la méthode <b>d’atomic design</b>, commençant par les plus petits éléments pour ensuite construire au fur et à mesure l’interface.  Pour que les éléments d’interfaces soient adaptés à notre public nous avons suivi la méthode FALC (Facile A Lire et à Comprendre) qui spécifie comment écrire et organiser les informations pour qu’elles soient simples pour un public en situation de handicap mental. 
                    </p>
                    <p>
Une fois une première version de la maquette réalisée il était important de rencontrer à nouveau les résidents du foyer afin de réaliser des <b>tests utilisateurs</b>. 
Nous avons mené des tests utilisateurs modérés, en accompagnant les résidents dans la prise en main de l’application. Chaque participant était invité à réaliser plusieurs tâches simples tout en décrivant ce qu’il comprenait de l’interface et des fonctionnalités proposées.
Ces tests nous ont permis de déceler plusieurs points d’amélioration, notamment au niveau de la taille trop petite de certains éléments d’interfaces ou du trop grand nombre d’informations sur certaines pages. 
Ces retours nous ont permis de mettre en place une deuxième version de la maquette que nous avons pu présenter aux parties prenantes lors d’une soutenance de fin de projet. 
                    </p>
                    
                        `, 
    },
    {
        logo:'<img src="images/LogoEneville.png" alt="logo eneville" style="width: 40em;">',
        idName: "projetEneville",
        categorie : ["UX DESIGN","2025"],
        backgroundImage: 'background-image: url(../images/eneville3.png);',
        details: `  <h3 class="text-purple">Contexte</h3>
                    <p>
                        Dans le cadre de mon master DIMI, nous avons été amenés à participer à un <b>hackathon</b> de design où plusieurs entreprises étaient conviées afin de proposer un projet ou soumettre une problématique à laquelle nous devions répondre par groupe de cinq en une semaine.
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
                            <img src="images/eneville4.png" class="figure-img img-fluid rounded mx-auto" alt="Page d'accueil du prototype du site" style="--w-desktop: 700px;">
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
        idName: "projetMP",
        categorie : ["DISPOSITIF INTERACTIF","2023"],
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
        idName: "projetHarmonize",
        categorie : ["DÉVELOPPEMENT WEB", "UX DESIGN","2024"],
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
                        <figure class="figure item text-center" style="width: auto;">
                            <img src="images/harmonize1.jpg"  class="figure-img img-fluid rounded mx-auto" style="--w-desktop: 250px;" alt="Page explorer">
                            <figcaption class="figure-caption">Page de cours et d'outils</figcaption>
                        </figure>
                        <figure class="figure item text-center" style="width: auto;">
                            <img src="images/harmonize2.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Page accueil élève" style="--w-desktop: 250px;">    
                            <figcaption class="figure-caption">Page d'accueil d'un élève</figcaption>
                        </figure>
                        <figure class="figure item text-center" style="width: auto;">
                            <img src="images/harmonize3.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Page messagerie" style="--w-desktop: 250px;">
                            <figcaption class="figure-caption">Page de messagerie</figcaption>
                        </figure>
                    </div>
                    <figure class="figure item text-center">
                        <img src="images/harmonize4.jpg" class="figure-img img-fluid rounded  mx-auto" alt="Lecteur partition Flat" style="width: 60%;">
                        <figcaption class="figure-caption">Le lecteur de partitions de Flat.io</figcaption>
                    </figure>                  `
    },
    {
        logo:'<img src="images/LogoStereo.png" alt="logo stereo" style="width: 20em;">',
        idName: "projetStereo",
        categorie : ["DÉVELOPPEMENT WEB", "UX DESIGN","2023"],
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
                            <img src="images/stereo1.png" class="figure-img img-fluid rounded mx-auto" alt="Page d'accueil du prototype du site" style="--w-desktop: 800px;">
                            <figcaption class="figure-caption">Page d'accueil du prototype du site</figcaption>
                        </figure>
                        <figure class="figure item text-center">
                            <img src="images/stereo2.png" class="figure-img img-fluid rounded  mx-auto" alt="Page d'historique du site" style="--w-desktop: 800px;">
                            <figcaption class="figure-caption">Page d'historique du site</figcaption>
                        </figure>
                    </div>
                    <figure class="figure item text-center">
                        <img src="images/stereo3.png" class="figure-img img-fluid rounded  mx-auto" alt="Wireframe du site" style="--w-desktop: 800px;">
                        <figcaption class="figure-caption">Wireframe du site</figcaption>
                    </figure>                `
    },
    {
        logo:'<h2>PROJET UNITY</h2>',
        idName: "projetPU",
        categorie : ["DISPOSITIF INTERACTIF", "GRAPHISME","2023"],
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
        logo:'<h2>QUOTIDIEN  NUMÉRIQUE</h2>',
        idName: "projetQN",
    categorie : ["DÉVELOPPEMENT WEB", "CRÉATION GRAPHIQUE","2022"],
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
        idName: "projetFlyers",
    categorie : ["CRÉATION GRAPHIQUE","2023"],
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
    const firstClass = index === 0 ? "P1first" : "DisplayNone";
    const moveOut = index >= 5 ? "moveOut" : "";
    const nextProject = index === 0 ? "" : "hidden";

    return `
        <div id="${projet.idName}" class="projectImg ${firstClass} ${moveOut}">
            <div class="projectFront slide">
                <div class="projectNavigation">
                    <div class="previousProject">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="rgb(255, 255, 255, 0.6)"><path d="M14,18L8,12l6-6l1.4,1.4L10.8,12l4.6,4.6L14,18Z"/></svg>
                    </div>
                    <div class="nextProject">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" height="24px" width="24px" fill="rgb(255, 255, 255, 0.6)"><path d="M12.6,12L8,7.4L9.4,6l6,6l-6,6L8,16.6L12.6,12Z"/></svg>
                    </div>
                </div>
                <div style="display: flex; justify-content: center; width: 100%; margin-bottom: 10px;">${projet.logo}</div>
                <div class="categories">
                    ${projet.categorie.map(cat => `<p class="category ${categoryClasses[cat] ?? 'text-date'}">${cat}</p>`).join('')}
                </div>
                <button type="button" class="btn btn-lg">
                Détails 
                </button>
                <div class="background-image" style="${projet.backgroundImage}"></div>
                <div class="overlay" style="${projet.overlayClass ?? ''}"></div>
            </div>
            <div class="details">
                ${projet.details}
                <div class="button returnArrow">Haut de la page</div>
            </div>
        </div>
    `;
}

document.getElementById("liste-projets").innerHTML = projets
.map(createProjectElement)
.join("");