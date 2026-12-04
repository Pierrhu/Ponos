// ============ PROGRAMME ============
// Push / Pull en 2 versions, adapté à L'Orange Bleue de Vinon (4/12) : Push A → Pull A → Push B → Pull B, 3 séances/semaine.
const PROGRAM = [
  {
    id:'A', name:'Push A', subtitle:'Couché · incliné machine · pec fly · presse', accent:'#C23B3B', when:'Push',
    exercises: [
      {id:'a1',restTime:180,name:'Développé couché barre',format:'Top set 4-6 + 3×6-8 · RIR 1-2',sets:4,topSet:true,rankKey:'bench',
        info:{
          gif:'gifs/developpe-couche-barre.webp',
          muscles:{ main:['Pectoraux'], secondary:['Triceps', 'Deltoïdes antérieurs'] },
          execution:[
            'Échauffement : **3 séries qui montent** (barre à vide ×10, ~50 % ×6, ~70 % ×3) avant le top set.',
            'Installation : yeux sous la barre, **pieds ancrés au sol**, fessiers, haut du dos et tête collés au banc. **Omoplates serrées et basses**, léger arc du haut du dos.',
            'Prise un peu plus large que les épaules, **poignets droits** au-dessus des coudes.',
            'Grande inspiration bloquée, gainage, puis **descente contrôlée (2-3 s)** jusqu\'au bas des pecs, **au niveau des mamelons**.',
            'Pousse **en appuyant dans les talons**, épaules loin des oreilles. Souffle en fin de poussée, **jamais en bas**.',
            'Top set : ta charge max pour **3-5 reps**. Back-off : **~85 % du top set** pour 6-8 reps.',
          ],
          erreurs:[
            'Décoller les fesses ou la tête du banc : c\'est que **la charge est trop lourde**.',
            '**Casser les poignets** en arrière.',
            'Faire **rebondir la barre** sur la poitrine ou raccourcir l\'amplitude.',
            'Sortir une barre lourde seul d\'un support mal réglé : **règle les sécurités** à hauteur de poitrine.',
          ],
          interet:'L\'exercice de base des pectoraux, et **ton marqueur de force principal** (c\'est lui qui donne ton rang). Un top set lourd puis deux séries de back-off : assez de travail pour progresser, en tenant dans l\'heure avec l\'échauffement.'
        }},
    {id:'x-incline-machine',restTime:120,name:'Développé incliné machine',reps:'8-10',format:'3×8-10 · RIR 1-2',sets:3,
      info:{
        gif:'gifs/developpe-incline-machine.webp',
        muscles:{ main:['Haut des pectoraux'], secondary:['Deltoïdes antérieurs', 'Triceps'] },
        execution:[
          '**Règle le siège** : poignées un peu sous la hauteur des épaules, là où serait la barre en bas d\'un développé.',
          'Inspire et **serre les omoplates contre le dossier**, pieds à plat, abdos gainés.',
          'Pousse en soufflant, **sans que les épaules partent vers l\'avant**.',
          '**Reviens lentement** jusqu\'à l\'étirement des pecs, sans reposer la charge.',
        ],
        erreurs:[
          '**Décoller les omoplates** du dossier, surtout si l\'avant de l\'épaule tire.',
          '**Cambrer fort** le bas du dos.',
          '**Pousser avec les jambes** ou bouger le bassin.',
        ],
        interet:'Même rôle que le développé incliné haltères (**le haut des pectoraux**), mais **guidé** : tu peux pousser fort sans gérer l\'équilibre. Parfait quand la salle est pleine ou en fin de séance pecs.'
      }},
    {id:'x-pecfly',restTime:75,name:'Pec fly',reps:'12-15',format:'3×12-15 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/pec-fly-machine.webp',
        muscles:{ main:['Pectoraux'], secondary:['Deltoïdes antérieurs'] },
        execution:[
          'Règle le siège : **poignées à hauteur de poitrine**. Dos plaqué au dossier, tête dans l\'axe.',
          '**Coudes légèrement fléchis et fixes** pendant tout le mouvement.',
          'Rapproche les poignées devant toi **en arc de cercle** en soufflant, sans qu\'elles se touchent. **Serre les pecs 1 à 2 s**.',
          '**Reviens lentement** jusqu\'à sentir l\'étirement, sans reposer la charge entre les répétitions.',
        ],
        erreurs:[
          '**Avancer le buste** ou pousser avec les pieds.',
          '**Prendre de l\'élan**.',
          '**Ouvrir trop loin** en arrière : arrête-toi quand tu sens l\'étirement.',
        ],
        interet:'Isole les pectoraux sans gérer l\'équilibre, avec une **tension constante**. Bon en finition ou quand les bancs sont pris. **Ne remplace pas un développé** pour la force, mais complète bien.'
      }},
      {id:'a5',restTime:60,name:'Élévations latérales',format:'5×12-15 · dernière à fond',sets:5,
        info:{
          gif:'gifs/elevations-laterales-halteres.webp',
          muscles:{ main:['Deltoïdes latéraux'], secondary:['Trapèzes supérieurs', 'Deltoïdes antérieurs'] },
          execution:[
            'Debout, pieds largeur de bassin, genoux souples, **buste légèrement penché** vers l\'avant (~10-15°).',
            'Haltères le long du corps, **coudes légèrement fléchis et fixes**.',
            'Monte les bras sur les côtés jusqu\'à ce que **les coudes arrivent à l\'horizontale**. **Les coudes mènent**, les mains restent sous les coudes (comme pour verser une carafe).',
            'Courte pause en haut, puis **redescends lentement (2 s)**. Pour garder la tension, **ne repose pas les haltères** contre les cuisses.',
          ],
          erreurs:[
            'Charger trop lourd et monter avec un coup de reins.',
            '**Hausser les épaules** : ce sont les trapèzes qui travaillent alors.',
            'Monter les mains **plus haut que les coudes**.',
          ],
          interet:'Isolation du deltoïde latéral, celui qui donne **la largeur d\'épaules** et que les développés travaillent peu. En 12-15 répétitions, lent et propre : ce muscle répond **au volume et à la technique**, pas à la charge.'
        }},
    {id:'x-pushdown-barre',restTime:60,name:'Triceps barre droite',reps:'10-12',format:'3×10-12 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/pushdown-barre.webp',
        muscles:{ main:['Triceps'], secondary:[] },
        execution:[
          'Face à la poulie haute, **barre droite** en prise pronation (paumes vers le bas), mains à largeur d\'épaules.',
          '**Coudes collés au corps**, buste légèrement penché, abdos serrés.',
          'Pousse la barre vers le bas **jusqu\'aux bras tendus**, serre les triceps 1 seconde.',
          '**Remonte lentement** jusqu\'à ce que les avant-bras soient à l\'horizontale, sans décoller les coudes.',
        ],
        erreurs:[
          '**Coudes qui partent devant** ou s\'écartent : ils restent fixes contre les côtes.',
          '**Utiliser le poids du corps** pour descendre la barre.',
          '**Poignets cassés** : ils restent dans l\'alignement des avant-bras.',
        ],
        interet:'Le classique du triceps : **simple, stable, facile à charger**. La barre droite permet de pousser plus lourd que la corde.'
      }},
      {id:'x-presse',restTime:120,name:'Presse à cuisses',format:'3×8-10 · RIR 2',sets:3,
        info:{
          gif:'gifs/presse-cuisses.webp',
          muscles:{ main:['Quadriceps', 'Fessiers'], secondary:['Ischio-jambiers', 'Adducteurs'] },
          execution:[
            '**Dos et fessiers plaqués au dossier**. Pieds à plat, **largeur de hanches**, au milieu ou un peu haut sur la plateforme, pointes légèrement ouvertes.',
            '**Déverrouille les sécurités**. Inspire et descends lentement jusqu\'à **environ 90° aux genoux**, ou **plus bas** si le bas du dos reste collé.',
            'Pousse en soufflant, **par les talons et le milieu du pied**, **genoux dans l\'axe des orteils**.',
            'Arrête **juste avant de verrouiller** les genoux en haut. **Remets les sécurités** à la fin.',
          ],
          erreurs:[
            '**Décoller le bas du dos** ou les fessiers en bas : c\'est que tu descends trop bas pour ta mobilité.',
            'Laisser les genoux **rentrer vers l\'intérieur**.',
            '**Verrouiller les genoux** en haut ou faire des demi-répétitions pour charger plus.',
          ],
          interet:'Le plus simple pour travailler les jambes **sans charger le dos** ni apprendre de technique. **Pieds plus hauts**, tu travailles plus les fessiers ; plus bas, plus les quadriceps. Les jambes sont les plus gros muscles du corps : plus de muscle, **plus de calories brûlées au repos**.'
        }},
    {id:'x-legext',restTime:75,name:'Leg extension',reps:'12-15',format:'2×12-15 · RIR 1',sets:2,
      info:{
        gif:'gifs/leg-extension.webp',
        muscles:{ main:['Quadriceps'], secondary:[] },
        execution:[
          'Dos calé, **genoux alignés avec l\'axe** de la machine, boudin juste au-dessus des chevilles.',
          'Tends les jambes jusqu\'en haut **sans verrouiller les genoux**, **tiens 1 seconde**.',
          '**Redescends lentement**, sans reposer la charge entre les répétitions.',
        ],
        erreurs:[
          '**Aller très lourd** : les genoux n\'aiment pas les charges maximales sur cette machine.',
          'Monter **avec de l\'élan**.',
          'Genoux mal alignés avec l\'axe. **Arrête en cas de douleur** au genou.',
        ],
        interet:'**Isole les quadriceps**. Pratique pour remplacer la presse quand elle est prise, ou en finition. Bon aussi pour **échauffer les genoux** avant la presse.'
      }},
    ]
  },
  {
    id:'B', name:'Pull A', subtitle:'Tirage large · neutre · rowing poulie · leg curl', accent:'#2D7DD2', when:'Pull',
    exercises: [
      {id:'a4',topSet:true,restTime:150,name:'Tirage vertical large',format:'Top set 6-8 + 3×8-10 · RIR 1-2',sets:4,
        info:{
          gif:'gifs/tirage-vertical-large.webp',
          muscles:{ main:['Grand dorsal'], secondary:['Biceps', 'Milieu du dos', 'Grand rond'] },
          execution:[
            '**Cuisses bien calées** sous les boudins, pieds à plat, abdos serrés.',
            '**Prise pronation large**, un peu plus large que les épaules, sans exagérer.',
            '**Abaisse d\'abord les épaules** et les omoplates, puis tire la barre **vers le haut de la poitrine** en bombant légèrement le torse.',
            'Coudes tirés **vers le bas et un peu vers l\'arrière**, buste presque immobile (un léger recul est OK).',
            '**Remonte lentement**, sans laisser la barre tirer les épaules vers les oreilles.',
          ],
          erreurs:[
            '**Se balancer en arrière** pour tirer plus lourd.',
            'Descendre la barre loin sous le menton ou derrière la nuque.',
            'Tirer avec les bras : pense **« coudes vers les hanches »**.',
          ],
          interet:'Ajoute un tirage vertical au rowing du Jour A. La prise large vise **la largeur du dos**. En volume modéré (10-12) pour accumuler du travail **sans fatiguer le bas du dos**, déjà sollicité par le rowing barre.'
        }},
      {id:'b2',restTime:120,name:'Tirage vertical neutre',format:'3×8-12 · RIR 1-2',sets:3,
        info:{
          gif:'gifs/tirage-vertical-neutre.webp',
          muscles:{ main:['Grand dorsal'], secondary:['Biceps', 'Grand rond', 'Milieu du dos'] },
          execution:[
            '**Poignée triangle** (prises parallèles), cuisses bien bloquées, buste légèrement penché en arrière.',
            'Tire la poignée **vers le haut de la poitrine**, **coudes serrés vers les hanches**.',
            'En bas : poitrine sortie, omoplates serrées, **pause de 1-2 s**.',
            '**Remonte lentement**, bras presque tendus, sans laisser les épaules monter aux oreilles.',
          ],
          erreurs:[
            'Charger trop et **raccourcir l\'amplitude**.',
            '**Relâcher les épaules** d\'un coup au retour.',
            'Aller vite : sur un exercice lourd, **le contrôle compte double**.',
          ],
          interet:'Travaillé lourd (6-8), c\'est **ton chemin vers les tractions**. La prise neutre **ménage les épaules** et laisse charger plus. Le jour où tu tireras l\'équivalent de ton poids de corps 6 fois ici, la traction stricte ne sera plus loin.'
        }},
      {id:'c2',restTime:120,name:'Rowing poulie basse',format:'3×8-12 · RIR 1-2',sets:3,
        info:{
          gif:'gifs/tirage-horizontal-serre.webp',
          muscles:{ main:['Milieu du dos (rhomboïdes, trapèzes)', 'Grand dorsal'], secondary:['Deltoïdes postérieurs', 'Biceps'] },
          execution:[
            'Pieds sur les cale-pieds, genoux légèrement fléchis, **poignée serrée**. **Buste droit, abdos gainés**.',
            'Tire la poignée **vers le nombril** en **rapprochant les omoplates**, coudes qui frôlent le corps.',
            'Marque **1 seconde de contraction** en fin de tirage, poitrine sortie.',
            '**Reviens lentement** jusqu\'aux bras tendus en laissant les omoplates s\'écarter, sans que la charge se repose.',
          ],
          erreurs:[
            '**Balancer le buste** d\'avant en arrière pour tirer plus lourd.',
            'Tirer **avec les bras** au lieu des coudes.',
            '**Arrondir le dos** en fin de retour.',
          ],
          interet:'Complète les tirages verticaux des Jours A et B par un tirage horizontal. La prise serrée vise **le milieu du dos**, ce qui donne **l\'épaisseur et une meilleure posture**. En 10-12 pour accumuler du volume sans grosse fatigue.'
        }},
    {id:'x-oiseau-machine',restTime:60,name:'Oiseau machine',reps:'12-15',format:'3×12-15 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/oiseau-machine.webp',
        muscles:{ main:['Deltoïdes postérieurs'], secondary:['Rhomboïdes', 'Trapèzes moyens'] },
        execution:[
          'Assis face au dossier de la machine, **poitrine contre le coussin**, bras tendus devant à hauteur d\'épaules.',
          'Prise pronation ou neutre, **coudes légèrement fléchis**.',
          'Ouvre les bras vers l\'arrière **en arc de cercle** : **le mouvement part de l\'épaule**. Serre légèrement les omoplates en fin de mouvement.',
          '**Reviens lentement**. **Charge légère**, mouvement propre.',
        ],
        erreurs:[
          '**Hausser les épaules** : souvent le signe que c\'est trop lourd.',
          '**Avancer la tête**.',
          'Tirer **avec les omoplates seulement**, sans ouvrir les bras.',
        ],
        interet:'Isole **l\'arrière des épaules**, souvent en retard, sans avoir à te stabiliser. **Bon remplaçant du face pull** si la poulie est prise.'
      }},
      {id:'a5',restTime:60,name:'Élévations latérales',format:'4×12-15 · dernière à fond',sets:4,
        info:{
          gif:'gifs/elevations-laterales-halteres.webp',
          muscles:{ main:['Deltoïdes latéraux'], secondary:['Trapèzes supérieurs', 'Deltoïdes antérieurs'] },
          execution:[
            'Debout, pieds largeur de bassin, genoux souples, **buste légèrement penché** vers l\'avant (~10-15°).',
            'Haltères le long du corps, **coudes légèrement fléchis et fixes**.',
            'Monte les bras sur les côtés jusqu\'à ce que **les coudes arrivent à l\'horizontale**. **Les coudes mènent**, les mains restent sous les coudes (comme pour verser une carafe).',
            'Courte pause en haut, puis **redescends lentement (2 s)**. Pour garder la tension, **ne repose pas les haltères** contre les cuisses.',
          ],
          erreurs:[
            'Charger trop lourd et monter avec un coup de reins.',
            '**Hausser les épaules** : ce sont les trapèzes qui travaillent alors.',
            'Monter les mains **plus haut que les coudes**.',
          ],
          interet:'Isolation du deltoïde latéral, celui qui donne **la largeur d\'épaules** et que les développés travaillent peu. En 12-15 répétitions, lent et propre : ce muscle répond **au volume et à la technique**, pas à la charge.'
        }},
    {id:'x-curl-machine',restTime:60,name:'Curl machine',reps:'10-12',format:'3×10-12 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/curl-biceps-machine.webp',
        muscles:{ main:['Biceps'], secondary:['Avant-bras'] },
        execution:[
          'Règle le siège : **coudes alignés avec l\'axe de la machine**, bras à plat sur le pupitre.',
          'Prise en supination (paumes vers le haut).',
          'Monte **en contractant le biceps**, sans décoller les coudes.',
          '**Redescends lentement** jusqu\'aux bras presque tendus.',
        ],
        erreurs:[
          '**Coudes mal alignés** avec l\'axe : ça tire sur l\'articulation.',
          '**Soulever les fesses** pour finir la rep.',
        ],
        interet:'Le pupitre bloque toute triche : **100 % biceps**, idéal pour finir une séance bras.'
      }},
    {id:'x-legcurl',restTime:90,name:'Leg curl',reps:'10-12',format:'3×10-12 · RIR 1-2',sets:3,
      info:{
        gif:'gifs/leg-curl-assis.webp',
        muscles:{ main:['Ischio-jambiers'], secondary:['Mollets'] },
        execution:[
          'Règle la machine : **genoux alignés avec l\'axe de rotation**, dos calé, boudin du bas juste au-dessus des chevilles, boudin du haut sur les cuisses.',
          '**Tiens les poignées** pour rester collé au siège.',
          'Ramène les talons sous le siège en soufflant, **le plus loin possible, tiens 1 seconde**.',
          '**Remonte lentement (2 secondes)**, sans laisser la charge retomber.',
        ],
        erreurs:[
          '**Charger trop** : si les mollets font le travail ou si le buste bouge, baisse la charge.',
          '**Amplitude incomplète**.',
          '**Mouvement saccadé**.',
        ],
        interet:'Isole **l\'arrière des cuisses**, souvent faible chez les cyclistes. Il équilibre le travail des quadriceps à la presse et **protège les genoux**.'
      }},
    ]
  },
  {
    id:'C', name:'Push B', subtitle:'Militaire machine · couché · incliné barre · presse', accent:'#D9702E', when:'Push',
    exercises: [
    {id:'x-epaules-machine',topSet:true,restTime:180,name:'Développé militaire machine',reps:'6-8',format:'Top set 4-6 + 3×6-8 · RIR 1-2',sets:4,
      info:{
        gif:'gifs/developpe-epaules-machine.webp',
        muscles:{ main:['Deltoïdes antérieurs et latéraux'], secondary:['Triceps', 'Haut des pectoraux'] },
        execution:[
          'Règle le siège : **poignées à hauteur d\'épaules**. Trop bas, tu perds de l\'amplitude.',
          'Dos contre le dossier, **abdos gainés**, prise pronation (ou neutre si l\'épaule est sensible).',
          'Pousse au-dessus de la tête **jusqu\'aux bras presque tendus**.',
          '**Redescends lentement** jusqu\'au niveau des épaules, sans reposer la charge en bas.',
        ],
        erreurs:[
          '**Cambrer le dos** pour finir la répétition.',
          '**Reposer la pile** entre les répétitions.',
          '**Siège mal réglé**. Si l\'épaule fait mal : plus léger, prise neutre, ou un autre exercice.',
        ],
        interet:'Remplaçant du développé militaire : **plus stable, moins de gainage**, et **sans danger si tu échoues** sur une répétition. Idéal quand le dos est fatigué.'
      }},
      {id:'a1v',restTime:150,name:'Développé couché barre · volume',format:'3×8-10 · RIR 2 · ~80 % du top set',sets:3,rankKey:'bench',
        info:{
          gif:'gifs/developpe-couche-barre.webp',
          muscles:{ main:['Pectoraux'], secondary:['Triceps', 'Deltoïdes antérieurs'] },
          execution:[
            'Échauffement : **3 séries qui montent** (barre à vide ×10, ~50 % ×6, ~70 % ×3) avant le top set.',
            'Installation : yeux sous la barre, **pieds ancrés au sol**, fessiers, haut du dos et tête collés au banc. **Omoplates serrées et basses**, léger arc du haut du dos.',
            'Prise un peu plus large que les épaules, **poignets droits** au-dessus des coudes.',
            'Grande inspiration bloquée, gainage, puis **descente contrôlée (2-3 s)** jusqu\'au bas des pecs, **au niveau des mamelons**.',
            'Pousse **en appuyant dans les talons**, épaules loin des oreilles. Souffle en fin de poussée, **jamais en bas**.',
            'Top set : ta charge max pour **3-5 reps**. Back-off : **~85 % du top set** pour 6-8 reps.',
          ],
          erreurs:[
            'Décoller les fesses ou la tête du banc : c\'est que **la charge est trop lourde**.',
            '**Casser les poignets** en arrière.',
            'Faire **rebondir la barre** sur la poitrine ou raccourcir l\'amplitude.',
            'Sortir une barre lourde seul d\'un support mal réglé : **règle les sécurités** à hauteur de poitrine.',
          ],
          interet:'L\'exercice de base des pectoraux, et **ton marqueur de force principal** (c\'est lui qui donne ton rang). Un top set lourd puis deux séries de back-off : assez de travail pour progresser, en tenant dans l\'heure avec l\'échauffement.'
        }},
    {id:'x-incline-barre',restTime:150,name:'Développé incliné barre',reps:'8-10',format:'3×8-10 · RIR 1-2',sets:3,
      info:{
        gif:'gifs/incline-barre.webp',
        muscles:{ main:['Haut des pectoraux'], secondary:['Deltoïdes antérieurs', 'Triceps'] },
        execution:[
          'Banc **incliné à 30-45°**, pieds ancrés, **omoplates serrées et basses**, fesses collées au banc.',
          'Prise **un peu plus large que les épaules**, poignets droits.',
          'Descends la barre **en 2 secondes jusqu\'au haut de la poitrine**, sous les clavicules.',
          'Pousse **vers le haut et légèrement vers l\'arrière**, sans verrouiller brutalement les coudes.',
        ],
        erreurs:[
          '**Banc trop incliné** (au-delà de 45°) : ce sont les épaules qui travaillent.',
          '**Décoller les fesses** pour pousser plus lourd.',
          '**Rebondir sur la poitrine**.',
        ],
        interet:'Le meilleur exo pour **le haut des pecs**, la partie qui remplit le haut du torse et donne une carrure plus large. Même plaisir que le couché, angle différent.'
      }},
      {id:'a5',restTime:60,name:'Élévations latérales',format:'5×12-15 · dernière à fond',sets:5,
        info:{
          gif:'gifs/elevations-laterales-halteres.webp',
          muscles:{ main:['Deltoïdes latéraux'], secondary:['Trapèzes supérieurs', 'Deltoïdes antérieurs'] },
          execution:[
            'Debout, pieds largeur de bassin, genoux souples, **buste légèrement penché** vers l\'avant (~10-15°).',
            'Haltères le long du corps, **coudes légèrement fléchis et fixes**.',
            'Monte les bras sur les côtés jusqu\'à ce que **les coudes arrivent à l\'horizontale**. **Les coudes mènent**, les mains restent sous les coudes (comme pour verser une carafe).',
            'Courte pause en haut, puis **redescends lentement (2 s)**. Pour garder la tension, **ne repose pas les haltères** contre les cuisses.',
          ],
          erreurs:[
            'Charger trop lourd et monter avec un coup de reins.',
            '**Hausser les épaules** : ce sont les trapèzes qui travaillent alors.',
            'Monter les mains **plus haut que les coudes**.',
          ],
          interet:'Isolation du deltoïde latéral, celui qui donne **la largeur d\'épaules** et que les développés travaillent peu. En 12-15 répétitions, lent et propre : ce muscle répond **au volume et à la technique**, pas à la charge.'
        }},
    {id:'x-triceps-poulie',restTime:60,name:'Triceps corde',reps:'10-12',format:'3×10-12 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/triceps-poulie-haute.webp',
        muscles:{ main:['Triceps'], secondary:[] },
        execution:[
          'Face à la poulie haute, corde en main, **coudes collés au corps**.',
          'Buste légèrement penché, abdos serrés.',
          'Pousse vers le bas **jusqu\'aux bras tendus** en écartant la corde en bas.',
          '**Remonte lentement** jusqu\'à ce que les avant-bras soient à l\'horizontale.',
        ],
        erreurs:[
          '**Coudes qui partent devant** : ils restent fixes.',
          '**Utiliser le poids du corps** pour descendre la charge.',
        ],
        interet:'Le grand classique du triceps : simple, efficace, **facile à doser**.'
      }},
      {id:'x-presse',restTime:120,name:'Presse à cuisses',format:'3×10-12 · RIR 2',sets:3,
        info:{
          gif:'gifs/presse-cuisses.webp',
          muscles:{ main:['Quadriceps', 'Fessiers'], secondary:['Ischio-jambiers', 'Adducteurs'] },
          execution:[
            '**Dos et fessiers plaqués au dossier**. Pieds à plat, **largeur de hanches**, au milieu ou un peu haut sur la plateforme, pointes légèrement ouvertes.',
            '**Déverrouille les sécurités**. Inspire et descends lentement jusqu\'à **environ 90° aux genoux**, ou **plus bas** si le bas du dos reste collé.',
            'Pousse en soufflant, **par les talons et le milieu du pied**, **genoux dans l\'axe des orteils**.',
            'Arrête **juste avant de verrouiller** les genoux en haut. **Remets les sécurités** à la fin.',
          ],
          erreurs:[
            '**Décoller le bas du dos** ou les fessiers en bas : c\'est que tu descends trop bas pour ta mobilité.',
            'Laisser les genoux **rentrer vers l\'intérieur**.',
            '**Verrouiller les genoux** en haut ou faire des demi-répétitions pour charger plus.',
          ],
          interet:'Le plus simple pour travailler les jambes **sans charger le dos** ni apprendre de technique. **Pieds plus hauts**, tu travailles plus les fessiers ; plus bas, plus les quadriceps. Les jambes sont les plus gros muscles du corps : plus de muscle, **plus de calories brûlées au repos**.'
        }},
    {id:'x-legext',restTime:75,name:'Leg extension',reps:'12-15',format:'2×12-15 · RIR 1',sets:2,
      info:{
        gif:'gifs/leg-extension.webp',
        muscles:{ main:['Quadriceps'], secondary:[] },
        execution:[
          'Dos calé, **genoux alignés avec l\'axe** de la machine, boudin juste au-dessus des chevilles.',
          'Tends les jambes jusqu\'en haut **sans verrouiller les genoux**, **tiens 1 seconde**.',
          '**Redescends lentement**, sans reposer la charge entre les répétitions.',
        ],
        erreurs:[
          '**Aller très lourd** : les genoux n\'aiment pas les charges maximales sur cette machine.',
          'Monter **avec de l\'élan**.',
          'Genoux mal alignés avec l\'axe. **Arrête en cas de douleur** au genou.',
        ],
        interet:'**Isole les quadriceps**. Pratique pour remplacer la presse quand elle est prise, ou en finition. Bon aussi pour **échauffer les genoux** avant la presse.'
      }},
    ]
  },
  {
    id:'D', name:'Pull B', subtitle:'Tirage neutre · large · rowing poulie · curl poulie', accent:'#1A9E8F', when:'Pull',
    exercises: [
      {id:'b2',topSet:true,restTime:150,name:'Tirage vertical neutre',format:'Top set 6-8 + 3×8-10 · RIR 1-2',sets:4,
        info:{
          gif:'gifs/tirage-vertical-neutre.webp',
          muscles:{ main:['Grand dorsal'], secondary:['Biceps', 'Grand rond', 'Milieu du dos'] },
          execution:[
            '**Poignée triangle** (prises parallèles), cuisses bien bloquées, buste légèrement penché en arrière.',
            'Tire la poignée **vers le haut de la poitrine**, **coudes serrés vers les hanches**.',
            'En bas : poitrine sortie, omoplates serrées, **pause de 1-2 s**.',
            '**Remonte lentement**, bras presque tendus, sans laisser les épaules monter aux oreilles.',
          ],
          erreurs:[
            'Charger trop et **raccourcir l\'amplitude**.',
            '**Relâcher les épaules** d\'un coup au retour.',
            'Aller vite : sur un exercice lourd, **le contrôle compte double**.',
          ],
          interet:'Travaillé lourd (6-8), c\'est **ton chemin vers les tractions**. La prise neutre **ménage les épaules** et laisse charger plus. Le jour où tu tireras l\'équivalent de ton poids de corps 6 fois ici, la traction stricte ne sera plus loin.'
        }},
      {id:'a4',restTime:120,name:'Tirage vertical large',format:'3×8-12 · RIR 1-2',sets:3,
        info:{
          gif:'gifs/tirage-vertical-large.webp',
          muscles:{ main:['Grand dorsal'], secondary:['Biceps', 'Milieu du dos', 'Grand rond'] },
          execution:[
            '**Cuisses bien calées** sous les boudins, pieds à plat, abdos serrés.',
            '**Prise pronation large**, un peu plus large que les épaules, sans exagérer.',
            '**Abaisse d\'abord les épaules** et les omoplates, puis tire la barre **vers le haut de la poitrine** en bombant légèrement le torse.',
            'Coudes tirés **vers le bas et un peu vers l\'arrière**, buste presque immobile (un léger recul est OK).',
            '**Remonte lentement**, sans laisser la barre tirer les épaules vers les oreilles.',
          ],
          erreurs:[
            '**Se balancer en arrière** pour tirer plus lourd.',
            'Descendre la barre loin sous le menton ou derrière la nuque.',
            'Tirer avec les bras : pense **« coudes vers les hanches »**.',
          ],
          interet:'Ajoute un tirage vertical au rowing du Jour A. La prise large vise **la largeur du dos**. En volume modéré (10-12) pour accumuler du travail **sans fatiguer le bas du dos**, déjà sollicité par le rowing barre.'
        }},
      {id:'c2',restTime:120,name:'Rowing poulie basse',format:'3×10-12 · RIR 1-2',sets:3,
        info:{
          gif:'gifs/tirage-horizontal-serre.webp',
          muscles:{ main:['Milieu du dos (rhomboïdes, trapèzes)', 'Grand dorsal'], secondary:['Deltoïdes postérieurs', 'Biceps'] },
          execution:[
            'Pieds sur les cale-pieds, genoux légèrement fléchis, **poignée serrée**. **Buste droit, abdos gainés**.',
            'Tire la poignée **vers le nombril** en **rapprochant les omoplates**, coudes qui frôlent le corps.',
            'Marque **1 seconde de contraction** en fin de tirage, poitrine sortie.',
            '**Reviens lentement** jusqu\'aux bras tendus en laissant les omoplates s\'écarter, sans que la charge se repose.',
          ],
          erreurs:[
            '**Balancer le buste** d\'avant en arrière pour tirer plus lourd.',
            'Tirer **avec les bras** au lieu des coudes.',
            '**Arrondir le dos** en fin de retour.',
          ],
          interet:'Complète les tirages verticaux des Jours A et B par un tirage horizontal. La prise serrée vise **le milieu du dos**, ce qui donne **l\'épaisseur et une meilleure posture**. En 10-12 pour accumuler du volume sans grosse fatigue.'
        }},
    {id:'x-oiseau-machine',restTime:60,name:'Oiseau machine',reps:'12-15',format:'3×12-15 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/oiseau-machine.webp',
        muscles:{ main:['Deltoïdes postérieurs'], secondary:['Rhomboïdes', 'Trapèzes moyens'] },
        execution:[
          'Assis face au dossier de la machine, **poitrine contre le coussin**, bras tendus devant à hauteur d\'épaules.',
          'Prise pronation ou neutre, **coudes légèrement fléchis**.',
          'Ouvre les bras vers l\'arrière **en arc de cercle** : **le mouvement part de l\'épaule**. Serre légèrement les omoplates en fin de mouvement.',
          '**Reviens lentement**. **Charge légère**, mouvement propre.',
        ],
        erreurs:[
          '**Hausser les épaules** : souvent le signe que c\'est trop lourd.',
          '**Avancer la tête**.',
          'Tirer **avec les omoplates seulement**, sans ouvrir les bras.',
        ],
        interet:'Isole **l\'arrière des épaules**, souvent en retard, sans avoir à te stabiliser. **Bon remplaçant du face pull** si la poulie est prise.'
      }},
      {id:'a5',restTime:60,name:'Élévations latérales',format:'4×12-15 · dernière à fond',sets:4,
        info:{
          gif:'gifs/elevations-laterales-halteres.webp',
          muscles:{ main:['Deltoïdes latéraux'], secondary:['Trapèzes supérieurs', 'Deltoïdes antérieurs'] },
          execution:[
            'Debout, pieds largeur de bassin, genoux souples, **buste légèrement penché** vers l\'avant (~10-15°).',
            'Haltères le long du corps, **coudes légèrement fléchis et fixes**.',
            'Monte les bras sur les côtés jusqu\'à ce que **les coudes arrivent à l\'horizontale**. **Les coudes mènent**, les mains restent sous les coudes (comme pour verser une carafe).',
            'Courte pause en haut, puis **redescends lentement (2 s)**. Pour garder la tension, **ne repose pas les haltères** contre les cuisses.',
          ],
          erreurs:[
            'Charger trop lourd et monter avec un coup de reins.',
            '**Hausser les épaules** : ce sont les trapèzes qui travaillent alors.',
            'Monter les mains **plus haut que les coudes**.',
          ],
          interet:'Isolation du deltoïde latéral, celui qui donne **la largeur d\'épaules** et que les développés travaillent peu. En 12-15 répétitions, lent et propre : ce muscle répond **au volume et à la technique**, pas à la charge.'
        }},
    {id:'x-curl-poulie',restTime:60,name:'Curl poulie',reps:'10-12',format:'3×10-12 · RIR 0-1',sets:3,
      info:{
        gif:'gifs/curl-poulie-basse.webp',
        muscles:{ main:['Biceps'], secondary:['Brachial', 'Avant-bras'] },
        execution:[
          'Debout **face à la poulie basse**, pieds largeur d\'épaules, barre droite ou EZ en supination, à largeur d\'épaules.',
          '**Coudes collés au corps** : seul l\'avant-bras bouge.',
          'Monte la barre près des épaules, **pause en contraction**.',
          '**Redescends lentement** jusqu\'aux bras tendus, **sans te reposer en bas** : la poulie garde la tension.',
        ],
        erreurs:[
          '**Coudes qui avancent** ou s\'écartent.',
          '**Élan du buste**.',
          'Amplitude partielle. Dans les trois cas : **baisse la charge**.',
        ],
        interet:'La poulie garde une **tension sur tout le mouvement**, même en bas, là où la barre libre n\'en donne presque pas. Isolation stricte qui permet de progresser en charge **sans tricher**. Bon remplaçant du curl EZ.'
      }},
    {id:'x-legcurl',restTime:90,name:'Leg curl',reps:'10-12',format:'3×10-12 · RIR 1-2',sets:3,
      info:{
        gif:'gifs/leg-curl-assis.webp',
        muscles:{ main:['Ischio-jambiers'], secondary:['Mollets'] },
        execution:[
          'Règle la machine : **genoux alignés avec l\'axe de rotation**, dos calé, boudin du bas juste au-dessus des chevilles, boudin du haut sur les cuisses.',
          '**Tiens les poignées** pour rester collé au siège.',
          'Ramène les talons sous le siège en soufflant, **le plus loin possible, tiens 1 seconde**.',
          '**Remonte lentement (2 secondes)**, sans laisser la charge retomber.',
        ],
        erreurs:[
          '**Charger trop** : si les mollets font le travail ou si le buste bouge, baisse la charge.',
          '**Amplitude incomplète**.',
          '**Mouvement saccadé**.',
        ],
        interet:'Isole **l\'arrière des cuisses**, souvent faible chez les cyclistes. Il équilibre le travail des quadriceps à la presse et **protège les genoux**.'
      }},
    ]
  }
];
