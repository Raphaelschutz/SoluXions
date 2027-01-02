"""Crée les fiches revêtements. Modifier les textes ici, puis : python3 outils/fiches.py"""
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','revetements')
P='Préparation du support';E='Couche d’égalisation';O='en option'
F=[
dict(s='sable-de-quartz-colore',n='Quartz coloré',k='quartz',p='semer',
 l='Un sol en résine sablé et coloré, rugueux, antidérapant et sans joints.',
 d=['Le revêtement Quartz color est un sol industriel décoratif. Sa couleur vient du mélange de différents sables de quartz colorés, et son aspect rugueux en fait un revêtement antidérapant solide.','La résine adhère au support, ce qui la rend très résistante. Le sol est imperméable et facile à entretenir, car il n’a pas de joints.','Il convient particulièrement aux laboratoires, au secteur médical et à l’agroalimentaire.'],
 e='2 à 4 mm',u=['Agroalimentaire','Pharmaceutique','Industrie horlogère','Industrie mécanique','Salles blanches','Commerces','Cuisines industrielles','Supermarchés'],
 c=[('beton',P,''),('egal',E,''),('quartz','Couche de fond en sable de quartz coloré',''),('clair','Couche de finition transparente',''),('clair','Deuxième couche de finition transparente',O),('mat','Traitement mat',O)]),
dict(s='flakes',n='Flakes',k='flk',p='semer',
 l='Une résine époxy avec des flocons de vinyle : solide, multicolore et antidérapante.',
 d=['Le revêtement époxy avec flocons de vinyle est très solide, protège bien le support et dure longtemps.','Il est sans joint, donc hygiénique et facile à entretenir. Les flocons existent dans une large gamme de couleurs, à combiner selon vos goûts et vos besoins.'],
 a=[('Durable','Il résiste aux taches, aux rayures et à l’usure, ainsi qu’aux impacts et aux produits chimiques.'),('Facile à entretenir','Ni cirage ni polissage régulier.'),('Résistant à l’eau','Adapté aux cuisines, aux salles de bains et aux garages.'),('Plus sûr','Les flocons ajoutent une texture antidérapante, utile dans les zones à fort passage.')],
 u=['Garages','Entrepôts','Salles de bains','Cuisines','Magasins','Écoles'],
 c=[('beton',P,''),('egal',E,''),('flakes','Couche de fond saupoudrée de flakes',''),('clair','Couche de finition transparente',''),('clair','Deuxième couche de finition transparente',O),('mat','Traitement mat',O)]),
dict(s='epoxy-auto-lissant-ou-pu',n='Autolissant',k='auto',p='couler',
 l='Une résine époxy ou polyuréthane bien lisse, sans joints, teintée dans la masse.',
 d=['La résine autolissante donne un sol bien lisse et sans jointures, donc facile à entretenir. Elle est teintée dans la masse et masque complètement les inégalités du sol.','La version polyuréthane est plus souple et résiste mieux aux UV et aux attaques chimiques, avec une large gamme de teintes RAL.','Elle s’applique sur des sols abîmés, fissurés ou très sollicités. Son élasticité, supérieure à 45 %, permet un revêtement uniforme sur toute la surface, jusqu’à la reprise des fissures et des joints de dilatation.'],
 e='2 à 5 mm',a=[('Très bonne résistance à l’abrasion',''),('Résiste aux agressions chimiques usuelles','Graisses, huiles et acides dilués.'),('Nettoyage et stérilisation faciles',''),('Supporte un trafic lourd et intense',''),('Longue durée de vie','')],
 u=['Agroalimentaire','Pharmaceutique','Industrie horlogère','Industrie mécanique','Salles blanches','Commerces','Supermarchés'],
 c=[('beton',P,''),('egal',E,''),('lisse','Lissage',''),('teinte','Couche de finition',''),('mat','Traitement mat',O)]),
dict(s='revetement-epoxy-uni-ral-ncs-a-choix',n='Époxy uni',k='uni',p='rouler',
 l='Un sol industriel antidérapant « semi-lisse », dans la teinte RAL ou NCS de votre choix.',
 d=['L’époxy uni, aussi appelé « semi-lisse », est plus granuleux que la résine autolissante. Il offre la même excellente résistance à l’usure et aux chocs.','Son degré de glissance se règle selon vos besoins et vos envies.','Le passage répété de véhicules lourds peut vite endommager un sol industriel. Une résine adaptée à votre activité protège vos employés, vos marchandises et votre temps.'],
 e='2 à 4 mm',u=['Zones de stockage','Garages','Parkings souterrains','Locaux techniques','Caves','Chemins piétonniers'],
 c=[('beton',P,''),('egal',E,''),('lisse','Couche de fond',''),('teinte','Couche de finition teintée','')]),
dict(s='revetements-de-sol-antistatique',n='Antistatique',k='esd',p='rouler',
 l='Un sol relié à la terre, qui empêche l’électricité statique de s’accumuler.',
 d=['Le sol antistatique contient une couche conductrice et des tresses métalliques reliées à la terre. L’électricité statique ne peut donc pas s’accumuler.','Il est indispensable dans de nombreux secteurs pour la sécurité, la protection du matériel ou celle des produits.'],
 u=[('Électronique et technologie','Évite les décharges qui abîment les composants : salles blanches, laboratoires, semi-conducteurs, centres de données.'),('Pharmaceutique','Réduit le risque de décharges qui peuvent altérer la qualité des produits.'),('Chimie','Évite les décharges là où l’on manipule des substances inflammables.'),('Hôpitaux','Limite les interférences et protège les équipements des salles d’opération et des laboratoires.'),('Usines','Utile avec des matières inflammables ou des produits sensibles : textile, automobile, emballage.'),('Aérospatiale','Protège les équipements sensibles pendant la fabrication et l’assemblage.')],
 c=[('beton',P,''),('cuivre','Primaire conducteur avec tresses de cuivre',''),('conduc','Couche de fond conductrice',''),('teinte','Couche de finition transparente ou teintée',''),('clair','Deuxième couche de finition',O),('mat','Traitement mat',O)]),
dict(s='revetements-filmogenes-en-resine',n='Filmogène',k='film',p='rouler',
 l='Un vernis anti-poussière, lisse et coloré, pour les grandes surfaces en béton.',
 d=['Le filmogène, souvent appelé « revêtement anti-poussière », est un vernis posé sur un sol en béton. Il forme une pellicule continue sur toute la surface, facile à nettoyer.','Cette résine offre une bonne résistance mécanique et un résultat esthétique, lisse et coloré.'],
 a=[('Anti-poussière',''),('Rapide à appliquer',''),('Pratique','Les couleurs délimitent les espaces de travail.'),('Sans fermer les locaux','L’application est possible même s’ils sont occupés.')],
 u=['Parkings','Entrepôts','Espaces logistiques','Chaînes de montage','Locaux techniques','Allées piétonnes'],
 c=[('beton','Préparation du support par ponçages répétés',''),('impreg','Première imprégnation',''),('impreg','Deuxième imprégnation',O),('impreg','Troisième imprégnation',O)])]
