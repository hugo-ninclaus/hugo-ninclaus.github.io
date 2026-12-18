/*
   ============================================================
   MES PROJETS
   ============================================================

   C'est le seul fichier à modifier pour gérer les projets.
   Chaque bloc { ... } donne :
     - une carte sur la page d'accueil (section Projets)
     - une page complète : projet.html?p=<id>

   Ajouter un projet  : copier un bloc, changer l'id, remplir.
   Retirer un projet  : supprimer son bloc.
   Changer l'ordre    : déplacer les blocs (l'ordre ici = l'ordre sur le site).

   Champs :
     id           court, sans espace ni accent, il sert dans l'adresse
     titre        nom du projet
     accroche     phrase sous le titre, sur la page du projet
     categorie    petite ligne au-dessus du titre
     annee        texte libre ("2026", "2025 – 2026"...)
     cadre        "Projet scolaire", "Projet personnel"...
     statut       optionnel : petite pastille ("En cours"...)
     resume       texte de la carte (2-3 lignes)
     stack        liste des technos
     large        optionnel : true = carte en pleine largeur sur l'accueil

     couverture   l'image de la carte :
                    - un dessin du site : "parking", "serveur"
                      (voir assets/js/couvertures.js)
                    - ou une image : { image: "assets/img/projets/x.jpg" }

     apercu       optionnel : adresse d'un site en ligne, affiché en direct
                  dans une fenêtre de navigateur en haut de la page projet
                  (à la place de la couverture)

     liens        optionnel : [{ texte: "...", url: "..." }]
     images       optionnel : galerie de la page projet, photos et vidéos mélangées
                    - une photo  : { src: "...", legende: "..." }
                      (ajouter entier: true pour l'afficher sans la recadrer, ex. un schéma)
                    - une vidéo  : { video: "....mp4", affiche: "image d'attente.jpg", legende: "..." }
     contexte, realisation, bilan
                  texte de la page. Une chaîne = un paragraphe,
                  une liste de chaînes = plusieurs paragraphes.
                  Le HTML simple est accepté (<code>, <a>, <strong>).
*/

