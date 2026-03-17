# Portfolio Web Developer - Gabon

Portfolio professionnel pour développeur web freelance ciblant les petites entreprises au Gabon.

## 🚀 Déploiement sur GitHub Pages

1. Créez un nouveau repository sur GitHub
2. Uploadez tous les fichiers de ce projet
3. Allez dans Settings > Pages
4. Sélectionnez la branche `main` comme source
5. Votre site sera disponible à `https://votre-username.github.io/nom-du-repo/`

## 📁 Structure des fichiers

```
portfolio/
├── index.html          # Page principale
├── js/
│   └── main.js        # JavaScript pour animations et interactions
├── assets/
│   └── images/        # Dossier pour les images des projets
└── README.md
```

## 🎨 Personnalisation

### Changer l'email de contact
Dans `index.html`, remplacez `contact@example.com` par votre email réel (ligne ~450 et dans le formulaire).

### Ajouter des images de projets
Placez vos images dans `assets/images/` et modifiez les sections projets dans `index.html` pour référencer vos images :
```html
<img src="assets/images/nom-image.jpg" alt="Description">
```

### Modifier le numéro WhatsApp
Le numéro actuel est `15142607145`. Pour le changer, recherchez `wa.me/15142607145` dans `index.html` et remplacez-le.

## ✨ Fonctionnalités

- ✅ Design moderne avec fond sombre et accent vert électrique
- ✅ Responsive mobile-first
- ✅ Animations au scroll (Intersection Observer)
- ✅ Bouton WhatsApp flottant
- ✅ Smooth scroll entre sections
- ✅ Formulaire de contact (mailto)
- ✅ Prêt pour GitHub Pages (chemins relatifs uniquement)

## 🛠️ Technologies

- HTML5
- Tailwind CSS (CDN)
- Vanilla JavaScript
- Google Fonts (Inter & Space Grotesk)

## 📝 Notes

- Le formulaire de contact utilise `mailto:` (pas de backend requis)
- Toutes les images de projets sont des placeholders SVG (remplacez-les par vos vraies images)
- Le site est entièrement statique et fonctionne sans serveur