SABLES=[('Blanc','#ece9e1',1),('Noir','#26262a',1),('Bleu','#3c62a8',0),('Vert','#5f8f63',0),('Jaune','#d9b152',0),('Rouge oxyde','#8e3b30',0),('Rouge brique','#b9593c',0)]
H='../../index.html'
for f in F:
    av=''.join(f'<li><b>{a}</b>{b}</li>' for a,b in f.get('a',[]))
    lo=isinstance(f['u'][0],tuple)
    ou=''.join(f'<li>{u[0]}<p>{u[1]}</p></li>' if lo else f'<li>{u}</li>' for u in f['u'])
    et=''.join(f'<li data-c="{c}"><span>{t}{f"<small>{o[0].upper()+o[1:]}</small>" if o else ""}</span></li>' for c,t,o in f['c'])
    au=''.join(f'<li><a href="../{g["s"]}/index.html"><img src="../../img/mini-{g["k"]}.jpg" alt="" loading="lazy">{g["n"]}</a></li>' for g in F if g is not f)
    me='' if f['k']!='quartz' else '<section id="melange"><div class="duo"><h2>Composez votre mélange</h2><div class="txt"><p>La couleur du sol vient du mélange des sables. Les teintes à l’écran sont indicatives.</p></div></div><canvas id="sable" role="img" aria-label="Aperçu du mélange de sables choisi" style="margin-top:36px"></canvas><p class="tap">Cliquez sur les couleurs pour les ajouter ou les enlever</p><div class="tei" role="group" aria-label="Sables de quartz">'+''.join(f'<button type="button" data-c="{c}" aria-pressed="{"true" if o else "false"}"><i style="background:{c}"></i>{n}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12H20"/><path class="v" d="M12 4V20"/></svg></button>' for n,c,o in SABLES)+'</div></section>'
    ep=f'<p class="ep"><span>Épaisseur</span>{f["e"]}</p>' if 'e' in f else ''
    html=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>{f["n"]} : sol en résine | Sols SoluXions SA</title>
