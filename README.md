# BarrettOS — Interactive Candidate Evaluation Terminal

A terminal-style interactive web application designed as a supplementary portfolio piece for graduate program applications. Built for the **University of Toronto Master of Biotechnology (Digital Health Technologies)** program.

![Terminal UI](https://img.shields.io/badge/UI-Terminal%20Style-0891b2) ![HTML/CSS/JS](https://img.shields.io/badge/Stack-HTML%2FCSS%2FJS-e0e6ed) ![No Dependencies](https://img.shields.io/badge/Dependencies-None-059669)

---

## Overview

BarrettOS presents candidate qualifications through a fictional admissions operating system interface. The experience guides reviewers through a cinematic boot sequence before revealing a structured three-column evaluation view focused on:

- **Candidate Profile** — Key capabilities and constraints addressed
- **Applied Contexts** — Real-world experience across research, clinical, and industry settings  
- **Program Alignment** — Gap analysis and program fit assessment

The design emphasizes constraint-aware problem solving, systems-level thinking, and the ability to translate technical evidence into deployment-ready decisions.

---

## Features

- **Immersive Terminal Aesthetic** — Dark mode UI with CRT scanlines, typing animations, and system boot sequences
- **Multi-Stage Navigation** — Login → Candidate Selection → File Decryption → Boot Sequence → Evaluation View
- **Three-Column Panel Layout** — Click-to-load modules that fill the viewport height
- **Priority Highlights Mode** — Curated "best-of" summary with full archive access
- **Assessment Animation** — Particle visualization and compatibility scoring sequence
- **Fully Responsive** — Adapts from desktop to mobile layouts
- **Zero Dependencies** — Pure HTML, CSS, and vanilla JavaScript

---

## Quick Start

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/barrettos.git
   ```

2. Open `index.html` in any modern browser

3. Press any key to begin the authentication sequence

---

## File Structure

```
barrettos/
├── index.html          # Main application (single-file build)
├── README.md           # This file
└── assets/             # (Optional) Screenshots or additional resources
```

---

## Usage Flow

1. **Login Terminal** — Press any key to auto-fill credentials
2. **Candidate Records** — Select "CARLEY, BARRETT" from the list (other entries show ACCESS DENIED)
3. **File Decryption** — Watch the loading bar complete
4. **Boot Sequence** — System initialization with status messages
5. **Evaluation View** — Click column headers to load content:
   - `01 // CANDIDATE_PROFILE`
   - `02 // APPLIED_CONTEXTS`
   - `03 // PROGRAM_ALIGNMENT`
6. **Run Assessment** — Click to trigger the compatibility analysis animation
7. **Contact** — Final screen with contact information

---

## Display Modes

| Element | Description |
|---------|-------------|
| `PRIORITY HIGHLIGHTS` | Indicates curated summary view (shown in top bar) |
| `ARCHIVE // FULL CANDIDATE RECORD` | Access complete resume via footer button |
| `[LOAD] / [ACTIVE]` | Panel state indicators |

---

## Technical Notes

- **No build process required** — Single HTML file with embedded CSS and JavaScript
- **No external API calls** — All content is static
- **Canvas animations** — Particle system for assessment visualization
- **CSS Grid layout** — Three-column responsive panel system
- **Keyframe animations** — Fade-in, blink, and pulse effects

---

## Customization

To adapt this template for your own use:

1. Update candidate information in the HTML content sections
2. Modify the `studentRecords` array in JavaScript to change the candidate list
3. Adjust colors in the `:root` CSS variables
4. Replace contact information in the `#contact-layer` section

---

## Browser Support

Tested on:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## License

This project is provided for educational and portfolio demonstration purposes.

---

## Contact

**Barrett Carley**  
- Email: bcarley@uwo.ca  
- LinkedIn: [linkedin.com/in/barrettcarley](https://linkedin.com/in/barrettcarley)
- Amazing. Now I want to add a new tab that incorporates features of the 
others. This new tab is to be an area where I can perform my 5 five 
validation. I want the tab to be named Model Validation Station. Here I 
would like the folder feature from the Rare element detection tab. The 
workflow should be as follows; upload slides/folders.Present a slide viewer 
to edit/add/delete annotations on selected slide. Select which folds/folders
 are to be used for training and which are to be used for testing. Click a 
validate button which will prompt thumbnails which have auto selected 
backround, the user can choose to adjust areas where the backround is 
incorrectly identified. Once slides have backround correctly selected the 
user is prompted to begin the 5 fold validation. The validation should begin
 by embeddings slides if they havent been already. Embeddings are labeled 
based off annotations and fed into the neural network model structure as 
used in "Rare element detection" tab. Once the model has been trained, it 
should run on the selected fold for testing producing the heatmap as used in
 the "rare element detection" tab. The model that is trained should be 
commited to a file in the aplications code/folder and be 
accessible/selectibe in the other tabs (i.e I want it saved). The process 
should be able to be repeated with adjustments to which folds serve as 
training vs testing consistent with how a 5 fold validation is run, saving 
the model each time. There should be an option to view the testes slides and
 their heatmaps one at a time, These should be saved aswell.Finally,  Is it 
possible to export these heatmaps/slides into a format I can open in Qupath?
 Ask questions if you have any. 

---

*Built as a creative supplement to demonstrate technical communication and systems thinking for the UofT MBiotech Digital Health Technologies application.*
