export const ebookContent = `
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Les 10 Concepts IA que tout Développeur doit connaître</title>
    <style>
        body {
            font-family: 'Georgia', serif;
            line-height: 1.8;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
            color: #333;
            background-color: #f9f9f9;
        }
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 40px;
            border-radius: 10px;
            text-align: center;
            margin-bottom: 30px;
        }
        h1 {
            margin: 0;
            font-size: 2.5em;
        }
        .subtitle {
            font-size: 1.2em;
            opacity: 0.9;
            margin-top: 10px;
        }
        h2 {
            color: #667eea;
            border-bottom: 3px solid #667eea;
            padding-bottom: 10px;
            margin-top: 40px;
        }
        .concept {
            background: white;
            padding: 25px;
            margin: 20px 0;
            border-radius: 8px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .concept-number {
            background: #667eea;
            color: white;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            margin-right: 15px;
        }
        .highlight {
            background-color: #fff3cd;
            padding: 2px 6px;
            border-radius: 3px;
        }
        code {
            background-color: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: 'Courier New', monospace;
            color: #d63384;
        }
        .footer {
            text-align: center;
            margin-top: 50px;
            padding: 30px;
            background: #333;
            color: white;
            border-radius: 10px;
        }
        .cta-box {
            background: #667eea;
            color: white;
            padding: 30px;
            border-radius: 10px;
            text-align: center;
            margin: 40px 0;
        }
        .cta-box a {
            color: white;
            text-decoration: none;
            font-weight: bold;
            border: 2px solid white;
            padding: 12px 30px;
            border-radius: 5px;
            display: inline-block;
            margin-top: 15px;
            transition: all 0.3s;
        }
        .cta-box a:hover {
            background: white;
            color: #667eea;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Les 10 Concepts IA</h1>
        <p class="subtitle">que tout Développeur doit connaître</p>
        <p style="margin-top: 20px; font-size: 0.9em;">Un guide pratique pour intégrer l'IA dans vos projets</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">1</span> Machine Learning vs Deep Learning</h2>
        <p>
            Le <span class="highlight">Machine Learning (ML)</span> est une approche où les algorithmes apprennent des patterns à partir de données.
            Le <span class="highlight">Deep Learning</span> est une sous-catégorie du ML qui utilise des réseaux de neurones profonds.
        </p>
        <p><strong>En pratique :</strong> Utilisez le ML classique pour des problèmes simples avec peu de données (régression, classification basique).
        Optez pour le Deep Learning quand vous avez beaucoup de données et des problèmes complexes (reconnaissance d'images, NLP).</p>
        <p><strong>Frameworks populaires :</strong> <code>scikit-learn</code> pour ML, <code>TensorFlow</code> et <code>PyTorch</code> pour Deep Learning.</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">2</span> Natural Language Processing (NLP)</h2>
        <p>
            Le NLP permet aux machines de comprendre et générer du langage humain. C'est la technologie derrière ChatGPT, les traducteurs automatiques, et les assistants vocaux.
        </p>
        <p><strong>Cas d'usage courants :</strong></p>
        <ul>
            <li>Analyse de sentiment (avis clients, réseaux sociaux)</li>
            <li>Chatbots et assistants virtuels</li>
            <li>Résumé automatique de textes</li>
            <li>Traduction automatique</li>
        </ul>
        <p><strong>APIs à connaître :</strong> OpenAI GPT, Anthropic Claude, Google PaLM, Hugging Face Transformers</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">3</span> Computer Vision</h2>
        <p>
            La vision par ordinateur permet aux machines de "voir" et interpréter les images et vidéos. C'est essentiel pour la reconnaissance faciale,
            la détection d'objets, et les voitures autonomes.
        </p>
        <p><strong>Applications pratiques :</strong></p>
        <ul>
            <li>Détection d'objets dans des images</li>
            <li>Classification d'images (identifier des produits, maladies, etc.)</li>
            <li>OCR (reconnaissance de texte dans des images)</li>
            <li>Segmentation d'images</li>
        </ul>
        <p><strong>Outils recommandés :</strong> <code>OpenCV</code>, <code>YOLO</code>, <code>TensorFlow Object Detection API</code></p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">4</span> Réseaux de Neurones (Neural Networks)</h2>
        <p>
            Les réseaux de neurones sont inspirés du cerveau humain. Ils contiennent des couches de "neurones" artificiels qui traitent l'information.
        </p>
        <p><strong>Types principaux :</strong></p>
        <ul>
            <li><strong>CNN (Convolutional Neural Networks) :</strong> Excellents pour les images</li>
            <li><strong>RNN (Recurrent Neural Networks) :</strong> Parfaits pour les séquences (texte, temps)</li>
            <li><strong>Transformers :</strong> État de l'art pour le NLP (base de GPT, BERT)</li>
        </ul>
        <p><strong>Conseil pratique :</strong> Commencez avec des modèles pré-entraînés avant de créer les vôtres from scratch.</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">5</span> Transfer Learning</h2>
        <p>
            Le Transfer Learning consiste à utiliser un modèle déjà entraîné sur une tâche et à l'adapter pour une nouvelle tâche similaire.
            C'est <span class="highlight">un énorme gain de temps et de ressources</span>.
        </p>
        <p><strong>Exemple concret :</strong> Au lieu d'entraîner un modèle de reconnaissance d'images from scratch (des semaines sur GPU),
        vous pouvez utiliser un modèle comme ResNet ou VGG pré-entraîné sur ImageNet et le fine-tuner sur vos données (quelques heures).</p>
        <p><strong>Plateformes :</strong> Hugging Face Model Hub, TensorFlow Hub, PyTorch Hub</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">6</span> Embeddings et Vectorisation</h2>
        <p>
            Les embeddings transforment des données (mots, phrases, images) en vecteurs numériques qui capturent leur signification sémantique.
        </p>
        <p><strong>Pourquoi c'est important :</strong> Les embeddings permettent aux machines de comprendre que "chien" et "canin" sont similaires,
        même si les mots sont différents.</p>
        <p><strong>Applications :</strong></p>
        <ul>
            <li>Recherche sémantique (moteurs de recherche intelligents)</li>
            <li>Systèmes de recommandation</li>
            <li>Détection de similarité</li>
            <li>Clustering de documents</li>
        </ul>
        <p><strong>Technologies :</strong> <code>Word2Vec</code>, <code>BERT embeddings</code>, <code>OpenAI embeddings</code></p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">7</span> Retrieval Augmented Generation (RAG)</h2>
        <p>
            RAG combine la recherche d'informations avec la génération de texte. Le système cherche d'abord des infos pertinentes dans une base de connaissances,
            puis utilise un LLM pour générer une réponse basée sur ces infos.
        </p>
        <p><strong>Avantages :</strong></p>
        <ul>
            <li>Réponses basées sur vos propres données</li>
            <li>Réduction des hallucinations des LLMs</li>
            <li>Citations et sources traçables</li>
            <li>Pas besoin de fine-tuner le modèle</li>
        </ul>
        <p><strong>Stack technique typique :</strong> Vector database (Pinecone, Weaviate, ChromaDB) + LLM (OpenAI, Claude) + Framework (LangChain, LlamaIndex)</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">8</span> Fine-tuning vs Prompt Engineering</h2>
        <p>
            Deux approches pour adapter un modèle IA à vos besoins spécifiques :
        </p>
        <p><strong>Prompt Engineering :</strong> Optimiser les instructions données au modèle sans le modifier. Rapide, flexible, peu coûteux.</p>
        <p><strong>Fine-tuning :</strong> Ré-entraîner le modèle sur vos données spécifiques. Plus coûteux mais performances optimales pour des tâches très spécialisées.</p>
        <p><strong>Règle d'or :</strong> Commencez toujours par le prompt engineering. Ne passez au fine-tuning que si vraiment nécessaire.</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">9</span> MLOps et Déploiement</h2>
        <p>
            MLOps (Machine Learning Operations) applique les principes DevOps au Machine Learning : versioning, tests, monitoring, déploiement continu.
        </p>
        <p><strong>Bonnes pratiques essentielles :</strong></p>
        <ul>
            <li><strong>Versioning :</strong> Trackez vos modèles, données et code (DVC, MLflow)</li>
            <li><strong>Monitoring :</strong> Surveillez la performance en production (drift detection)</li>
            <li><strong>A/B Testing :</strong> Testez de nouveaux modèles sur un sous-ensemble d'utilisateurs</li>
            <li><strong>Scalabilité :</strong> Utilisez des conteneurs (Docker) et orchestration (Kubernetes)</li>
        </ul>
        <p><strong>Plateformes :</strong> AWS SageMaker, Google Vertex AI, Azure ML, Hugging Face Inference API</p>
    </div>

    <div class="concept">
        <h2><span class="concept-number">10</span> Éthique et Biais en IA</h2>
        <p>
            L'IA peut perpétuer ou amplifier des biais présents dans les données d'entraînement. En tant que développeur,
            vous avez la <span class="highlight">responsabilité</span> de créer des systèmes justes et éthiques.
        </p>
        <p><strong>Points de vigilance :</strong></p>
        <ul>
            <li><strong>Biais dans les données :</strong> Assurez-vous que vos datasets sont représentatifs et diversifiés</li>
            <li><strong>Transparence :</strong> Expliquez comment vos modèles prennent des décisions (Explainable AI)</li>
            <li><strong>Privacy :</strong> Protégez les données personnelles (RGPD, differential privacy)</li>
            <li><strong>Fairness :</strong> Testez vos modèles sur différents groupes démographiques</li>
        </ul>
        <p><strong>Outils :</strong> <code>Fairlearn</code>, <code>AI Fairness 360</code>, <code>What-If Tool</code></p>
    </div>

    <div class="cta-box">
        <h2 style="color: white; border: none; margin-top: 0;">Prêt à passer à l'action ?</h2>
        <p style="font-size: 1.1em;">
            Vous avez maintenant les bases essentielles de l'IA pour développeurs.
            Mais ce n'est que le début de votre voyage !
        </p>
        <p style="font-size: 1.1em;">
            Notre formation complète vous guide pas à pas pour maîtriser ces concepts et construire
            des applications IA réelles, prêtes pour la production.
        </p>
        <a href="#">Découvrir la Formation Complète →</a>
    </div>

    <div class="concept">
        <h2>Bonus : Vos Prochaines Étapes</h2>
        <p><strong>1. Choisissez un projet personnel :</strong> La meilleure façon d'apprendre est de pratiquer. Commencez petit (un chatbot simple, un classifieur d'images).</p>
        <p><strong>2. Explorez les APIs d'IA :</strong> Avant de construire from scratch, essayez OpenAI, Anthropic, ou Hugging Face APIs.</p>
        <p><strong>3. Rejoignez la communauté :</strong> Kaggle pour les compétitions, GitHub pour les projets open-source, Twitter/LinkedIn pour suivre les experts.</p>
        <p><strong>4. Restez à jour :</strong> L'IA évolue rapidement. Suivez des newsletters (The Batch, TLDR AI), podcasts (Lex Fridman, TWiML), et papers (arXiv).</p>
        <p><strong>5. Pratiquez l'éthique :</strong> Intégrez les considérations éthiques dès le début de vos projets, pas comme une réflexion après coup.</p>
    </div>

    <div class="footer">
        <h3 style="margin-top: 0;">Formation IA pour Développeurs</h3>
        <p>Transformez votre carrière avec l'Intelligence Artificielle</p>
        <p style="font-size: 0.9em; opacity: 0.8; margin-top: 20px;">
            © 2025 - Tous droits réservés
        </p>
    </div>
</body>
</html>
`
