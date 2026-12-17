import type { ProductsMessages } from '../../types';

export const productsText: ProductsMessages = {
  nodupe: {
    category: 'Nettoyeur de fichiers en double',
    platform: 'Application de bureau Windows',
    seoTitle: 'NoDupe : nettoyeur de fichiers en double pour Windows',
    seoDescription:
      'NoDupe trouve les fichiers en double et similaires sous Windows, fusionne les dossiers selon un plan que vous vérifiez d’abord, et nettoie avec Corbeille et filet d’annulation. Essai gratuit.',
    headline: 'Trouvez les fichiers en double sans transformer le nettoyage en devinette.',
    shortPitch:
      'NoDupe trouve les doublons exacts, les fichiers similaires et les photos retouchées, puis vous aide à nettoyer ou à fusionner des dossiers selon un plan que vous vérifiez d’abord.',
    moat: {
      title: 'Trouver les doublons, comparer les fichiers similaires, nettoyer après vérification.',
      detail:
        'NoDupe est conçu pour ceux qui ont besoin de plus qu’une liste de noms de fichiers identiques. Il trouve les doublons octet pour octet, repère les médias et documents similaires, explique pourquoi un fichier est recommandé à conserver et garde les décisions de nettoyage vérifiables.',
      proofLabel: 'Détection exacte, similaire et approfondie',
    },
    metrics: [
      { label: 'Modes de détection', value: 'Exact, Similaire, Approfondi' },
      { label: 'Idéal pour', value: 'Photos, médias, documents, sauvegardes' },
      { label: 'Modèle de nettoyage', value: 'Vérifier d’abord, restaurer si besoin' },
    ],
    highlights: [
      'Trouver rapidement les doublons octet pour octet avec le mode Exact, puis aller plus loin avec Similaire et Approfondi',
      'Repérer les photos similaires et retouchées, l’audio et la vidéo réencodés, et les documents au contenu identique',
      'Fusionner des sauvegardes en désordre dans une seule bibliothèque avec Consolider les dossiers et un plan vérifié d’abord',
      'Consulter les aperçus, les détails des fichiers et les recommandations de conservation expliquées avant le nettoyage',
      'Nettoyer photos, vidéos, musique, documents, archives ZIP, fichiers inutiles et dossiers vides',
      'Nettoyer plus sûrement grâce à la Corbeille, à Guaranteed Undo en option, à l’historique et aux journaux d’audit',
    ],
    workflow: [
      {
        title: 'Choisir la profondeur d’analyse',
        detail:
          'Utilisez Exact pour la vérification de doublons la plus rapide, Similaire pour les photos, l’audio et les documents, ou Approfondi quand la bibliothèque demande l’analyse la plus minutieuse.',
      },
      {
        title: 'Examiner les résultats',
        detail:
          'NoDupe regroupe les doublons et les fichiers similaires, affiche des aperçus, explique la méthode de détection et recommande ce qu’il faut conserver.',
      },
      {
        title: 'Nettoyer avec un filet de sécurité',
        detail:
          'Les fichiers vont dans la Corbeille par défaut, Guaranteed Undo est disponible en option pour les nettoyages plus risqués, et vous pouvez consulter l’historique plus tard.',
      },
    ],
    proof: [
      'Le mode Exact compare les fichiers en entier pour identifier ceux qui sont réellement identiques.',
      'Le mode Similaire ajoute la comparaison visuelle d’images, d’audio et du contenu des documents pour les fichiers dont le format, la taille ou l’encodage ont changé.',
      'Le mode Approfondi ajoute la similarité d’images vidéo, la détection de documents modifiés, les photos pivotées, retournées, recadrées ou redressées, une vérification plus souple des quasi-doublons et un examen de qualité des photos en option.',
      'Les photos modifiées sont signalées comme pivotées, retournées, recadrées, inclinées ou élargies, et ne sont jamais sélectionnées automatiquement pour suppression.',
      'Les recommandations de conservation sont expliquées par des raisons précises : meilleure résolution, nom de fichier plus propre, fichier plus volumineux, date plus ancienne ou ordre des chemins.',
      'Le nettoyage passe par la Corbeille par défaut, avec Guaranteed Undo basé sur VSS en option, historique conservé, diagnostics de plantage et journaux d’actions locaux.',
      'L’usage professionnel peut inclure des journaux d’audit exportables des suppressions et restaurations.',
    ],
    audience: [
      'Particuliers qui regroupent d’anciens disques et des imports de téléphone',
      'Créateurs qui nettoient des bibliothèques de photos, de vidéos et d’audio',
      'Petites équipes qui ont besoin d’un nettoyage vérifiable et d’exports d’audit',
    ],
    page: {
      eyebrow: 'NoDupe pour un nettoyage de fichiers plus sûr',
      promise:
        'NoDupe est avant tout un nettoyeur de doublons. Il offre aussi une manière plus approfondie d’explorer les photos similaires, les médias réencodés, les documents modifiés, les archives et les dossiers de sauvegarde quand la correspondance exacte ne suffit pas.',
      marketTitle:
        'Le nettoyage des doublons commence par les correspondances exactes, mais les vraies bibliothèques de fichiers sont plus désordonnées.',
      marketCopy:
        'On a rarement un seul dossier bien rangé avec des copies évidentes. On a d’anciens disques, des imports de téléphone, des albums exportés, des documents renommés, des vidéos réencodées, des archives ZIP et des dossiers de sauvegarde à l’historique incertain. NoDupe s’occupe d’abord du travail classique de nettoyage des doublons, puis offre des outils de vérification plus puissants pour les fichiers qui demandent plus de jugement.',
      advantageTitle: 'NoDupe est conçu pour mieux trouver et mieux conserver.',
      advantageCopy:
        'Les modes Exact, Similaire et Approfondi partagent le même pipeline d’analyse et les mêmes caches : on peut donc démarrer vite et aller plus loin au besoin. L’application explique ce qu’elle a trouvé, pourquoi elle recommande de conserver un fichier et où l’analyse a été limitée par le format de fichier ou la machine.',
      individualUse: {
        title: 'Pour le nettoyage de votre stockage personnel',
        intro:
          'NoDupe aide à faire le ménage dans les fichiers du quotidien sans perdre les photos, vidéos, musiques, documents et sauvegardes auxquels vous tenez.',
        points: [
          'Trouver les téléchargements en double exacts, les dossiers copiés et les fichiers multimédias répétés.',
          'Repérer les photos ou documents similaires qui ne sont pas identiques octet pour octet.',
          'Prévisualiser les fichiers, comparer les détails et choisir ce qu’il faut conserver avant le nettoyage.',
        ],
      },
      businessUse: {
        title: 'Pour les bibliothèques de fichiers d’entreprise',
        intro:
          'NoDupe donne aux équipes une manière plus maîtrisée de passer en revue les dossiers de projet, les remises aux clients, les lecteurs partagés, les archives et les sauvegardes répétées.',
        points: [
          'Utiliser Consolider les dossiers pour fusionner une bibliothèque vers une destination unique, avec un plan à vérifier avant toute copie ou suppression.',
          'Voir ce qui est déjà sûr, ce qui doit être copié et ce qui demande une décision avant d’agir.',
          'S’appuyer sur l’historique local, les chemins de récupération et les exports d’audit quand le nettoyage doit laisser une trace.',
        ],
      },
      comparison: [
        {
          title: 'Commence par un vrai nettoyage de doublons',
          detail:
            'Le mode Exact est conçu pour la mission principale : trouver les fichiers réellement identiques et aider à supprimer les copies superflues.',
        },
        {
          title: 'Va plus loin quand l’exact ne suffit pas',
          detail:
            'Le mode Similaire aide avec les images redimensionnées, l’audio réencodé et les documents au même contenu. Approfondi ajoute les correspondances d’images vidéo, les versions modifiées de documents et les photos pivotées, retournées ou recadrées.',
        },
        {
          title: 'Fait de la sécurité une partie du produit',
          detail:
            'NoDupe associe la détection à des aperçus, des raisons de conserver, des flux protégés, un nettoyage via la Corbeille, Guaranteed Undo en option et des enregistrements adaptés à l’audit.',
        },
      ],
      coverage: [
        {
          title: 'Fichiers en double exacts',
          detail:
            'Détection rapide des doublons à partir de la taille des fichiers, de vérifications partielles et d’empreintes de fichiers entiers.',
        },
        {
          title: 'Photos et médias similaires',
          detail:
            'Le mode Similaire vérifie les images et l’audio qui ont pu être redimensionnés, renommés ou réencodés. Approfondi ajoute les clips vidéo et les photos pivotées, retournées, recadrées ou redressées.',
        },
        {
          title: 'Documents et révisions',
          detail:
            'Comparaison du contenu des documents dans les PDF, fichiers Office et formats texte, avec analyse plus poussée des versions modifiées.',
        },
        {
          title: 'Archives, fichiers inutiles et flux de travail',
          detail:
            'Analyse des doublons dans les ZIP, nettoyage des fichiers inutiles et des dossiers vides, clic droit dans l’Explorateur, analyses planifiées, dossiers synchronisés dans le cloud et Consolider les dossiers.',
        },
      ],
      scanModes: {
        title: 'Trois façons d’examiner le même désordre de fichiers',
        intro:
          'NoDupe commence par le travail classique de nettoyage des doublons, puis ne va plus loin que lorsque les fichiers méritent un examen plus poussé.',
        modes: [
          {
            name: 'Exact',
            label: 'Nettoyage rapide des doublons',
            detail:
              'Trouvez les fichiers réellement identiques. Idéal pour les téléchargements, les dossiers copiés, les exports répétés et le gaspillage de stockage évident.',
          },
          {
            name: 'Similaire',
            label: 'Examen courant des quasi-correspondances',
            detail:
              'Explorez les photos similaires, les documents au même contenu et l’audio réencodé lorsque le fichier a changé mais que le contenu peut rester le même.',
          },
          {
            name: 'Approfondi',
            label: 'Analyse exploratoire',
            detail:
              'Allez plus loin avec la similarité d’images vidéo, les versions modifiées de documents et les photos pivotées, retournées ou recadrées. L’examen de qualité des photos en option aide à choisir la meilleure photo à conserver.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Pour commencer',
        title: 'Essayez gratuitement, puis choisissez une licence',
        copy:
          'NoDupe commence par un essai gratuit qui inclut des analyses dans tous les modes. Pour continuer à analyser, achetez une licence sur technowizsolutions.com. La version du Microsoft Store s’installe gratuitement, et la licence permet de continuer après l’essai.',
        points: [
          'L’essai comprend cinq analyses Exact, trois Similaire et une Approfondi. La première analyse demande une seule fois votre nom et votre adresse e-mail, et cette étape nécessite une connexion Internet.',
          'Une licence Individuelle est pour une personne. Une licence Entreprise est pour une organisation et ajoute un journal d’audit exportable des suppressions et restaurations.',
          'Une fois la clé de licence activée, NoDupe fonctionne hors ligne. L’application est disponible en anglais, allemand, français, espagnol, italien, japonais et coréen.',
        ],
      },
      heroSlides: [
        {
          eyebrow: 'Nettoyeur de doublons NoDupe',
          headline: 'Trouvez les fichiers en double sans deviner.',
          copy:
            'Commencez par la mission principale : trouver les vrais doublons dans les dossiers, disques, photos, vidéos, musiques, documents, archives et sauvegardes.',
        },
        {
          eyebrow: 'Similarité et analyse approfondie',
          headline: 'Trouvez les fichiers similaires, modifiés et réencodés.',
          copy:
            'Utilisez les modes Similaire et Approfondi pour explorer les quasi-doublons de photos, l’audio ou la vidéo réencodés, les documents au même contenu, les révisions et les indices de qualité avant de décider ce qu’il faut conserver.',
        },
      ],
      finalTitle: 'Prêt à transformer le désordre de fichiers en bibliothèque de confiance ?',
      finalCopy:
        'Utilisez NoDupe quand le nettoyage des doublons demande une détection solide, une vérification claire et une récupération pratique.',
    },
  },
  pinchpdf: {
    category: 'Optimiseur de PDF local',
    platform: 'Application de bureau Windows',
    seoTitle: 'PinchPDF : optimiseur de PDF local pour Windows',
    seoDescription:
      'PinchPDF réduit vos PDF sur votre propre PC Windows, affiche chaque page côte à côte avant l’enregistrement et peut viser la taille de fichier de votre choix. Essai gratuit.',
    headline: 'Réduisez vos PDF sans les téléverser ni deviner les réglages.',
    shortPitch:
      'PinchPDF garde vos documents sur votre ordinateur, montre ce qui alourdit un PDF et vous laisse comparer le résultat page par page avant d’enregistrer. Il peut aussi viser la taille de fichier de votre choix.',
    moat: {
      title: 'Des fichiers plus légers avec une étape de vérification avant l’enregistrement.',
      detail:
        'PinchPDF aide à réduire la taille des fichiers tout en vous laissant le contrôle de la confidentialité, de la qualité visuelle et du document final enregistré.',
      proofLabel: 'Compression locale avec aperçu d’abord',
    },
    metrics: [
      { label: 'Idéal pour', value: 'PDF privés et limites de téléversement' },
      { label: 'Modèle de vérification', value: 'Aperçu avant enregistrement' },
      { label: 'Contrôle de la taille', value: 'Smart, préréglage ou taille cible' },
    ],
    highlights: [
      'Compresser des PDF privés sur votre propre ordinateur, sans service de téléversement',
      'Comparer l’original et le résultat page par page, côte à côte, avant d’enregistrer',
      'Viser la taille de fichier de votre choix, par exemple moins de 2 Mo pour un e-mail ou un formulaire de téléversement',
      'Utiliser Pinch intelligent pour des choix image par image dans des documents mixtes',
      'Compresser de nombreux PDF à la fois, y compris des numérisations et des fichiers protégés par mot de passe',
      'Enregistrer à côté de l’original ou dans un dossier de votre choix, sans remplacer un fichier',
    ],
    workflow: [
      {
        title: 'Ouvrir le PDF en local',
        detail:
          'Déposez un PDF ou choisissez-en un dans le sélecteur de fichiers. Le document reste sur l’ordinateur.',
      },
      {
        title: 'Voir ce qui prend de la place',
        detail:
          'L’application montre ce qui alourdit le fichier, puis choisit une approche adaptée. Vous pouvez aussi choisir un mode ou une taille à viser.',
      },
      {
        title: 'Comparer, puis enregistrer',
        detail:
          'Examinez l’original et le résultat page par page, côte à côte. Enregistrez quand cela vous convient. Chaque essai est conservé : vous pouvez revenir à un essai précédent.',
      },
    ],
    proof: [
      'Conçu pour les utilisateurs qui ne peuvent pas traiter des documents privés comme des téléversements jetables.',
      'Montre pourquoi un fichier est volumineux, ce qu’il prévoit de faire et ce qu’il a fait, au lieu de se cacher derrière un préréglage opaque.',
      'Prend en charge le travail de bureau courant : traitement par lots et élément de clic droit dans l’Explorateur, ainsi qu’une ligne de commande pour les tâches répétitives avec une licence Entreprise.',
    ],
    audience: [
      'Professionnels qui préparent des documents pour des limites d’e-mail ou de téléversement',
      'Utilisateurs soucieux de leur confidentialité qui évitent le traitement de PDF dans le cloud',
      'Équipes qui ont des besoins répétés d’optimisation de PDF et de traitement par lots',
    ],
    page: {
      eyebrow: 'PinchPDF pour le travail documentaire privé',
      promise:
        'Pour ceux qui ont besoin de PDF plus légers mais ne peuvent pas téléverser leurs documents à la légère, PinchPDF garde le travail en local et place la vérification avant l’enregistrement.',
      marketTitle:
        'Les compresseurs en ligne réduisent les PDF, mais leur fonctionnement demande souvent de faire confiance à une boîte noire.',
      marketCopy:
        'Les outils PDF courants misent sur téléverser, compresser, télécharger. Cela peut convenir à des fichiers jetables, mais convient mal aux documents privés, dossiers clients, rapports internes, fichiers signés ou travail de bureau répété.',
      advantageTitle: 'PinchPDF est conçu autour de la confiance dans la compression.',
      advantageCopy:
        'Le produit analyse le fichier en local, explique ce qui prend de la place, choisit une stratégie adaptée et vous laisse prévisualiser le résultat réel avant l’enregistrement. Il peut aussi viser une taille de votre choix et dire d’avance dans quelle mesure il peut l’atteindre. La promesse n’est pas seulement un PDF plus léger, mais le contrôle du compromis.',
      individualUse: {
        title: 'Pour les documents personnels',
        intro:
          'PinchPDF s’adresse à ceux qui doivent envoyer, téléverser, archiver ou partager des PDF sans confier d’abord des documents privés à un site web.',
        points: [
          'Faire passer un PDF sous la limite d’un e-mail ou d’un formulaire de téléversement, par exemple 2 Mo, avec Pinch ciblé.',
          'Garder les documents personnels sur l’ordinateur pendant la compression.',
          'Prévisualiser le résultat avant d’enregistrer par-dessus ou de partager un fichier plus léger.',
        ],
      },
      businessUse: {
        title: 'Pour le travail documentaire en entreprise',
        intro:
          'PinchPDF aide les équipes à traiter rapports, propositions, factures, documents numérisés, dossiers clients et lots de PDF récurrents avec un flux de bureau plus maîtrisé.',
        points: [
          'Éviter de téléverser des documents confidentiels vers des outils de compression dans le navigateur.',
          'Compresser de nombreux PDF à la fois, ou automatiser les tâches répétitives en ligne de commande avec une licence Entreprise.',
          'Vérifier la qualité avant d’envoyer les fichiers aux clients, à des portails ou à des systèmes internes.',
        ],
      },
      comparison: [
        {
          title: 'Local par conception',
          detail:
            'De nombreux compresseurs de PDF commencent par un téléversement. PinchPDF garde le travail principal sur le fichier sur la machine de l’utilisateur.',
        },
        {
          title: 'Aperçu avant enregistrement',
          detail:
            'Au lieu de demander de faire confiance au résultat, le produit rend visible le résultat avant et après.',
        },
        {
          title: 'Des choix de compression plus clairs',
          detail:
            'L’application explique ce qui prend de la place et ce qu’elle prévoit de faire. Vous pouvez utiliser Pinch intelligent, choisir un préréglage, régler finement la qualité ou demander une taille cible.',
        },
      ],
      coverage: [
        {
          title: 'PDF privés',
          detail:
            'Travailler avec des documents qui ne devraient pas être téléversés à la légère vers la page d’un compresseur tiers.',
        },
        {
          title: 'Numérisations et fichiers riches en images',
          detail:
            'Réduire les numérisations et les fichiers riches en images, y compris les images CMJN, JPEG 2000, JBIG2 et fax, lorsque les images intégrées déterminent la taille. Le texte qui ne fait pas partie d’une image reste net.',
        },
        {
          title: 'Limites d’e-mail et de portail',
          detail:
            'Viser la taille qu’un formulaire, un e-mail ou un portail autorise avec Pinch ciblé, qui vous dit d’avance dans quelle mesure il peut l’atteindre.',
        },
        {
          title: 'Lots et tâches répétitives',
          detail:
            'Compresser de nombreux PDF à la fois, chacun analysé séparément. Une licence Entreprise ajoute une ligne de commande pour les tâches automatisées.',
        },
      ],
      scanModes: {
        eyebrow: 'Modes de compression',
        actionLabel: 'Comparer les modes de compression',
        title: 'Choisissez comment PinchPDF décide, ou indiquez la taille dont vous avez besoin',
        intro:
          'Commencez avec Pinch intelligent, définissez une taille cible ou choisissez l’intensité de compression. Chaque modification part de votre fichier d’origine : la qualité ne se dégrade donc pas au fil des essais.',
        modes: [
          {
            name: 'Pinch intelligent',
            label: 'Automatique, image par image',
            detail:
              'Les grandes photos sont réduites, les images déjà efficaces sont laissées telles quelles et tout cas incertain est traité avec ménagement. De bons résultats sans toucher à un réglage.',
          },
          {
            name: 'Pinch ciblé',
            label: 'Viser une taille de fichier',
            detail:
              'Choisissez une taille, par exemple 2 Mo. PinchPDF compresse en plusieurs passes jusqu’à ce que le fichier convienne, s’arrête quand une passe de plus ne serait pas rentable et vous dit d’avance dans quelle mesure il peut atteindre la cible.',
          },
          {
            name: 'Pinch qualité · Pinch équilibré · Pinch maximal',
            label: 'Trois niveaux clairs',
            detail:
              'Échangez taille contre netteté en trois niveaux, ou utilisez Pinch affiné pour régler vous-même la qualité JPEG et la résolution.',
          },
        ],
      },
      getStarted: {
        eyebrow: 'Pour commencer',
        title: 'Essayez gratuitement, puis choisissez une licence',
        copy:
          'PinchPDF commence par un essai gratuit. Pour continuer à l’utiliser, achetez une licence sur technowizsolutions.com. La version du Microsoft Store s’installe gratuitement, et la licence permet de continuer après l’essai.',
        points: [
          'L’essai commence à la première ouverture de l’application. Elle demande une seule fois votre nom et votre adresse e-mail, et cette étape nécessite une connexion Internet.',
          'Une compression gratuite est consommée quand vous enregistrez un résultat, pas quand vous compressez ou prévisualisez.',
          'Une licence Individuelle est pour une personne. Une licence Entreprise est pour une organisation et ajoute aussi la ligne de commande.',
          'Une fois la clé de licence activée, PinchPDF fonctionne hors ligne. L’application est disponible en anglais, allemand, français, espagnol, italien, japonais et coréen.',
        ],
      },
      finalTitle: 'Besoin de PDF plus légers sans renoncer au contrôle ?',
      finalCopy:
        'Utilisez PinchPDF quand la taille du fichier compte, mais que la confidentialité, la qualité et la vérification comptent aussi.',
    },
  },
};
