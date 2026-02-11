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
---

Please modify my existing training code to change only the epoch sampling and batching behavior. Do not refactor the project structure or add new evaluation, metrics, cross-validation, heatmap logic, or UI features. Do not redesign the model or data pipeline. Only change how training tiles are selected and how each epoch constructs batches. Integrate this directly into my current dataloader or training loop with minimal disruption.

My model trains on precomputed Virchow embeddings with binary tile labels (nerve vs non-nerve). Each tile belongs to a slide, and slides vary greatly in total tile count and number of nerves. Some slides contain zero positive tiles. To prevent large slides from dominating optimization, training must be strictly slide-balanced.

During every epoch, each training slide must contribute the same number of tiles. For each slide independently, randomly sample exactly 1,500 tiles per epoch.

Within each slide, aim for an approximate 1:4 positive-to-negative ratio. Use target counts of 300 positives and 1,200 negatives per slide, applied as a best-effort rule:
	•	If the slide has at least 300 positives, randomly sample 300 positives.
	•	If the slide has fewer than 300 positives but more than zero, use all available positives and oversample positives with replacement to reach 300.
	•	If the slide has zero positives, sample only negatives for that slide (1,500 negatives). Never attempt to sample positives when none exist.
	•	Sample negatives to fill the remaining quota, oversampling with replacement only if necessary.

Sampling must be repeated fresh at the start of every epoch so different tiles are seen over time.

After sampling from all slides, concatenate all sampled indices across slides, shuffle them globally, and form batches using the existing batching logic. Do not change anything about the forward pass, loss computation, backpropagation, optimizer steps, or model architecture.

Implement this efficiently by sampling indices in memory rather than duplicating data. The final result should minimally modify my current codebase and only introduce a slide-balanced sampler or equivalent logic inside the existing epoch loop.

My app already includes advanced settings that allow training parameters to be modified. Make this slide-balanced sampler the default behavior at startup. Set the default configuration values to: tiles_per_slide_per_epoch = 1500 and target_pos_per_slide = 300 (with the remainder negatives). These defaults should automatically apply when the user does not change advanced settings. Do not remove or redesign the advanced settings system. If users override these values, the sampler must respect those overrides. Only set these values as defaults and wire the sampler to read from the existing configuration source.


*Built as a creative supplement to demonstrate technical communication and systems thinking for the UofT MBiotech Digital Health Technologies application.*
