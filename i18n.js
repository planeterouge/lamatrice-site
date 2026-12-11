/* LA MATRICE — traduction FR / EN
   Le site est écrit en français ; ce script affiche la version anglaise
   (bouton FR / EN dans la navigation, ou automatiquement si le navigateur n’est pas en français).
   Pour ajouter ou corriger une traduction : ajouter une ligne "texte français": "English text" dans DICT. */
(function(){
  var DICT = {
"LA MATRICE Festival Genève 2027 · by Planète Rouge": "LA MATRICE Festival Geneva 2027 · by Planète Rouge",
"LA MATRICE, le festival né à Lausanne, arrive à Genève en 2027 : du 27 au 29 août 2027, trois jours de fête populaire au bord du Rhône, portés par Planète Rouge.": "LA MATRICE, the festival born in Lausanne, comes to Geneva in 2027: from 27 to 29 August 2027, three days of popular celebration along the Rhône, brought to you by Planète Rouge.",
"[ 5e édition ]": "[ 5th edition ]",
"Édition 2027": "2027 edition",
"Planète Rouge présente": "Planète Rouge presents",
"Festival · Genève": "Festival · Geneva",
"[ Trois jours au bord du Rhône ]": "[ Three days by the Rhône ]",
"Deux scènes gratuites en plein air, des salles jusqu’à 6h.": "Two free open-air stages, venues until 6 am.",
"[ Porté par Planète Rouge ]": "[ Presented by Planète Rouge ]",
"Association culturelle genevoise des musiques populaires.": "A Geneva cultural association for popular music.",
"[ Avec le soutien de ]": "[ With the support of ]",
"et bien d’autres": "and many more",
"Foule dense devant une scène en plein air": "Dense crowd in front of an open-air stage",
"Terrasse de nuit sous des voiles, guirlandes lumineuses et palmiers": "Night terrace under sails, string lights and palm trees",
"Public souriant entre les rangées de fauteuils rouges d’une salle": "Smiling audience between rows of red seats in a venue",
"[ concerts / genève / été ]": "[ concerts / geneva / summer ]",
"Clubbing jusqu’à 6h": "Clubbing until 6 am",
"Navigation principale": "Main navigation",
"Retour en haut": "Back to top",
"Le festival": "The festival",
"Héritage": "Heritage",
"Public": "Audience",
"Engagements": "Commitments",
"Jeunesse": "Youth",
"Devenir partenaire": "Become a partner",
"[ Genève · 27–29 août 2027 · 5e édition ]": "[ Geneva · 27–29 August 2027 · 5th edition ]",
"Genève": "Geneva",
"le festival au bord du Rhône": "the festival on the Rhône",
"3 jours": "3 days",
"2 scènes gratuites": "2 free stages",
"De Lausanne à Genève": "From Lausanne to Geneva",
"Avec le soutien de": "With the support of",
"la Ville de Genève": "the City of Geneva",
"Logo Ville de Genève": "City of Geneva logo",
"la Ville de Genève et de la Fondation SUISA": "the City of Geneva and the SUISA Foundation",
"Logo Fondation SUISA": "SUISA Foundation logo",
"Entrée principale": "Main entrance",
"Écoquartier de la Jonction": "Jonction eco-district",
"Tournoi de foot · à 5 min à pied": "Football tournament · 5 min walk",
"Scène plein air": "Open-air stage",
"Concerts et clubbing en salle payant · à 5 min à pied": "Indoor concerts and clubbing · paid · 5 min walk",
"Zone jeunes, activités variées": "Youth zone, various activities",
"Volontaires · gratuit": "Volontaires · free",
"Concerts et clubbing en salle payant": "Indoor concerts and clubbing · paid",
"Ville de Genève · Fondation SUISA": "City of Geneva · SUISA Foundation",
"LA MATRICE Genève 2027 · porté par Planète Rouge · avec le soutien de la Ville de Genève et de la Fondation SUISA": "LA MATRICE Geneva 2027 · brought to you by Planète Rouge · with the support of the City of Geneva and the SUISA Foundation",
"Découvrir le festival": "Discover the festival",
"Foule dense sous une tente de concert en plein air": "Dense crowd under an open-air concert tent",
"Marché des créateurs": "Makers’ market",
"Zone jeunes": "Youth zone",
"Food trucks au bord de l’eau": "Food trucks by the water",
"[ Le festival ]": "[ The festival ]",
"Dix zones, un seul fil": "Ten zones, one thread",
"Du 27 au 29 août 2027, LA MATRICE transforme les berges du Rhône en un parcours festif : une boucle piétonne d’environ 1.7 km sur les deux rives, du pont de Sous-Terre au pont de la Coulouvrenière. Sa voie principale : le": "From 27 to 29 August 2027, LA MATRICE turns the banks of the Rhône into a festive trail: a pedestrian loop of about 1.7 km on both banks, from the Pont de Sous-Terre to the Pont de la Coulouvrenière. Its main artery: the",
"quai du Seujet": "Quai du Seujet",
", fermé à la circulation et rendu aux piétons le temps du festival, qui relie deux scènes gratuites en plein air et trois salles emblématiques de Genève.": ", closed to traffic and handed back to pedestrians for the festival, linking two free open-air stages and three of Geneva’s iconic venues.",
"Schéma du parcours le long du Rhône, avec le quai du Seujet comme voie principale : Scène de l’Esplanade, Barrage du Seujet, Place des Volontaires, L’Usine, Palladium et Buvette Urban, Le Groove": "Map of the route along the Rhône, with the Quai du Seujet as the main artery: Esplanade stage, Seujet Dam, Place des Volontaires, L’Usine, Palladium and Buvette Urban, Le Groove",
"Plein air · scène · gratuit": "Open air · stage · free",
"Barrage du Seujet": "Seujet Dam",
"Plein air · hip-hop · gratuit": "Open air · hip-hop · free",
"Marché des créateurs · DJ · gratuit": "Makers’ market · DJ · free",
"Le Rez · jusqu’à 6h": "Le Rez · until 6 am",
"Salle · jusqu’à 6h · zone jeunes": "Venue · until 6 am · youth zone",
"Salle · jam session": "Venue · jam session",
"Schéma non à l’échelle ·": "Not to scale ·",
": plein air gratuit ·": ": free open air ·",
"noir": "black",
": salles payantes.": ": paid venues.",
"Fond de plan SITG ·": "Base map SITG ·",
": salles payantes": ": paid venues",
"[ La voie principale · quai du Seujet ]": "[ The main artery · Quai du Seujet ]",
"Le cœur du festival : le quai du Seujet, fermé aux voitures et rendu aux piétons, avec food trucks et bars tout du long, du pont de Sous-Terre au barrage. C’est par là qu’on arrive, qu’on se retrouve et qu’on passe d’une scène à l’autre.": "The heart of the festival: the Quai du Seujet, closed to cars and handed back to pedestrians, lined with food trucks and bars from the Pont de Sous-Terre to the dam. It’s where you arrive, where you meet up, and how you get from one stage to the next.",
"[ La boucle ]": "[ The loop ]",
"Depuis le quai du Seujet, la boucle d’environ 1.7 km traverse le Rhône par la passerelle du barrage et les ponts de Sous-Terre et de la Coulouvrenière : terrasse de L’Usine face à l’eau, marché des créateurs et DJ place des Volontaires, en accès libre.": "From the Quai du Seujet, the loop of about 1.7 km crosses the Rhône via the dam footbridge and the Sous-Terre and Coulouvrenière bridges: L’Usine’s terrace facing the water, makers’ market and DJs on Place des Volontaires, all free to enter.",
"[ En plein air · gratuit ]": "[ Open air · free ]",
"Deux scènes, du vendredi au dimanche de 16h à 20h30 : l’Esplanade, au pied du pont de Sous-Terre, et la scène hip-hop au barrage du Seujet. Et une zone jeunes à la Buvette Urban : jeux, ateliers, DJ et transats.": "Two stages, Friday to Sunday from 4 pm to 8:30 pm: the Esplanade, at the foot of the Pont de Sous-Terre, and the hip-hop stage at the Seujet Dam. Plus a youth zone at Buvette Urban: games, workshops, DJs and deckchairs.",
"[ En salle ]": "[ Indoors ]",
"Le Rez à L’Usine le vendredi et le Palladium le samedi, jusqu’à 6h : têtes d’affiche, DJ et showcases. Le dimanche, jam session au Groove. À prix accessibles.": "Le Rez at L’Usine on Friday and the Palladium on Saturday, until 6 am: headliners, DJs and showcases. On Sunday, jam session at Le Groove. At affordable prices.",
"Plan simplifié du festival : boucle piétonne d’environ 1.7 km sur les deux rives du Rhône, du pont de Sous-Terre au pont de la Coulouvrenière, avec les zones numérotées": "Simplified festival map: a pedestrian loop of about 1.7 km on both banks of the Rhône, from the Pont de Sous-Terre to the Pont de la Coulouvrenière, with numbered zones",
"le Rhône": "the Rhône",
"Parcours": "Route",
"· 1.7 km en boucle": "· 1.7 km loop",
"scène plein air": "open-air stage",
"voie principale": "main artery",
"Scène hip-hop": "Hip-hop stage",
"barrage du Seujet": "Seujet Dam",
"marché, DJ · Le Rez / Le Zoo": "market, DJs · Le Rez / Le Zoo",
"salle · zone jeunes": "venue · youth zone",
"· à quelques minutes à pied, vers la Jonction": "· a few minutes’ walk, towards the Jonction",
"une fête populaire au bord de l’eau": "a popular party by the water",
"Tout part du quai du Seujet, voie principale du festival, fermée à la circulation. De là, du pont de Sous-Terre au pont de la Coulouvrenière et sur les deux rives, le festival se vit à pied, d’une scène à l’autre, en longeant l’eau. Le Groove, à quelques minutes à pied, accueille la jam session du dimanche.": "It all starts from the Quai du Seujet, the festival’s main artery, closed to traffic. From there, between the Pont de Sous-Terre and the Pont de la Coulouvrenière and on both banks, you experience the festival on foot, from one stage to the next, along the water. Le Groove, a few minutes’ walk away, hosts the Sunday jam session.",
"L’esprit du festival": "The spirit of the festival",
"Une fête populaire ✶ au bord de l’eau ✶ Une fête populaire ✶ au bord de l’eau ✶": "A popular party ✶ by the water ✶ A popular party ✶ by the water ✶",
"l’esprit": "the spirit",
"Le nouveau rendez-vous culturel de la jeunesse romande": "The new cultural meeting point for young people in French-speaking Switzerland",
"Une ville entière qui se retrouve le long du Rhône : on vient pour un concert gratuit en fin d’après-midi, on flâne au marché des créateurs, on mange au bord de l’eau et on finit la nuit en salle.": "A whole city coming together along the Rhône: you come for a free concert in the late afternoon, wander through the makers’ market, eat by the water and end the night in a club.",
"Concerts ✶ Clubbing ✶ Marché ✶ DJ sets ✶ Jam session ✶ Concerts ✶ Clubbing ✶ Marché ✶": "Concerts ✶ Clubbing ✶ Market ✶ DJ sets ✶ Jam session ✶ Concerts ✶ Clubbing ✶ Market ✶",
"de Lausanne à Genève": "from Lausanne to Geneva",
"On reprend le flambeau": "Carrying the torch",
"De Lausanne en 2019 à Genève en 2027": "From Lausanne in 2019 to Geneva in 2027",
"LA MATRICE est née à Lausanne en 2019. En quatre éditions, le festival s’est imposé comme un grand rendez-vous des musiques populaires, en grande partie gratuit et ouvert à toutes et tous.": "LA MATRICE was born in Lausanne in 2019. In four editions, the festival became a major event for popular music, largely free and open to everyone.",
"En 2027, Planète Rouge reprend le festival et l’installe à Genève pour sa 5e édition. Le même esprit, un format qui a déjà fait ses preuves, une nouvelle ville et un nouveau terrain de jeu : les rives du Rhône.": "In 2027, Planète Rouge takes over the festival and brings it to Geneva for its 5th edition. The same spirit, a proven format, a new city and a new playground: the banks of the Rhône.",
"[ LA MATRICE Lausanne en 2023 ]": "[ LA MATRICE Lausanne in 2023 ]",
"visiteurs": "visitors",
"places sur site": "on-site capacity",
"sponsors et partenaires": "sponsors and partners",
"bénévoles": "volunteers",
"artistes et DJs": "artists and DJs",
"20 h": "20 hrs",
"de live": "of live music",
"Ce qui reste": "What stays",
"L’esprit de fête populaire, les musiques actuelles, la place donnée aux talents émergents, une grande partie gratuite.": "The spirit of a popular celebration, today’s music, a stage for emerging talent, a large free programme.",
"Ce qui change": "What changes",
"La ville, un parcours le long du Rhône qui relie plein air et salles genevoises, une équipe genevoise.": "The city, a route along the Rhône linking open-air spaces and Geneva venues, a Geneva team.",
"Les moments marquants": "Highlights",
"Battle Fusion, Symphon’hip-hop avec l’Orchestre de Chambre de Genève, showcases Get Out : de bons emblèmes de l’énergie que Planète Rouge apporte à Genève.": "Battle Fusion, Symphon’hip-hop with the Orchestre de Chambre de Genève, Get Out showcases: great examples of the energy Planète Rouge brings to Geneva.",
"Deux artistes au micro et aux platines devant le néon Planète Rouge": "Two artists on the mic and the decks in front of the Planète Rouge neon sign",
"Artiste devant les platines et le néon Planète Rouge": "Artist at the decks in front of the Planète Rouge neon sign",
"L’Orchestre de Chambre de Genève en concert": "The Orchestre de Chambre de Genève in concert",
"DJ sous le kiosque éclairé de néons verts, public qui danse": "DJ under the kiosk lit with green neon, crowd dancing",
"Foule qui danse au bord du lac la nuit": "Crowd dancing by the lake at night",
"DJ et MC sur scène sous le néon Planète Rouge": "DJ and MC on stage under the Planète Rouge neon sign",
"Public mains levées sous une tente": "Crowd with hands in the air under a tent",
"Terrasse en plein air sous des voiles et guirlandes lumineuses": "Open-air terrace under sails and string lights",
"le porteur du projet": "the organiser",
"Association culturelle genevoise fondée en 2022, active dans les musiques actuelles. Son ambition : que les musiques populaires soient mieux mises en avant, plus accessibles et plus légitimes.": "A Geneva cultural association founded in 2022, active in contemporary music. Its ambition: to give popular music more visibility, more accessibility and more legitimacy.",
"événements": "events",
"personnes": "people",
"artistes": "artists",
"partenaires": "partners",
"[ Deux ans de salles pleines · plus de 70 événements depuis 2022 ]": "[ Two years of full venues · more than 70 events since 2022 ]",
"un public fidèle, à chaque rendez-vous": "a loyal crowd, every single time",
"Fréquentation des événements Planète Rouge de décembre 2024 à octobre 2026, de 600 à 3’500 personnes, avec deux pics à la Fête de la Musique": "Attendance at Planète Rouge events from December 2024 to October 2026, from 600 to 3,500 people, with two peaks at the Fête de la Musique",
"Nouvel An": "New Year",
"Personnes par événement · en orange : la Fête de la Musique au Parc des Bastions.": "People per event · in orange: the Fête de la Musique at the Parc des Bastions.",
"[ Le public ]": "[ The audience ]",
"La génération qu’on touche": "The generation we reach",
"ont entre 18 et 34 ans · 51 % de femmes, 49 % d’hommes": "are aged 18 to 34 · 51% women, 49% men",
"Répartition par âge : 18–24 ans 32 %, 25–34 ans 46,5 %, 35–44 ans 14 %, 45 ans et plus 7 %": "Age breakdown: 18–24 years 32%, 25–34 years 46.5%, 35–44 years 14%, 45 and over 7%",
"Source : moyenne des audiences Instagram LA MATRICE et Planète Rouge (Meta)": "Source: average of LA MATRICE and Planète Rouge Instagram audiences (Meta)",
"Nos engagements": "Our commitments",
"pour une fête juste": "for a fair celebration",
"[ Jeunesse et transmission ]": "[ Youth and transmission ]",
"Co-construit avec des jeunes de la région, accompagnés par une coordination sociale.": "Co-created with young people from the region, supported by a social coordinator.",
"Plein air gratuit, salles à prix accessibles et sans aucune discrimination : on lève les barrières de la vie nocturne.": "Free open-air events, affordable venues and zero discrimination: we’re removing the barriers to nightlife.",
"[ Parité ]": "[ Gender balance ]",
"Une programmation équilibrée qui donne aux artistes femmes la place qu’elles méritent.": "A balanced line-up that gives women artists the place they deserve.",
"[ Scènes émergentes ]": "[ Emerging scenes ]",
"Des talents émergents suisses et internationaux, une vraie scène et une rémunération équitable.": "Emerging Swiss and international talent, a real stage and fair pay.",
"Réutiliser plutôt que construire": "Reuse rather than build",
"sobriété": "sobriety",
"Peu de sites éphémères": "Few temporary sites",
"Le festival active surtout les salles, espaces publics et équipements déjà présents le long du Rhône.": "The festival mainly uses venues, public spaces and facilities that already exist along the Rhône.",
"Une scène solaire": "A solar stage",
"Une scène itinérante, facile à monter, alimentée par panneaux solaires.": "A mobile stage, easy to set up, powered by solar panels.",
"Économie circulaire": "Circular economy",
"Moins de matériel acheminé, moins de déchets, des coûts maîtrisés pour chaque franc investi.": "Less equipment shipped in, less waste, costs kept in check for every franc invested.",
"ensemble": "together",
"Gagner en visibilité auprès d’un large public de 18 à 35 ans, 78 % de notre audience": "Gain visibility with a broad audience aged 18 to 35, 78% of our followers",
"Encourager un projet fait par des jeunes, pour les jeunes": "Support a project made by young people, for young people",
"Rendre la fête et la culture accessibles à toutes et tous": "Make celebration and culture accessible to everyone",
"Révéler les talents émergents d’ici et d’ailleurs": "Showcase emerging talent from here and elsewhere",
"Soutenir un festival qui réutilise plutôt qu’il ne construit": "Back a festival that reuses rather than builds",
"Soutien": "Supporter",
"Votre logo sur notre site et une mention sur Instagram.": "Your logo on our website and a mention on Instagram.",
"Partenaire": "Partner",
"Visibilité sur nos réseaux et pendant le festival, entrées offertes.": "Visibility on our social media and during the festival, free tickets.",
"Partenaire majeur": "Major partner",
"Mise en avant complète sur nos supports et sur scène, entrées VIP, présence sur site.": "Full exposure across our materials and on stage, VIP tickets, on-site presence.",
"Partenaire principal": "Main partner",
"Sur mesure : une scène, une activité ou une expérience à votre nom, construite ensemble.": "Tailor-made: a stage, an activity or an experience in your name, built together.",
"Chaque offre est détaillée sur notre page partenaires.": "Each package is detailed on our partners page.",
"Voir les offres en détail": "See packages in detail",
"[ Ils soutiennent LA MATRICE 2027 ]": "[ They support LA MATRICE 2027 ]",
"Ville de Genève – Service culturel (SEC)": "City of Geneva – Cultural Service (SEC)",
"Ville de Genève – Cohésion sociale et solidarité (DCSS)": "City of Geneva – Social Cohesion and Solidarity (DCSS)",
"Fondation SUISA": "SUISA Foundation",
"Stand DJ": "DJ stand",
"plein air · gratuit": "open air · free",
"Salle · samedi jusqu’à 6h": "Venue · Saturday until 6 am",
"Dossier de sponsoring (PDF)": "Sponsorship deck (PDF, FR)",
"Dossier de sponsoring (PDF, FR)": "Sponsorship deck (PDF, FR)",
"Télécharger le dossier (PDF)": "Download the deck (PDF)",
"Ville de Genève": "City of Geneva",
"[ Ont travaillé avec Planète Rouge ]": "[ Have worked with Planète Rouge ]",
"République et Canton de Genève · Loterie Romande · Montreux Jazz Festival · SIG · Red Bull · Heineken · Orchestre de Chambre de Genève · RTS · Léman Bleu · Tribune de Genève · Tataki · MAMCO · Musée du CICR · Fonderie Kugler · L’Usine · Le Groove": "Republic and Canton of Geneva · Loterie Romande · Montreux Jazz Festival · SIG · Red Bull · Heineken · Orchestre de Chambre de Genève · RTS · Léman Bleu · Tribune de Genève · Tataki · MAMCO · ICRC Museum · Fonderie Kugler · L’Usine · Le Groove",
"[ Ont soutenu LA MATRICE 2023 à Lausanne ]": "[ Supported LA MATRICE 2023 in Lausanne ]",
"Ville de Lausanne · Canton de Vaud · Loterie Romande · Pour-cent culturel Migros · FSRC · Fondation SUISA · Créa · Super Bock · Diwisa · White Claw · Fritz-Kola · Arizona · Thomas Henry · Nestlé Waters · Tataki": "City of Lausanne · Canton of Vaud · Loterie Romande · Migros Culture Percentage · FSRC · SUISA Foundation · Créa · Super Bock · Diwisa · White Claw · Fritz-Kola · Arizona · Thomas Henry · Nestlé Waters · Tataki",
"Rejoignez": "Join",
"le mouvement": "the movement",
"Co-directeur": "Co-director",
"Co-directrice": "Co-director",
"Copier l’adresse": "Copy address",
"LA MATRICE Genève 2027 · porté par Planète Rouge · avec le soutien de la Ville de Genève": "LA MATRICE Geneva 2027 · brought to you by Planète Rouge · with the support of the City of Geneva",
"Programme jeunesse · LA MATRICE Genève 2027": "Youth programme · LA MATRICE Geneva 2027",
"Programme jeunesse de LA MATRICE Genève 2027 : une vingtaine de jeunes construisent le festival avec Planète Rouge, de janvier à septembre 2027. Inscriptions jusqu’au 31 décembre.": "LA MATRICE Geneva 2027 youth programme: around twenty young people build the festival with Planète Rouge, from January to September 2027. Sign up by 31 December.",
"Retour à l’accueil": "Back to home",
"S’inscrire": "Sign up",
"[ LA MATRICE Genève · Programme jeunesse · janv. → sept. 2027 ]": "[ LA MATRICE Geneva · Youth programme · Jan. → Sept. 2027 ]",
"Fais le festival": "Make the festival",
"avec nous": "with us",
"sans expérience": "no experience needed",
"On cherche une vingtaine de jeunes motivé·e·s pour construire LA MATRICE avec nous : de la découverte des métiers en janvier jusqu’au festival, du 27 au 29 août 2027 au bord du Rhône.": "We’re looking for around twenty motivated young people to build LA MATRICE with us: from discovering the jobs in January all the way to the festival, 27 to 29 August 2027 on the Rhône.",
"Remplir la fiche d’inscription": "Fill in the sign-up form",
"Voir le parcours": "See the programme",
"Ton parcours": "Your journey",
"Découvre": "Discover",
"janvier → février 2027": "January → February 2027",
"Ateliers pour découvrir tous les métiers d’un festival.": "Workshops to discover all the jobs behind a festival.",
"Pratique": "Practise",
"mars → août 2027": "March → August 2027",
"Tu prends ton rôle dans un pôle, encadré·e par des pros, jusqu’au festival.": "You take on a role in a team, mentored by pros, all the way to the festival.",
"27 — 29 août 2027": "27 — 29 August 2027",
"En conditions réelles, avec ton équipe, et une zone jeunes que vous programmez vous-mêmes.": "For real, with your team, plus a youth zone that you programme yourselves.",
"Fais le bilan": "Look back",
"septembre 2027": "September 2027",
"Bilan individuel et collectif, attestation de participation.": "Individual and group debrief, certificate of participation.",
"[ Choisis ton pôle ]": "[ Pick your team ]",
"Dix pôles au choix": "Ten teams to choose from",
"Programmation artistique": "Artistic programming",
"Production & technique": "Production & tech",
"Logistique & sites": "Logistics & sites",
"Sécurité & prévention": "Safety & prevention",
"Billetterie & accueil": "Ticketing & welcome",
"Bénévoles & RH": "Volunteers & HR",
"Bar & nourriture": "Bar & food",
"Sponsoring & partenariats": "Sponsorship & partnerships",
"Administration & finances": "Administration & finance",
"Ce que tu y gagnes": "What you get out of it",
"Une vraie expérience": "Real experience",
"à mettre sur ton CV": "to put on your CV",
"Une formation": "Training",
"aux métiers de la culture": "in cultural careers",
"Un réseau pro": "A professional network",
"dans la culture": "in the culture sector",
"Un défraiement": "An allowance",
"pour ton engagement": "for your commitment",
"Inscris-toi": "Sign up",
"La fiche prend 5 minutes. On te recontacte en janvier.": "The form takes 5 minutes. We’ll get back to you in January.",
"Inscription avant le 31 décembre, 23h59": "Sign up before 31 December, 11:59 pm",
"En lien avec les Maisons de quartier de la Jonction, de Plainpalais, de Saint-Jean et de Chausse-Coq, et les TSHM de la Ville de Genève.": "In partnership with the community centres (Maisons de quartier) of Jonction, Plainpalais, Saint-Jean and Chausse-Coq, and the City of Geneva’s outreach youth workers (TSHM).",
"Une question ?": "Any questions?",
"Amaniel Tesfamariam, co-directeur de Planète Rouge": "Amaniel Tesfamariam, co-director of Planète Rouge",
"Devenir partenaire · LA MATRICE Genève 2027": "Become a partner · LA MATRICE Geneva 2027",
"Nos offres": "Our packages",
"[ LA MATRICE Genève · 27–29 août 2027 · Sponsoring ]": "[ LA MATRICE Geneva · 27–29 August 2027 · Sponsorship ]",
"Devenir": "Become a",
"partenaire": "partner",
"ensemble, au bord du Rhône": "together, on the Rhône",
"Associez votre nom à la 5e édition de LA MATRICE : trois jours de fête populaire, en grande partie gratuite, portée par Planète Rouge et soutenue par la Ville de Genève et la Fondation SUISA.": "Put your name on the 5th edition of LA MATRICE: three days of popular celebration, largely free, organised by Planète Rouge and supported by the City of Geneva and the SUISA Foundation.",
"Voir les offres": "See the packages",
"Nous écrire": "Write to us",
"Pourquoi nous soutenir": "Why support us",
"[ Sponsoring 2027 ]": "[ Sponsorship 2027 ]",
"Choisissez votre offre": "Choose your package",
"Quatre niveaux de partenariat. Chaque niveau reprend tout ce que contient le précédent, et chaque partenariat peut être ajusté avec vous.": "Four partnership levels. Each level includes everything in the one before it, and every partnership can be adjusted with you.",
"Pour être présent·e": "To be there",
"Dès 1’000.–": "From CHF 1’000",
"Pour être vu·e": "To be seen",
"Dès 2’500.–": "From CHF 2’500",
"Pour marquer le festival": "To make your mark on the festival",
"Dès 6’000.–": "From CHF 6’000",
"Pour signer le festival": "To put your name on the festival",
"Contrepartie": "Benefit",
"Votre logo sur le site du festival": "Your logo on the festival website",
"inclus": "included",
"Remerciement en story Instagram": "Thank-you in an Instagram story",
"Votre logo sur le post partenaires (Instagram et TikTok)": "Your logo on the partners post (Instagram and TikTok)",
"non inclus": "not included",
"Votre logo sur l’écran de scène": "Your logo on the stage screen",
"Un post dédié à votre entreprise": "A post dedicated to your company",
"Remerciement dans l’aftermovie": "Thank-you in the aftermovie",
"Campagne de communication construite ensemble": "Communication campaign built together",
"Sur site": "On site",
"Entrées offertes": "Free tickets",
"Oui": "Yes",
"Votre logo sur la banderole des partenaires": "Your logo on the partners’ banner",
"Distribution de vos goodies": "Distribution of your goodies",
"Présence sur site (stand ou activation)": "On-site presence (stand or activation)",
"Remerciement sur scène": "Thank-you on stage",
"Bannières et banderoles à votre nom uniquement": "Banners exclusively in your name",
"Votre logo sur les billets": "Your logo on the tickets",
"Une scène, une activité ou une expérience à votre nom": "A stage, an activity or an experience in your name",
"Montants en CHF, pour l’édition 2027. Une contrepartie qui n’apparaît pas ici ? Parlons-en.": "Amounts in CHF, for the 2027 edition. A benefit you don’t see here? Let’s talk.",
"Choisir mon offre": "Choose my package",
"Inscription jeunesse · LA MATRICE Genève 2027": "Youth sign-up · LA MATRICE Geneva 2027",
"[ LA MATRICE Genève · Programme jeunesse · Inscription ]": "[ LA MATRICE Geneva · Youth programme · Sign-up ]",
"1. Toi": "1. You",
"2. Ton quartier": "2. Your neighbourhood",
"3. Ce qui te branche": "3. What you’re into",
"4. Tes envies & dispos": "4. Wishes & availability",
"Toi": "You",
"LA MATRICE 2027 · Programme jeunesse": "LA MATRICE 2027 · Youth programme",
"De janvier à septembre 2027 : découvre les métiers d’un festival et organise LA MATRICE avec des pros, jusqu’au festival du 27 au 29 août 2027. Pas besoin d’expérience.": "From January to September 2027: discover the jobs behind a festival and organise LA MATRICE with pros, all the way to the festival from 27 to 29 August 2027. No experience needed.",
"Inscription avant le 31 décembre, 23h59. On te recontacte en janvier.": "Sign up before 31 December, 11:59 pm. We’ll get back to you in January.",
"Prénom": "First name",
"Nom": "Last name",
"Âge": "Age",
"Pronom (facultatif)": "Pronoun (optional)",
"elle, il, iel…": "she, he, they…",
"Téléphone / WhatsApp": "Phone / WhatsApp",
"E-mail": "Email",
"Quartier ou commune où tu habites": "Neighbourhood or town where you live",
"Langues que tu parles": "Languages you speak",
"français, anglais…": "French, English…",
"Tu as moins de 18 ans ? Indique le contact de ton parent ou représentant·e légal·e.": "Under 18? Give the contact details of your parent or legal guardian.",
"Nom du parent / représentant·e": "Parent / guardian’s name",
"Téléphone du parent": "Parent’s phone",
"Suivant": "Next",
"Ton quartier": "Your neighbourhood",
"Tu fréquentes une maison de quartier ?": "Do you go to a community centre (maison de quartier)?",
"Une autre": "Another one",
"Aucune": "None",
"Un·e animateur·rice ou TSHM qui te connaît ? (facultatif)": "A youth worker or TSHM who knows you? (optional)",
"Prénom + lieu": "First name + place",
"Tu fais quoi en ce moment ?": "What are you doing at the moment?",
"École / CO": "School / CO",
"Apprentissage": "Apprenticeship",
"Études": "Studies",
"En recherche": "Looking for something",
"Autre": "Other",
"Retour": "Back",
"Ce qui te branche": "What you’re into",
"Les pôles qui t’intéressent (tu pourras changer après les ateliers)": "The teams you’re interested in (you can change after the workshops)",
"Je ne sais pas encore": "I don’t know yet",
"Tes talents ou trucs que tu fais déjà": "Your talents or things you already do",
"Photo / vidéo": "Photo / video",
"Montage, TikTok, Reels": "Editing, TikTok, Reels",
"Graphisme, dessin": "Graphic design, drawing",
"Musique, DJ, rap, chant": "Music, DJ, rap, singing",
"Danse": "Dance",
"Bricolage, technique": "DIY, tech",
"Organiser des trucs": "Organising stuff",
"Cuisine": "Cooking",
"Animer, parler en public": "Hosting, public speaking",
"Dis-nous en plus sur tes talents (facultatif)": "Tell us more about your talents (optional)",
"Ce que tu sais faire, ce que tu aimes, un lien vers ton travail…": "What you can do, what you love, a link to your work…",
"Tu as déjà fait de l’événementiel, du bénévolat ou un projet ? (facultatif)": "Have you already done events, volunteering or a project? (optional)",
"Même petit : une soirée, un tournoi, un compte Insta…": "Even small: a party, a tournament, an Insta account…",
"Tes envies & dispos": "Wishes & availability",
"Pourquoi ça t’intéresse ? Qu’est-ce que tu aimerais apprendre ?": "Why are you interested? What would you like to learn?",
"Tu écoutes quoi en ce moment ? (facultatif)": "What are you listening to right now? (optional)",
"Une idée pour la zone jeunes du festival ? (facultatif)": "An idea for the festival’s youth zone? (optional)",
"Tournoi de FIFA, battle, foot, atelier…": "FIFA tournament, battle, football, workshop…",
"Plus tard, tu te verrais faire quoi ? (facultatif)": "Later on, what could you see yourself doing? (optional)",
"Tes dispos (découverte janv. → fév., pratique jusqu’au festival)": "Your availability (discovery Jan. → Feb., practice until the festival)",
"Mercredi après-midi": "Wednesday afternoon",
"Soirs de semaine": "Weekday evenings",
"Samedi": "Saturday",
"Dimanche": "Sunday",
"Vacances scolaires": "School holidays",
"Week-end du festival (27–29 août)": "Festival weekend (27–29 August)",
"Comment t’as entendu parler du projet ?": "How did you hear about the project?",
"Affiche": "Poster",
"Dépliant": "Flyer",
"Maison de quartier": "Community centre",
"Un·e pote": "A friend",
"Réseaux sociaux": "Social media",
"Quelque chose qu’on devrait savoir pour bien t’accompagner ? (facultatif)": "Anything we should know to support you well? (optional)",
"J’accepte que Planète Rouge garde ces infos pour me recontacter dans le cadre du programme jeunesse de LA MATRICE. Elles ne sont pas transmises à d’autres.": "I agree that Planète Rouge may keep this information to contact me about the LA MATRICE youth programme. It will not be shared with anyone else.",
"Envoyer mon inscription": "Send my sign-up",
"Merci, c’est envoyé !": "Thanks, it’s sent!",
"On a bien reçu ton inscription. On te recontacte en janvier.": "We’ve received your sign-up. We’ll get back to you in January.",
"Une question d’ici là ? Amaniel ·": "Any questions before then? Amaniel ·",
"Retour au programme": "Back to the programme",
"Adresse copiée": "Address copied",
"Sélectionnée, faites Copier": "Selected, press Copy",
"Envoi…": "Sending…",
"Il manque une réponse obligatoire (*), ou une réponse n’est pas au bon format.": "A required answer (*) is missing, or an answer isn’t in the right format.",
"Le formulaire n’est pas encore activé : un e-mail d’activation a été envoyé à planeterouge.info@gmail.com. Clique sur le lien, puis renvoie.": "The form isn’t activated yet: an activation email has been sent to planeterouge.info@gmail.com. Click the link, then send again."
};
  var PREFIX = [["L’envoi n’a pas marché. Réessaie, ou écris-nous à planeterouge.info@gmail.com.", "Sending didn’t work. Try again, or write to us at planeterouge.info@gmail.com."]];
  var KEY = 'lm-lang', ATTRS = ['placeholder','alt','title','aria-label'];
  var SKIP = {SCRIPT:1, STYLE:1, CODE:1, NOSCRIPT:1, TEXTAREA:1};
  var root = document.documentElement;

  function norm(s){ return s.replace(/\s+/g,' ').trim(); }
  function store(k,v){ try{ v ? localStorage.setItem(k,v) : localStorage.removeItem(k); }catch(e){} }
  function saved(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }

  function detect(){
    var m = /[?&]lang=(fr|en)\b/.exec(location.search);
    if (m) { store(KEY, m[1]); return m[1]; }
    var s = saved(); if (s === 'fr' || s === 'en') return s;
    var l = ((navigator.languages && navigator.languages[0]) || navigator.language || 'fr').toLowerCase();
    return l.indexOf('fr') === 0 ? 'fr' : 'en';
  }
  var lang = detect();

  function tr(fr){
    var k = norm(fr); if (!k) return null;
    if (DICT.hasOwnProperty(k)) return DICT[k];
    for (var i = 0; i < PREFIX.length; i++) if (k.indexOf(PREFIX[i][0]) === 0) return PREFIX[i][1] + k.slice(PREFIX[i][0].length);
    return null;
  }

  var texts = [], els = [], busy = false;
  function skipped(n){
    for (var p = n.parentNode; p && p.nodeType === 1; p = p.parentNode){
      if (SKIP[p.nodeName] || p.getAttribute('translate') === 'no') return true;
    }
    return false;
  }
  function doText(n){
    if (skipped(n)) return;
    var cur = n.nodeValue;
    if (n.__en !== undefined && cur === n.__en) return;           // déjà traduit
    var en = tr(cur); if (en === null) return;
    var m = /^(\s*)[\s\S]*?(\s*)$/.exec(cur);
    if (n.__fr === undefined) texts.push(n);
    n.__fr = cur; n.__en = m[1] + en + m[2]; n.nodeValue = n.__en;
  }
  function doEl(el){
    if (el.nodeType !== 1) return;
    var meta = el.nodeName === 'META' && el.getAttribute('name') === 'description';
    var list = meta ? ['content'] : ATTRS;
    for (var i = 0; i < list.length; i++){
      var a = list[i], v = el.getAttribute(a); if (!v) continue;
      el.__fra = el.__fra || {};
      if (el.__fra[a] !== undefined && el.__ena && el.__ena[a] === v) continue;
      var en = tr(v); if (en === null) continue;
      if (els.indexOf(el) < 0) els.push(el);
      el.__fra[a] = v; el.__ena = el.__ena || {}; el.__ena[a] = en; el.setAttribute(a, en);
    }
  }
  function walk(node){
    if (node.nodeType === 3) return doText(node);
    if (node.nodeType !== 1 || SKIP[node.nodeName]) return;
    doEl(node);
    var all = node.querySelectorAll('*'); for (var i = 0; i < all.length; i++) doEl(all[i]);
    var w = document.createTreeWalker(node, NodeFilter.SHOW_TEXT, null, false), t;
    while ((t = w.nextNode())) doText(t);
  }

  function toEN(){ busy = true; walk(root); busy = false; }
  function toFR(){
    busy = true;
    texts.forEach(function(n){ if (n.__fr !== undefined && n.nodeValue === n.__en) n.nodeValue = n.__fr; n.__fr = n.__en = undefined; });
    els.forEach(function(el){ for (var a in el.__fra) if (el.getAttribute(a) === el.__ena[a]) el.setAttribute(a, el.__fra[a]); el.__fra = el.__ena = undefined; });
    texts = []; els = []; busy = false;
  }

  function paintButton(){
    var b = document.querySelector('.lang-switch'); if (!b) return;
    b.innerHTML = '<span' + (lang === 'fr' ? ' class="on"' : '') + '>FR</span><i>/</i><span' + (lang === 'en' ? ' class="on"' : '') + '>EN</span>';
    b.setAttribute('aria-label', lang === 'fr' ? 'Switch to English' : 'Passer en français');
    b.setAttribute('title', lang === 'fr' ? 'English version' : 'Version française');
  }
  function apply(l){
    lang = l; root.setAttribute('lang', l);
    l === 'en' ? toEN() : toFR();
    paintButton();
  }

  // Bouton FR / EN, ajouté à côté du logo dans la barre de navigation de chaque page
  var css = document.createElement('style');
  css.textContent =
    'html.i18n-wait body{visibility:hidden}' +
    '.lang-switch{margin:0 auto 0 18px;flex:none;display:inline-flex;align-items:center;gap:4px;background:none;border:2px solid currentColor;color:inherit;font:inherit;font-size:13px;font-weight:700;letter-spacing:.06em;padding:5px 9px;cursor:pointer;line-height:1}' +
    '.lang-switch i{font-style:normal;opacity:.45}.lang-switch span{opacity:.55}.lang-switch span.on{opacity:1;color:var(--orange,#ff5a1f)}' +
    '.lang-switch:hover{background:var(--mint,#c9f5d9);color:var(--ink,#111)}.lang-switch:hover span.on{color:inherit}' +
    '.lang-switch:focus-visible{outline:3px solid var(--orange,#ff5a1f);outline-offset:2px}' +
    '@media (max-width:820px){.lang-switch{margin-left:10px;padding:4px 7px;font-size:12px}.lang-switch i,.lang-switch span.on{display:none}.lang-switch span{opacity:1}}';
  document.head.appendChild(css);
  if (lang === 'en') { root.classList.add('i18n-wait'); setTimeout(function(){ root.classList.remove('i18n-wait'); }, 1500); }

  function init(){
    var logo = document.querySelector('.nav .wrap > a');
    if (logo && !document.querySelector('.lang-switch')){
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'lang-switch'; btn.setAttribute('translate','no');
      logo.parentNode.insertBefore(btn, logo.nextSibling);
      btn.addEventListener('click', function(){ var n = lang === 'fr' ? 'en' : 'fr'; store(KEY, n); apply(n); });
    }
    apply(lang);
    root.classList.remove('i18n-wait');
    // Textes modifiés par les scripts de la page (boutons, messages d’erreur, compteurs…)
    new MutationObserver(function(muts){
      if (busy || lang !== 'en') return;
      busy = true;
      muts.forEach(function(m){
        if (m.type === 'characterData') doText(m.target);
        else if (m.type === 'attributes') doEl(m.target);
        else for (var i = 0; i < m.addedNodes.length; i++) walk(m.addedNodes[i]);
      });
      busy = false;
    }).observe(document.body, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:ATTRS});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
