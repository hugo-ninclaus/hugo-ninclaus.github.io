/*
   Couvertures des projets.

   Un projet peut avoir pour couverture :
     - une image : couverture: { image: "assets/img/projets/x.jpg" }
     - un dessin de ce fichier : couverture: "parking" (le nom d'une
       fonction ci-dessous)

   Les dessins sont en SVG, avec les couleurs du site (variables CSS).
   Leurs styles et animations
   sont dans assets/css/couvertures.css (préfixe "cv-").
*/

var COUVERTURES = {

    /* ---------- Projet fil rouge : le parking vu de dessus ---------- */

    parking: function () {
        var places = "";
        var occupees = [0, 1, 3];   // la place 2 est libre

        for (var i = 0; i < 4; i++) {
            var x = 170 + i * 105;
            var cx = x + 52.5;
            var libre = occupees.indexOf(i) === -1;

            places += '<rect class="cv-capteur ' + (libre ? "cv-capteur-libre" : "") + '" x="' + (cx - 10) + '" y="54" width="20" height="7" rx="2"/>';

            if (libre) {
                places +=
                    '<rect class="cv-libre" x="' + (x + 8) + '" y="66" width="89" height="104" rx="8"/>' +
                    '<text class="cv-libre-txt" x="' + cx + '" y="124" text-anchor="middle">libre</text>';
            } else {
                places +=
                    '<g class="cv-voiture cv-voiture-' + i + '">' +
                        '<rect x="' + (cx - 34) + '" y="76" width="68" height="94" rx="16"/>' +
                        '<rect class="cv-vitre" x="' + (cx - 26) + '" y="94" width="52" height="20" rx="6"/>' +
                        '<rect class="cv-vitre" x="' + (cx - 24) + '" y="146" width="48" height="12" rx="4"/>' +
                    "</g>";
            }
        }

        // marquages au sol
        var lignes = '<path class="cv-marquage" d="M170 50 H590';
        for (var j = 0; j <= 4; j++) lignes += " M" + (170 + j * 105) + " 50 V176";
        lignes += '"/>';

        // le chemin de LED : le long de l'allée, puis vers la place libre
        var leds = "";
        var points = [];
        for (var k = 0; k < 9; k++) points.push([160 + k * 33, 292]);
        points.push([432, 256], [432, 222], [432, 190]);
        points.forEach(function (pt, n) {
            leds += '<circle class="cv-led-chemin" cx="' + pt[0] + '" cy="' + pt[1] + '" r="5" style="animation-delay:' + (n * 0.12).toFixed(2) + 's"/>';
        });

        return '<svg class="cv cv-parking" viewBox="0 0 640 400" role="img" aria-label="Parking vu de dessus : les LED guident vers la place libre">' +
            '<rect class="cv-sol" x="30" y="30" width="580" height="340" rx="22"/>' +
            lignes +
            '<path class="cv-axe" d="M170 262 H590"/>' +
            places +

            // entrée : écran LCD et barrière
            '<rect class="cv-lcd" x="50" y="56" width="84" height="46" rx="6"/>' +
            '<text class="cv-lcd-txt" x="92" y="75" text-anchor="middle">LIBRES</text>' +
            '<text class="cv-lcd-txt cv-lcd-grand" x="92" y="94" text-anchor="middle">1/4</text>' +
            '<line class="cv-barriere" x1="128" y1="310" x2="128" y2="232"/>' +
            '<circle class="cv-poteau" cx="128" cy="310" r="6"/>' +

            leds +

            '<text class="cv-annot" x="56" y="352">entrée</text>' +
            '<text class="cv-annot" x="160" y="330">guidage par LED</text>' +
            '<text class="cv-annot" x="486" y="196">capteurs ↑</text>' +
        "</svg>";
    },

    /* ---------- Homelab Proxmox : le cluster et l'accès à distance par Tailscale ---------- */

    datacenter: function () {
        var grille = "";
        for (var y = 206; y <= 266; y += 10) grille += "M92 " + y + " H138 ";

        return '<svg class="cv cv-datacenter" viewBox="0 0 640 400" role="img" aria-label="Deux serveurs Proxmox en cluster, joignables de n\'importe où par Tailscale">' +
            // le cluster
            '<rect class="cv-cluster" x="40" y="40" width="330" height="296" rx="18"/>' +
            '<text class="cv-annot" x="58" y="64">cluster · hugo-datacenter</text>' +

            // machine 2 : l'ancienne tour recyclée, deux disques en RAID 1
            '<rect class="cv-boitier" x="70" y="82" width="90" height="210" rx="12"/>' +
            '<rect class="cv-facade" x="82" y="94" width="66" height="186" rx="8"/>' +
            '<rect class="cv-baie" x="92" y="104" width="46" height="10" rx="3"/>' +
            '<rect class="cv-baie" x="92" y="118" width="46" height="10" rx="3"/>' +
            '<circle class="cv-bouton" cx="115" cy="152" r="12"/>' +
            '<path class="cv-icone" d="M115 145 V151 M110 148.5 A7 7 0 1 0 120 148.5"/>' +
            '<circle class="cv-led-alim" cx="103" cy="180" r="3"/>' +
            '<circle class="cv-led-act" cx="115" cy="180" r="3"/>' +
            '<circle class="cv-led-eteinte" cx="127" cy="180" r="3"/>' +
            '<path class="cv-grille" d="' + grille + '"/>' +
            '<text class="cv-annot" x="115" y="310" text-anchor="middle">machine 2 (m2)</text>' +
            '<text class="cv-annot" x="115" y="324" text-anchor="middle">tour recyclée</text>' +

            // le tableau de bord Proxmox
            '<rect class="cv-boite" x="196" y="82" width="158" height="128" rx="10"/>' +
            '<text class="cv-txt-petit" x="212" y="108">datacenter</text>' +
            '<path class="cv-repere" d="M206 120 H344"/>' +
            '<circle class="cv-led-alim" cx="216" cy="136" r="3"/>' +
            '<text class="cv-annot" x="224" y="140">home assistant</text>' +
            '<text class="cv-annot cv-annot-petit" x="348" y="140" text-anchor="end">m1</text>' +
            '<circle class="cv-led-alim" cx="216" cy="154" r="3"/>' +
            '<text class="cv-annot" x="224" y="158">adguard home</text>' +
            '<text class="cv-annot cv-annot-petit" x="348" y="158" text-anchor="end">m1</text>' +
            '<circle class="cv-led-act" cx="216" cy="172" r="3"/>' +
            '<text class="cv-annot" x="224" y="176">nextcloud</text>' +
            '<text class="cv-annot cv-annot-petit" x="348" y="176" text-anchor="end">m2</text>' +
            '<circle class="cv-led-act" cx="216" cy="190" r="3"/>' +
            '<text class="cv-annot" x="224" y="194">jellyfin</text>' +
            '<text class="cv-annot cv-annot-petit" x="348" y="194" text-anchor="end">m2</text>' +

            // machine 1 : le mini PC HP EliteDesk, toujours allumé
            '<rect class="cv-boitier" x="196" y="240" width="158" height="52" rx="10"/>' +
            '<rect class="cv-facade" x="206" y="250" width="138" height="32" rx="6"/>' +
            '<circle class="cv-led-alim" cx="220" cy="266" r="3"/>' +
            '<circle class="cv-led-act" cx="232" cy="266" r="3"/>' +
            '<text class="cv-annot" x="296" y="270" text-anchor="middle">proxmox</text>' +
            '<text class="cv-annot" x="275" y="310" text-anchor="middle">machine 1 (m1)</text>' +
            '<text class="cv-annot" x="275" y="324" text-anchor="middle">hp elitedesk · 24h/24</text>' +

            // le lien entre les deux nœuds
            '<path class="cv-cable" d="M160 266 H196"/>' +

            // le tunnel Tailscale, du mini PC vers le Mac et le téléphone
            '<path class="cv-tunnel" d="M354 266 H420 M420 158 V276 M420 158 H470 M420 276 H520"/>' +
            '<text class="cv-annot" x="428" y="226">tailscale</text>' +
            '<circle class="cv-paquet" r="4"><animateMotion dur="3s" repeatCount="indefinite" path="M354 266 H420 V158 H470"/></circle>' +
            '<circle class="cv-paquet" r="4"><animateMotion dur="3s" begin="1.5s" repeatCount="indefinite" path="M354 266 H420 V276 H520"/></circle>' +

            // n'importe où : le Mac et le téléphone
            '<text class="cv-annot" x="530" y="104" text-anchor="middle">n\'importe où</text>' +
            '<rect class="cv-boitier" x="470" y="118" width="120" height="80" rx="8"/>' +
            '<rect class="cv-facade" x="478" y="126" width="104" height="64" rx="4"/>' +
            '<text class="cv-txt-petit" x="530" y="162" text-anchor="middle">nextcloud</text>' +
            '<path class="cv-boitier" d="M456 198 H604 L594 208 H466 Z"/>' +
            '<rect class="cv-boitier" x="520" y="236" width="48" height="84" rx="10"/>' +
            '<rect class="cv-facade" x="525" y="244" width="38" height="66" rx="5"/>' +
            '<circle class="cv-led-alim" cx="544" cy="277" r="3"/>' +
            '<text class="cv-annot" x="544" y="342" text-anchor="middle">téléphone</text>' +
        "</svg>";
    },

    /* ---------- Homelab Proxmox : le logo, sur fond noir avec des lueurs orange (statique) ---------- */

    proxmox: function () {
        // des ondes orange qui partent de deux coins opposés
        var ondes = "";
        [70, 120, 170, 220].forEach(function (r, i) {
            var o = (0.32 - i * 0.07).toFixed(2);
            ondes += '<circle class="cv-px-onde" cx="0" cy="400" r="' + r + '" style="opacity:' + o + '"/>';
            ondes += '<circle class="cv-px-onde" cx="640" cy="0" r="' + r + '" style="opacity:' + o + '"/>';
        });

        return '<svg class="cv cv-proxmox" viewBox="0 0 640 400" role="img" aria-label="Logo Proxmox">' +
            '<defs><radialGradient id="cv-px-lueur">' +
                '<stop offset="0" stop-color="#e57000" stop-opacity="0.55"/>' +
                '<stop offset="0.45" stop-color="#e57000" stop-opacity="0.14"/>' +
                '<stop offset="1" stop-color="#e57000" stop-opacity="0"/>' +
            '</radialGradient></defs>' +
            '<rect class="cv-px-fond" width="640" height="400"/>' +
            '<circle cx="0" cy="400" r="300" fill="url(#cv-px-lueur)"/>' +
            '<circle cx="640" cy="0" r="300" fill="url(#cv-px-lueur)"/>' +
            '<circle cx="0" cy="0" r="170" fill="url(#cv-px-lueur)" opacity="0.45"/>' +
            '<circle cx="640" cy="400" r="170" fill="url(#cv-px-lueur)" opacity="0.45"/>' +
            ondes +
            // le logo officiel (Wikimedia Commons, domaine public), noir passé en blanc
            '<g transform="translate(100 166) scale(1.05) translate(1.87 1.87)">' +
            '<path class="cv-px-blanc" d="M 19.35157,0 C 17.87755,0 16.59295,0.26384 15.34571,0.79297 14.13626,1.3221 13.0777,2.0395 12.13282,2.98438 L 35.98243,29.13867 59.79297,2.98438 C 58.84809,2.0395 57.78895,1.3221 56.50391,0.79297 55.33226,0.26384 53.97265,0 52.57422,0 51.10021,0 49.70233,0.30221 48.45508,0.86914 47.17004,1.43607 46.11159,2.26732 45.12891,3.25 L 35.98243,13.37891 26.72266,3.25 C 25.77778,2.26732 24.71932,1.43607 23.39649,0.86914 22.22484,0.30221 20.82558,0 19.35157,0 Z M 35.98243,33.10742 12.13282,59.30078 c 0.94488,0.90709 2.00344,1.66228 3.21289,2.19141 1.24724,0.52913 2.53321,0.79297 3.93164,0.79297 1.5496,0 2.87189,-0.34001 4.11914,-0.86914 1.32283,-0.60473 2.45551,-1.39818 3.40039,-2.38086 l 9.18555,-10.12891 9.18359,10.12891 c 0.94488,0.98268 2.00402,1.77613 3.28906,2.38086 1.24725,0.52913 2.60733,0.86914 4.11914,0.86914 1.39843,0 2.75804,-0.26384 3.92969,-0.79297 1.28504,-0.52913 2.34418,-1.28432 3.28906,-2.19141 z"/>' +
            '<path class="cv-px-orange" d="M 7.86133,7.86133 C 6.34952,7.89913 4.87557,8.20065 3.55274,8.76758 2.19211,9.33451 1.02048,10.12865 0,11.11133 L 18.21875,31.14258 0,51.13672 c 1.02048,1.02047 2.19211,1.81325 3.55274,2.41797 1.32283,0.60472 2.79678,0.86972 4.30859,0.94531 1.6252,-0.0756 3.13869,-0.33921 4.53711,-1.01953 1.39843,-0.64252 2.60648,-1.51331 3.62695,-2.60937 L 33.97852,31.14258 16.02539,11.45117 C 14.92933,10.39291 13.7578,9.52407 12.35938,8.84375 10.96095,8.20123 9.48653,7.89913 7.86133,7.86133 Z m 56.08985,0 c -1.6252,0.0378 -3.06252,0.3399 -4.46094,0.98242 -1.39843,0.68032 -2.60775,1.54916 -3.66602,2.60742 L 37.94727,31.14258 55.82422,50.8711 c 1.05827,1.09606 2.26759,1.96685 3.66602,2.60937 1.39842,0.68032 2.83574,0.94394 4.46094,1.01953 1.62519,-0.0756 3.02286,-0.34059 4.3457,-0.94531 1.43622,-0.60472 2.53226,-1.3975 3.55273,-2.41797 L 53.66993,31.14258 71.84961,11.11133 C 70.82914,10.12865 69.7331,9.33451 68.29688,8.76758 66.97404,8.20065 65.57637,7.89913 63.95118,7.86133 Z m 161.30858,3.40039 c -2.57007,0 -4.98798,1.05829 -6.72656,2.79688 l 15.60938,17.04687 -15.60938,17.19531 c 1.73858,1.73859 4.15649,2.83594 6.72656,2.83594 2.83465,0 5.29267,-1.17205 7.03125,-3.09961 l 8.61719,-9.52539 8.61719,9.52539 c 1.73858,1.92756 4.19534,3.09961 6.99219,3.09961 2.60787,0 4.98798,-1.09735 6.72656,-2.83594 L 247.63476,31.10547 263.24414,14.0586 c -1.73858,-1.73859 -4.11869,-2.79688 -6.72656,-2.79688 -2.79685,0 -5.25361,1.17274 -6.99219,3.0625 l -8.61719,9.44727 -8.69336,-9.44727 c -1.81417,-1.92756 -4.12043,-3.0625 -6.95508,-3.0625 z m 151.56055,0 c -2.68346,0 -5.06552,1.05829 -6.72851,2.79688 l 15.53515,17.04687 -15.53515,17.19531 c 1.66299,1.73859 4.04505,2.83594 6.72851,2.83594 2.72126,0 5.17743,-1.17205 6.91602,-3.09961 l 8.61718,-9.52539 8.6543,9.52539 c 1.66299,1.92756 4.12112,3.09961 6.91797,3.09961 2.60787,0 5.06415,-1.09735 6.80273,-2.83594 L 399.08203,31.10547 414.72851,14.0586 c -1.73858,-1.73859 -4.19486,-2.79688 -6.80273,-2.79688 -2.79685,0 -5.25498,1.17274 -6.91797,3.0625 l -8.6543,9.44727 -8.69336,-9.44727 c -1.70078,-1.92756 -4.04299,-3.0625 -6.83984,-3.0625 z"/>' +
            '<path class="cv-px-blanc" d="m 85.49414,11.1875 c -2.00314,0 -3.74218,1.6615 -3.74218,3.74024 v 36.20898 c 5.44252,0 9.93946,-4.45972 9.93946,-10.01562 h 20.03319 c 5.51811,0 9.97656,-4.45972 9.97656,-10.01563 v -9.90234 c 0,-5.55591 -4.45845,-10.01563 -9.97656,-10.01563 z m 45.58008,0 c -2.00315,0 -3.66602,1.6615 -3.66602,3.74024 v 36.20898 c 5.48032,0 10.01563,-4.45972 10.01563,-10.01562 v -2.53321 h 11.30078 l 5.7832,8.24024 c 1.88977,2.64567 4.72401,4.30859 8.20117,4.30859 1.663,0 3.2885,-0.37817 4.61133,-1.17187 l -8.08789,-11.45313 c 4.61102,-0.94488 8.08789,-4.98769 8.08789,-9.86328 v -7.44531 c 0,-5.55591 -4.45972,-10.01563 -10.01562,-10.01563 z m 51.85547,0 c -5.51811,0 -9.90235,4.45972 -9.90235,10.01563 V 41.1211 c 0,5.5559 4.38424,10.01562 9.90235,10.01562 h 19.99414 c 5.51811,0 9.97851,-4.45972 9.97851,-10.01562 V 21.20313 c 0,-5.55591 -4.4604,-10.01563 -9.97851,-10.01563 z m 89.76367,0 c -2.15433,0 -3.81641,1.6615 -3.81641,3.74024 v 36.20898 c 5.48032,0 10.01563,-4.45972 10.01563,-10.01562 v -19.125 c 0,-0.49134 0.30221,-0.86914 0.86914,-0.86914 0.26456,0 0.56757,0.26414 0.71875,0.45312 l 11.11133,24.45313 c 0.37795,0.86929 1.32269,1.51171 2.26757,1.51171 0.98268,0 1.85115,-0.60336 2.30469,-1.47265 l 11.07422,-24.49219 c 0.15118,-0.18898 0.41697,-0.45312 0.79492,-0.45312 0.41575,0 0.83008,0.3778 0.83008,0.86914 v 19.125 c 0,5.5559 4.45982,10.01562 9.90234,10.01562 V 14.92774 c 0,-2.07874 -1.66286,-3.74024 -3.66601,-3.74024 h -6.23633 c -4.08189,0 -7.55908,2.45506 -9.14648,6.00781 v -0.15039 l -5.85743,12.88868 -5.82031,-12.88868 v 0.15039 c -1.51181,-3.55275 -5.10239,-6.00781 -9.14648,-6.00781 z m 61.79492,0 c -5.55591,0 -10.01563,4.45972 -10.01563,10.01563 V 41.1211 c 0,5.5559 4.45972,10.01562 10.01563,10.01562 h 19.88086 c 5.5559,0 10.01562,-4.45972 10.01562,-10.01562 V 21.20313 c 0,-5.55591 -4.45972,-10.01563 -10.01562,-10.01563 z M 91.69142,21.20313 h 17.49999 c -1e-5,0 2.5332,-0.002 2.5332,2.45508 v 6.19921 c 0,0 -9.2e-4,2.53321 -2.5332,2.53321 H 91.69142 Z m 45.73241,0 h 17.42382 c 0,0 2.45704,-0.002 2.45704,2.45508 v 3.78125 c 0,0 -3.4e-4,2.41796 -2.45704,2.41796 h -17.42382 z m 48.03906,0 h 14.92773 c 0,0 2.53321,-0.002 2.53321,2.45508 v 14.92968 c 0,0 -9.2e-4,2.53321 -2.53321,2.53321 h -14.92773 c 0,0 -2.5332,-9.2e-4 -2.5332,-2.53321 V 23.65821 c 0,0 9.2e-4,-2.45508 2.5332,-2.45508 z m 151.48242,0 h 14.9668 c 0,0 2.45703,-0.002 2.45703,2.45508 v 14.92968 c 0,0 -3.4e-4,2.53321 -2.45703,2.53321 h -14.9668 c 0,0 -2.45703,-9.2e-4 -2.45703,-2.53321 V 23.65821 c 0,0 3.4e-4,-2.45508 2.45703,-2.45508 z"/>' +
            '</g>' +
        "</svg>";
    },

    /* ---------- SmartHouse : la maison, le broker MQTT et le site ---------- */

    maison: function () {
        return '<svg class="cv cv-maison" viewBox="0 0 640 400" role="img" aria-label="Le boîtier VerySecure envoie ses mesures en MQTT vers un site de suivi sur téléphone">' +
            '<ellipse class="cv-ombre" cx="235" cy="364" rx="90" ry="9"/>' +

            // le boîtier VerySecure, vu de face
            '<rect class="cv-boitier" x="170" y="56" width="130" height="296" rx="65"/>' +
            '<rect class="cv-facade" x="182" y="68" width="106" height="272" rx="53"/>' +
            '<circle class="cv-boite" cx="235" cy="114" r="17"/>' +
            '<circle class="cv-vitre" cx="235" cy="114" r="10"/>' +
            '<circle class="cv-paquet" cx="235" cy="114" r="3.5"/>' +
            '<circle class="cv-oeil" cx="209" cy="192" r="16"/>' +
            '<circle class="cv-oeil-grille" cx="209" cy="192" r="10"/>' +
            '<circle class="cv-oeil" cx="261" cy="192" r="16"/>' +
            '<circle class="cv-oeil-grille" cx="261" cy="192" r="10"/>' +
            '<text class="cv-marque" x="235" y="256" text-anchor="middle">VERY SECURE</text>' +
            '<rect class="cv-bme-grille" x="217" y="292" width="4" height="26" rx="2"/><rect class="cv-bme-grille" x="225" y="292" width="4" height="26" rx="2"/><rect class="cv-bme-grille" x="233" y="292" width="4" height="26" rx="2"/><rect class="cv-bme-grille" x="241" y="292" width="4" height="26" rx="2"/><rect class="cv-bme-grille" x="249" y="292" width="4" height="26" rx="2"/>' +
            '<circle class="cv-led-alim" cx="235" cy="80" r="2.5"/>' +

            // ce qu'il y a sur le boîtier
            '<path class="cv-repere" d="M146 110 H216"/>' +
            '<text class="cv-annot" x="140" y="114" text-anchor="end">caméra</text>' +
            '<path class="cv-repere" d="M146 188 H191"/>' +
            '<text class="cv-annot" x="140" y="192" text-anchor="end">ultrasons</text>' +
            '<path class="cv-repere" d="M146 302 H215"/>' +
            '<text class="cv-annot" x="140" y="306" text-anchor="end">bme680</text>' +

            // boîtier -> broker -> site
            '<path class="cv-cable" d="M300 250 H382"/>' +
            '<circle class="cv-paquet cv-va" cx="330" cy="250" r="4"/>' +
            '<rect class="cv-boite" x="382" y="222" width="84" height="56" rx="12"/>' +
            '<text class="cv-txt-petit" x="424" y="255" text-anchor="middle">mqtt</text>' +
            '<path class="cv-cable" d="M466 250 H496"/>' +
            '<circle class="cv-paquet cv-va" cx="466" cy="250" r="4" style="animation-delay:1.2s"/>' +

            // le site de suivi, sur un téléphone : une vraie capture du tableau de bord
            '<defs><clipPath id="cv-ecran-maison"><rect x="504" y="96" width="116" height="206" rx="10"/></clipPath></defs>' +
            '<rect class="cv-boitier" x="496" y="88" width="132" height="232" rx="20"/>' +
            '<rect class="cv-facade" x="504" y="96" width="116" height="206" rx="10"/>' +
            '<image href="assets/img/projets/smarthouse-mobile.jpg" x="504" y="96" width="116" height="206" preserveAspectRatio="xMidYMid slice" clip-path="url(#cv-ecran-maison)"/>' +

            // annotations
            '<text class="cv-annot" x="368" y="208">wi-fi · tls</text>' +
            '<text class="cv-annot" x="562" y="350" text-anchor="middle">site flask</text>' +
            '<text class="cv-annot cv-annot-petit" x="235" y="388" text-anchor="middle">à l\'intérieur : arduino uno r4 wifi · buzzer · led rgb · breadboard</text>' +
        "</svg>";
    },

    /* ---------- Robot autonome : l'organigramme du programme ---------- */

    organigramme: function () {
        // une flèche : un trait qui se termine par une pointe
        function fleche(d) {
            return '<path class="cv-orga-ligne" d="' + d + '" marker-end="url(#cv-orga-pointe)"/>';
        }
        function texte(x, y, t, classe) {
            return '<text class="' + (classe || "cv-txt-petit") + '" x="' + x + '" y="' + y + '" text-anchor="middle">' + t + "</text>";
        }

        return '<svg class="cv cv-orga" viewBox="0 0 640 400" role="img" aria-label="Organigramme du programme du robot : avancer, détecter un obstacle, puis le contourner ou changer de direction devant un mur">' +
            '<defs><marker id="cv-orga-pointe" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">' +
                '<path class="cv-orga-pointe" d="M0 0 L8 4 L0 8 Z"/></marker></defs>' +

            // la boucle principale, toutes les 50 ms
            '<rect class="cv-boite" x="45" y="18" width="110" height="28" rx="14"/>' + texte(100, 37, "démarrage") +
            fleche("M100 46 V70") +
            '<rect class="cv-boite" x="25" y="72" width="150" height="32" rx="8"/>' + texte(100, 93, "lire un capteur") +
            fleche("M100 104 V124") +
            '<path class="cv-boite cv-orga-choix" d="M100 126 L175 170 L100 214 L25 170 Z"/>' +
            texte(100, 166, "obstacle") + texte(100, 184, "&lt; 25 cm ?") +
            '<text class="cv-annot" x="108" y="232">non</text>' +
            fleche("M100 214 V242") +
            '<rect class="cv-boite" x="25" y="244" width="150" height="48" rx="8"/>' +
            texte(100, 265, "avancer droit") + texte(100, 283, "200 mm/s", "cv-annot") +
            fleche("M25 268 H16 V88 H23") +
            '<text class="cv-annot" transform="translate(10 178) rotate(-90)" text-anchor="middle">toutes les 50 ms</text>' +

            // obstacle vu : s'arrêter, tourner, regarder
            '<text class="cv-annot" x="181" y="162">oui</text>' +
            fleche("M175 170 H213") +
            '<rect class="cv-boite" x="215" y="154" width="170" height="32" rx="8"/>' + texte(300, 175, "s'arrêter") +
            fleche("M300 186 V206") +
            '<rect class="cv-boite" x="215" y="208" width="170" height="32" rx="8"/>' + texte(300, 229, "tourner de 45°") +
            fleche("M300 240 V260") +
            '<path class="cv-boite cv-orga-choix" d="M300 262 L385 306 L300 350 L215 306 Z"/>' +
            texte(300, 302, "encore vu") + texte(300, 320, "en tournant ?") +

            // les deux issues : obstacle ou mur
            fleche("M385 306 H408 V229 H428") +
            fleche("M408 306 V329 H428") +
            '<text class="cv-annot" x="432" y="190">vu &lt; 4 fois</text>' +
            '<rect class="cv-boite" x="430" y="196" width="190" height="66" rx="8"/>' +
            texte(525, 220, "obstacle") + texte(525, 238, "−45° · longer · +45°", "cv-annot") + texte(525, 254, "retour sur sa ligne", "cv-annot") +
            '<text class="cv-annot" x="432" y="289">vu 4 fois ou plus</text>' +
            '<rect class="cv-boite" x="430" y="296" width="190" height="66" rx="8"/>' +
            texte(525, 320, "mur") + texte(525, 338, "pivot · longer 20 cm", "cv-annot") + texte(525, 354, "nouvelle direction", "cv-annot") +

            // retour à la boucle principale
            '<path class="cv-orga-ligne" d="M620 229 H632 M620 329 H632 V88 H188"/>' +
            fleche("M190 88 H177") +

            // la sécurité, active à tout moment
            '<rect class="cv-orga-arret" x="430" y="14" width="190" height="30" rx="6"/>' +
            '<text class="cv-orga-arret-txt" x="525" y="34" text-anchor="middle">arrêt total</text>' +
            '<text class="cv-annot" x="620" y="62" text-anchor="end">obstacle &lt; 10 cm · roue bloquée 3 s</text>' +

            // le programme en marche : un seul point suit un scénario.
            // il avance, voit un obstacle et le contourne ; il avance encore, voit un mur et change de direction.
            // la case "obstacle" puis la case "mur" s'allument quand le point les traverse.
            '<rect class="cv-orga-actif" x="430" y="196" width="190" height="66" rx="8" opacity="0">' +
                '<animate attributeName="opacity" dur="16s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;0.281;0.327"/></rect>' +
            '<rect class="cv-orga-actif" x="430" y="296" width="190" height="66" rx="8" opacity="0">' +
                '<animate attributeName="opacity" dur="16s" repeatCount="indefinite" calcMode="discrete" values="0;1;0" keyTimes="0;0.762;0.809"/></rect>' +
            '<circle class="cv-paquet" r="5"><animateMotion dur="16s" repeatCount="indefinite" path="' +
                "M100 88 V268 H16 V88 H100" +                                   // avancer droit
                " V170 H300 V306 H408 V229 H632 V88 H100" +                     // obstacle : le contourner
                " V268 H16 V88 H100" +                                          // avancer droit
                " V170 H300 V306 H408 V329 H632 V88 H100" +                     // mur : changer de direction
            '"/></circle>' +
        "</svg>";
    }
};

/* Renvoie le HTML de la couverture d'un projet (dessin ou image). */
function carrosserie(p) {
    var c = p.couverture;

    if (c && c.image) {
        return '<img src="' + c.image + '" alt="' + (c.alt || p.titre) + '" loading="lazy">';
    }
    if (typeof c === "string" && COUVERTURES[c]) {
        return COUVERTURES[c]();
    }
    return '<div class="cv-vide">' + p.titre + "</div>";
}

/* Couverture complète d'un projet : le cadre + le dessin ou l'image. */
function couverture(p) {
    return '<div class="couverture">' +
        '<div class="carrosserie">' + carrosserie(p) + "</div>" +
    "</div>";
}
