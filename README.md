# Silk & Steel: Chinese Classical Dance

A three-page website about Chinese classical dance, written from the perspective of a dancer with fifteen-plus years of training. Created by **Helen Li** as the final project for an NYU web design course (fall 2026).

The site introduces the art form to a general audience (its history, its core body-rhythm elements and its major schools), presents six landmark works, and tells my own story, from my first lessons in Beijing at age four to performing every semester with NYU Asian Fusion Dance.

## Pages

| Page | File | What it covers |
|---|---|---|
| Home | `index.html` | Hero, history of Chinese classical dance, why I dance it, the four core shenyun elements (tí, chén, chōng, kào), and four schools |
| Repertoire | `repertoire.html` | Three solos (*Danqing Fan Dance*, *The Ballad of Luofu*, *Rouged Lips*) and three dance dramas (*The Journey of a Legendary Landscape Painting*, *A Dream of Red Mansions*, *The Peony Pavilion*) with a filter |
| My Journey | `journey.html` | Stats, a timeline of my training and a photo gallery of my AFD performances and rehearsals |

## Getting Started

### View the site

- **Online:** https://i6.cims.nyu.edu/~ll5313/final/
- **Source code:** https://github.com/ll5313-spec/web-design-final-project
- **Locally:** download or unzip the project folder, then open `index.html` in Firefox, Safari or Chrome. Unzip the whole folder first; opening a file directly from inside the zip will not load the images or styles.

No build step or installation is needed. The site uses plain HTML, CSS and JavaScript. Fonts load from Google Fonts, so an internet connection is needed for the intended typography.

### Full feature list

- **Responsive, mobile-first layout** built with CSS Grid and Flexbox, with tablet (768 px) and desktop (1024 px) breakpoints
- **Shared sticky navigation** that collapses into an accessible menu button on phones
- **Full-screen hero** with a gradient overlay and vertical brush calligraphy (`writing-mode: vertical-rl`)
- **History section** with key dates in Chinese classical dance
- **"Why I dance it"** pull quote and reason cards, written in my own words
- **Interactive shenyun tabs** (tí · chén · chōng · kào) with keyboard support (arrow keys, Home, End)
- **Four school cards**: Shenyun, Han-Tang, Dunhuang and Kun dance
- **Repertoire filter** for All / Solo / Dance drama, with alternating image layouts on desktop
- **Timeline** of my training, drawn with CSS pseudo-elements
- **Photo gallery with lightbox**: captions, previous/next buttons, arrow keys, Esc to close
- **Scroll-reveal animations** with `IntersectionObserver`, disabled for reduced-motion users
- **Accessibility**: skip link, alt text, ARIA attributes, visible focus states
- **Design system** in CSS custom properties: rice paper, ink, vermilion, lavender and celadon; Cormorant Garamond, Source Sans 3, Noto Serif SC and Ma Shan Zheng

## Project structure

```
web-design-final-project/
├── index.html          Home
├── repertoire.html     Repertoire
├── journey.html        My Journey
├── css/
│   └── style.css       All styles, organized into numbered sections
├── js/
│   └── script.js       Menu, tabs, filter, lightbox, scroll reveal
├── README.md           This file
└── images/             Photos (resized for the web) and favicon
```

## Naming

The site is called **Silk & Steel** to echo the core idea of the dance, *gang rou bing ji* (strength and softness in balance). The training term *shenyun* (“body rhythm”) is used only as a dance term and always explained, to avoid confusion with unrelated organizations that use a similar name.

## Design choices

- **Color:** the palette comes from the photos and from Chinese painting: rice-paper off-white, ink black, the vermilion of a seal stamp, and the lavender of our purple fans, with celadon as an accent.
- **Typography:** an elegant serif (Cormorant Garamond) echoes the grace of the dance; a clean sans-serif (Source Sans 3) keeps long passages readable; Noto Serif SC sets the original Chinese titles, and Ma Shan Zheng adds decorative brush-style characters. All reading text is in English; Chinese characters appear only as visual accents next to their English names.
- **Layout:** generous white space, like the empty space in a Chinese landscape painting, with large photos and one idea per section.

## Credits

- Performance and rehearsal photos of NYU Asian Fusion Dance: my own.
- Other stage and production photos: used for non-commercial, educational purposes and credited on the page, with watermarks kept where present (© Liu Haidong / Dance China; Xianhua Release; China Oriental Performing Arts Group; Jiangsu Centre for the Performing Arts; Xinhua; Baijiahao).
- Facts about the repertoire were checked against Chinese news coverage (People's Daily, Xinhua, The Paper and others).