const PROJETS = [
    {
        id: "robot",
        titre: "Robot autonome",
        accroche: "Une base roulante qui trace sa route seule.",
        categorie: "Mécatronique",
        annee: "2026",
        cadre: "Projet scolaire · équipe de six",
        resume: "Une base roulante autonome sur Arduino : elle avance en ligne droite grâce à l'asservissement de ses moteurs, détecte les obstacles par ultrasons, les contourne et reconnaît un mur pour changer de direction, sans gyroscope.",
        stack: ["Arduino", "C / C++", "Asservissement PI", "Simulink", "Encodeurs", "Ultrasons HC-SR04", "Pont en H L293D", "SolidWorks"],
        large: true,
        couverture: { image: "assets/img/projets/robot-photo.jpg", alt: "Le robot autonome tenu en main : châssis noir, deux roues bleues, Arduino et capteurs à ultrasons à l'avant." },
        images: [
            { dessin: "organigramme", legende: "Le programme du robot : il lit un capteur toutes les 50 ms et avance droit. S'il voit un obstacle deux fois de suite, il s'arrête et tourne de 45° : ce qui sort vite du champ est un obstacle, qu'il contourne ; ce qui reste visible est un mur, qu'il longe avant de changer de direction." },
            { video: "assets/img/projets/robot-essai.mp4", affiche: "assets/img/projets/robot-essai.jpg", legende: "Essai du robot : il avance seul, en ligne droite." }
        ],
        contexte: "Projet de mécatronique de 2e année, à six. Le cahier des charges : la base roulante d'un robot qui cartographie la radioactivité au sol d'une zone de stockage. Le robot doit parcourir la zone en lignes droites, contourner les obstacles et changer de direction au mur, sur un sol parfois glissant et sans gyroscope. Mon rôle : le câblage et les essais.",
        realisation: [
            "Par trinômes, nous avons d'abord appris à piloter un moteur (PWM, pont en H L293D) puis à l'asservir : réponse indicielle relevée au codeur, modèle du premier ordre, correcteur réglé sous Simulink. À six, nous avons ensuite construit la base : deux moteurs à encodeur, une roue libre, un Arduino Uno et deux capteurs à ultrasons HC-SR04 à l'avant.",
            "Chaque roue a son propre correcteur PI, écrit à la main (la librairie PID était interdite) et exécuté toutes les 50 ms. Au-dessus, le programme calcule l'orientation du robot et son écart à la ligne à partir des distances parcourues par les deux roues : si une roue patine, le robot revient de lui-même sur sa ligne.",
            "Pour distinguer un obstacle d'un mur avec deux capteurs qui ne regardent que devant, le robot tourne de 45° et compte combien de fois il voit encore quelque chose : un obstacle sort vite du champ, un mur reste visible. Des sécurités coupent les moteurs si un objet arrive à moins de 10 cm ou si une roue reste bloquée 3 s."
        ],
        bilan: "Le projet où la théorie de l'asservissement est devenue concrète : chaque moteur est différent, et c'est le réglage du correcteur qui permet au robot de tenir sa ligne."
    },

    {
        id: "smarthouse",
        titre: "SmartHouse",
        accroche: "Une maison connectée, suivie depuis un téléphone.",
        categorie: "IoT & web",
        annee: "2026 – 2027",
        cadre: "Projet scolaire · en équipe",
        resume: "Une maison connectée sur Arduino, réalisée à quatre sans aucun achat : un boîtier imprimé en 3D mesure le confort de la pièce et surveille l'entrée, et envoie tout en MQTT chiffré vers un site Flask, utilisable sur ordinateur comme sur téléphone.",
        stack: ["Arduino", "C / C++", "MQTT", "TLS", "Python", "Flask", "SQLite", "Modélisation 3D"],
        couverture: { image: "assets/img/projets/smarthouse-boitier.jpg", alt: "Le boîtier blanc VerySecure tenu en main : une caméra, deux capteurs à ultrasons et la grille du capteur BME680.", legende: "Le boîtier VerySecure, que j'ai modélisé et imprimé en 3D en plastique recyclé : la caméra en haut, les deux yeux du capteur à ultrasons au milieu, la grille du capteur BME680 en bas." },
        images: [
            { dessin: "maison", legende: "Le chemin des données : le boîtier mesure, envoie en MQTT chiffré, et le site Flask affiche tout sur téléphone." },
            { src: "assets/img/projets/smarthouse-ordinateur.jpg", entier: true, legende: "Le tableau de bord sur ordinateur : les mesures sur 24 h, la consigne de température, l'alarme avec le direct de la caméra, et l'état des appareils." }
        ],
        contexte: "Projet de domotique de 2e année, en équipe de quatre (équipe VerySecure) : concevoir un système embarqué connecté pour une maison intelligente, de l'étude des documentations jusqu'au prototype. Le cahier des charges imposait l'Arduino UNO R4 WiFi, le capteur BME680 et une caméra, l'envoi des données par Wi-Fi, un tableau de bord sur ordinateur et téléphone, des réactions automatiques, et une sécurité prouvée par un jeu d'attaques. Mon rôle : le montage électronique et la modélisation 3D du boîtier.",
        realisation: [
            "Dans le boîtier, un Arduino UNO R4 WiFi lit le BME680 (température, humidité, pression, qualité de l'air), un capteur à ultrasons HC-SR04 qui détecte une présence à l'entrée, et une caméra ArduCAM pour les photos et le direct. Un buzzer sert de sirène et une LED RGB donne l'état de la carte d'un coup d'œil. La carte ne décide rien : elle mesure, envoie et obéit. Elle tient le coup seule, avec plusieurs Wi-Fi de secours, un chien de garde et une reconnexion automatique.",
            "Les mesures partent en MQTT, chiffrées en TLS, vers un broker Mosquitto. Un pont en Python vérifie chaque valeur, l'enregistre dans une base SQLite et applique les règles : alarme activée et présence à moins de 50 cm, le buzzer sonne, la caméra prend une photo et une alerte part sur les téléphones. Un écart de plus de 2 °C avec la consigne propose le chauffage ou le ventilateur.",
            "Le site Flask affiche toute la maison en temps réel, gère la famille avec trois rôles et impose la double authentification. Deux scripts d'attaque (scan de ports, écoute du Wi-Fi, injection SQL, CSRF, force brute…) prouvent que les protections tiennent, et Wireshark montre la différence entre MQTT en clair et MQTT chiffré."
        ],
        bilan: "Le projet où tout se relie : électronique, réseau, base de données, web et sécurité. Ce que j'en retiens : la fiabilité vient des détails. Une correction de capteur (le BME680 chauffait de 2,5 °C à cause de la carte), une hystérésis ou une reconnexion automatique font la différence entre une démo qui marche et un système utilisable au quotidien."
    },

    {
        id: "fil-rouge",
        titre: "NEO PARK",
        accroche: "Un parking qui guide ses usagers.",
        categorie: "Électronique & web",
        annee: "2025 – 2026",
        cadre: "Projet scolaire · en équipe",
        resume: "Un parking intelligent en maquette : des LED guident jusqu'à la place libre la plus proche, une caméra reconnaît les plaques et un écran affiche les places disponibles en temps réel.",
        stack: ["Arduino", "Circuits", "Modélisation 3D", "HTML", "CSS", "JavaScript"],
        couverture: { image: "assets/img/projets/fil-rouge-maquette.jpg", alt: "La maquette terminée du parking NEO PARK, avec ses quatre places et ses voitures miniatures." },
        images: [
            { video: "assets/img/projets/neopark-conception.mp4", affiche: "assets/img/projets/neopark-conception.jpg", legende: "Conception de la maquette : l'assemblage du parking modélisé sous SolidWorks." },
            { src: "assets/img/projets/fil-rouge-impression.jpg", legende: "En cours de construction : les modules du parking imprimés en 3D, avant le montage de l'électronique." },
            { src: "assets/img/projets/neopark-schema.jpg", entier: true, legende: "Schéma électrique : l'ESP32 et sa caméra pour l'accès, l'Arduino Uno pour les places, les LED et l'écran. Cliquez pour l'agrandir." },
            { video: "assets/img/projets/neopark-essai.mp4", affiche: "assets/img/projets/neopark-essai.jpg", legende: "Essai de la maquette : la barrière et le guidage par LED en fonctionnement." }
        ],
        contexte: "Ce projet nous a été donné comme projet de fin d'année. Le but : créer un parking intelligent, avec des fonctionnalités qu'on ne trouve nulle part ailleurs.",
        realisation: [
            "Nous avons choisi trois fonctionnalités. D'abord, un chemin de LED qui guide l'usager vers la place la plus proche, qu'il ait réservé ou non, grâce à un algorithme glouton.",
            "Ensuite, une caméra qui lit les plaques d'immatriculation pour vérifier si l'usager est enregistré. Enfin, des capteurs reliés à un écran LCD qui affiche à l'entrée le nombre de places restantes, en temps réel.",
            "Une application permet en plus de réserver une place à l'avance et de choisir la durée du stationnement."
        ],
        bilan: "Un projet long, qui m'a fait combiner presque tout ce que j'ai appris dans l'année : la modélisation 3D, les circuits électroniques, JavaScript, HTML et CSS. Et le premier où il a fallu se répartir le travail et tenir les délais en équipe."
    },

    {
        id: "homelab",
        titre: "Homelab Proxmox",
        accroche: "Mon petit datacenter, à la maison.",
        categorie: "Infra & réseau",
        annee: "2026",
        cadre: "Projet personnel",
        resume: "Deux ordinateurs réunis en cluster Proxmox : un mini PC HP EliteDesk allumé jour et nuit, avec Home Assistant et AdGuard, et une ancienne tour recyclée, avec mon cloud perso Nextcloud sur 2 To en RAID et Jellyfin relié à mon NAS. Grâce à Tailscale, j'accède à tout de n'importe où, sans ouvrir un seul port sur ma box.",
        stack: ["Proxmox VE", "Debian", "Conteneurs LXC", "Nextcloud", "RAID 1", "Jellyfin", "Home Assistant", "AdGuard Home", "Tailscale", "SSH", "Wake-on-LAN", "Bash"],
        couverture: "proxmox",
        images: [
            { src: "assets/img/projets/homelab-proxmox.jpg", entier: true, legende: "Le tableau de bord Proxmox : le cluster « hugo-datacenter » réunit les deux machines, avec leurs conteneurs, leur machine virtuelle et leurs stockages." },
            { dessin: "datacenter", legende: "L'architecture : les deux machines en cluster, et le tunnel Tailscale qui me permet d'y accéder depuis mon Mac ou mon téléphone, où que je sois." }
        ],
        contexte: "Je voulais un vrai terrain d'entraînement pour l'administration système et réseau, et pouvoir garder la main sur mes machines même loin de chez moi. Plutôt que de louer des serveurs, j'ai monté mon propre « datacenter » avec deux ordinateurs que j'avais déjà.",
        realisation: [
            "J'ai installé Proxmox VE sur deux machines : la machine 1, un mini PC HP EliteDesk, sobre et toujours allumé, et la machine 2, une ancienne tour que j'ai recyclée pour l'occasion. Je les ai réunies dans un cluster, « hugo-datacenter » : un seul tableau de bord pour gérer les deux, leurs machines virtuelles et leurs conteneurs. J'ai aussi configuré les dépôts sans abonnement pour garder le système à jour.",
            "La machine 1 fait tourner les services de la maison : Home Assistant pour la domotique, et AdGuard Home, le serveur DNS de tout le réseau, qui bloque les publicités et les traqueurs sur chaque appareil connecté.",
            "La machine 2 héberge Nextcloud, mon propre cloud pour stocker documents et photos, comme un Google Drive, avec 2 To d'espace. Les données sont en RAID 1 sur deux disques durs : chaque fichier existe en double, et si un disque lâche, rien n'est perdu. Elle fait aussi tourner Jellyfin, relié au NAS de la maison : les films restent sur le NAS, et Jellyfin les lit pour les diffuser sur la télé, le téléphone ou l'ordinateur.",
            "Pour l'accès à distance, Tailscale tourne sur la machine 1 en « subnet router » : depuis mon Mac ou mon téléphone, où que je sois, je rejoins tout le réseau de la maison par un tunnel chiffré (WireGuard), sans rien exposer sur internet. La machine 1 pilote aussi ma tour Windows : un script Bash l'allume en Wake-on-LAN et l'éteint en SSH (<code>pc on</code> / <code>pc off</code>), et une routine cron l'éteint à 23 h et la rallume à 10 h."
        ],
        bilan: "Mon projet le plus proche d'un vrai métier d'admin : virtualisation, stockage, réseau, VPN, scripts et dépannage. J'y ai appris ce qu'est le quorum d'un cluster, à mes dépens : avec deux nœuds, si l'un s'éteint, l'autre se bloque. Prochaine étape : un troisième vote pour le quorum, et une sauvegarde du cloud hors de la maison."
    },

    {
        id: "monster",
        titre: "Redesign de Monster",
        accroche: "Réinventer le site d'une grande marque.",
        categorie: "Développement front-end",
        annee: "2026",
        cadre: "Projet scolaire",
        resume: "Le site de Monster Energy repensé de zéro en HTML et CSS : plus simple à parcourir, avec les athlètes sponsorisés mis en avant.",
        stack: ["HTML", "CSS"],
        couverture: { image: "assets/img/projets/monster.jpg" },
        apercu: "https://hugo-ninclaus.github.io/Projet_html/",
        liens: [
            { texte: "Voir le site", url: "https://hugo-ninclaus.github.io/Projet_html/" },
            { texte: "Code source", url: "https://github.com/hugo-ninclaus/Projet_html" },
        ],
        contexte: "Ce projet nous a été donné comme note finale du cours de HTML/CSS. Le défi : réinventer un site qui existe déjà, en repensant entièrement son style, son agencement et ses fonctionnalités.",
        realisation: "J'ai conçu une version plus simple à utiliser, organisée par univers : boissons, athlètes, événements, actualités. Les grands athlètes sponsorisés par la marque sont mis en avant, chacun avec un lien vers sa page Wikipédia.",
        bilan: "C'est avec ce projet que j'ai vraiment pris goût au HTML, au CSS et au design d'interfaces. J'ai rencontré plusieurs problèmes en cours de route, et j'ai appris à les résoudre grâce à la documentation plutôt qu'en les contournant."
    }

];