<meta name="description" content="{f["l"]} Définition, utilisations et couches du système. Sols SoluXions SA, Cornaux (Neuchâtel).">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap"><link rel="stylesheet" href="../fiche.css"></head>
<body data-nom="{f["n"]}">
<nav aria-label="Menu principal"><a class="lg" href="{H}#haut" aria-label="Sols SoluXions, accueil"><img src="../../img/logo.png" alt=""></a><a class="t" href="{H}#preparation">Préparation</a><a class="t" href="../index.html">Revêtements</a><a class="t" href="{H}#realisations">Réalisations</a><a class="t" href="{H}#plan">Nous trouver</a><a class="btn" href="{H}#devis">Demander un devis</a></nav>
<main>
<section id="pose"><h1>{f["n"]}</h1><p>{f["l"]}</p><div id="sol"><img src="../../img/sol-{f["k"]}.jpg" alt="Sol {f["n"].lower()}, vu de près"></div><bon-homme pose="{f["p"]}" manuel aria-hidden="true"></bon-homme></section>
<section id="def"><div class="duo"><div><h2>Définition</h2>{ep}</div><div class="txt">{"".join(f"<p>{p}</p>" for p in f["d"])}{f'<ul class="av">{av}</ul>' if av else ""}</div></div></section>
{me}<section id="ou" class="noir"><h2>Où l’utiliser</h2><ul class="ou{" long" if lo else ""}">{ou}</ul></section>
<section id="couches"><div class="duo"><svg id="pile" role="img" aria-label="Dessin des couches du système, du support à la finition"></svg><div><h2>Les couches, de bas en haut</h2><ol class="etapes">{et}</ol></div></div></section>
<section id="suite"><h2>Les autres revêtements</h2><ul>{au}</ul><div class="r"><a class="btn" href="{H}#devis">Demander un devis</a><a class="btn v" href="../index.html">Tous les revêtements</a></div></section>
</main>
<footer><span>Sols SoluXions SA, revêtements en résine</span><a href="tel:+41798566000">+41 79 856 60 00</a><a href="mailto:info@sols-soluxions-sa.ch">info@sols-soluxions-sa.ch</a></footer>
<script src="../../bonhomme.js"></script><script src="../fiche.js"></script>
</body></html>
'''
    a,b=html.split('<body',1);html=a+'<body'+b.replace(' : ','\u00a0: ').replace('« ','«\u00a0').replace(' »','\u00a0»')
    os.makedirs(f'{R}/{f["s"]}',exist_ok=True);open(f'{R}/{f["s"]}/index.html','w').write(html)

# Page « Revêtements » : les six échantillons
fl='<svg class="fl" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5M8 5H19V16"/></svg>'
ech=''.join(f'<li><a href="{f["s"]}/index.html"><img src="../img/sol-{f["k"]}.jpg" alt=""><span class="et"><b>{f["n"]}</b><span class="de">{f["l"]}</span><span class="vo">Voir la fiche{fl}</span></span></a></li>' for f in F)
html=f'''<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Revêtements de sol en résine | Sols SoluXions SA</title>
<meta name="description" content="Quartz coloré, flakes, autolissant, époxy uni, antistatique et filmogène : six revêtements de sol en résine. Sols SoluXions SA, Cornaux (Neuchâtel).">
<meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" href="data:,">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,100..900&display=swap"><link rel="stylesheet" href="fiche.css"></head>
<body>
<nav aria-label="Menu principal"><a class="lg" href="../index.html#haut" aria-label="Sols SoluXions, accueil"><img src="../img/logo.png" alt=""></a><a class="t" href="../index.html#preparation">Préparation</a><a class="t" href="index.html" aria-current="page">Revêtements</a><a class="t" href="../index.html#realisations">Réalisations</a><a class="t" href="../index.html#plan">Nous trouver</a><a class="btn" href="../index.html#devis">Demander un devis</a></nav>
<main><section id="tous"><h1>Revêtements</h1><p>Cliquez sur un sol pour voir sa définition, ses utilisations et ses couches.</p>
<div class="ech"><bon-homme pose="parler" aria-hidden="true"></bon-homme><ul>{ech}</ul></div></section>
<section class="noir aide"><h2>Vous hésitez entre deux sols ?</h2><p>Décrivez votre local et son utilisation. Nous vous conseillons le système adapté.</p><a class="btn o" href="../index.html#devis">Demander un devis</a></section></main>
<footer><span>Sols SoluXions SA, revêtements en résine</span><a href="tel:+41798566000">+41 79 856 60 00</a><a href="mailto:info@sols-soluxions-sa.ch">info@sols-soluxions-sa.ch</a></footer>
<script src="../bonhomme.js"></script><script src="tous.js"></script>
</body></html>
'''
open(f'{R}/index.html','w').write(html.replace('mogène : six','mogène\u00a0: six').replace('sols ?','sols\u00a0?'))
