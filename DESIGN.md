---
name: akaMusti
description: Minimal dark personal profile index
colors:
  base: "#1e1e2e"
  surface: "#313244"
  text: "#cdd6f4"
  subtext: "#a6adc8"
  muted: "#9399b2"
  accent: "#cba6f7"
  border: "#38394e"
typography:
  identity:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "36px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  introduction:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "13px"
    lineHeight: 1.7
  profile-link:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  link-note:
    fontFamily: '"Manrope", sans-serif'
    fontSize: "12px"
    lineHeight: 1.6
rounded:
  profile-link: "10px"
  avatar: "50%"
spacing:
  link-inline: "14px"
  link-block: "12px"
  link-gap: "18px"
  profile-gap: "22px"
  profile-bottom: "36px"
components:
  profile-link:
    textColor: "{colors.text}"
    typography: "{typography.profile-link}"
    rounded: "{rounded.profile-link}"
    padding: "12px 14px"
  profile-link-hover:
    backgroundColor: "{colors.surface}"
  profile-link-focus:
    backgroundColor: "{colors.surface}"
  profile-link-active:
    backgroundColor: "{colors.surface}"
  profile-link-mobile:
    textColor: "{colors.text}"
    padding: "10px 14px"
  avatar:
    rounded: "{rounded.avatar}"
    width: "76px"
    height: "76px"
---

# Design System: akaMusti

## Overview
**Creative North Star: "The Quiet Profile Index"**

A quiet, compact profile index in dark Catppuccin Mocha. Identity and destination labels carry the page; color is restrained, and the original introduction remains a small supporting line.

The single column is flat and direct. A modest circular avatar anchors the name, with no poster treatment, promotional slogan, decorative ornament, or card grid.

**Key Characteristics:**
- One narrow column with seven equally weighted destinations.
- Locally hosted Manrope and restrained inline SVG marks.
- Mauve interaction cues over dark neutral surfaces.

## Colors
Cool dark neutrals keep the destinations readable; pale mauve marks interaction.

### Primary
- **Mauve** (`accent`): keyboard outline, hovered icons, focused external arrow, and selection background.

### Neutral
- **Mocha Base** (`base`): page background and selected-text foreground.
- **Surface** (`surface`): hover, focus, and pressed row background; scrollbar thumb.
- **Text** (`text`): name and destination labels.
- **Subtext** (`subtext`): introduction and platform marks.
- **Muted** (`muted`): external arrows and new-tab note.
- **Divider** (`border`): separators between rows.

**The Single Accent Rule.** Use mauve for interaction cues; all seven destinations retain the same neutral treatment.

## Typography
**Display / Body Fonts:** locally hosted variable Manrope, with `sans-serif` fallback. The Latin and Latin Extended WOFF2 subsets cover weights 400–800 with `font-display: swap` (license: `assets/fonts/OFL.txt`); only the observed roles below define the hierarchy.

### Hierarchy
- **Identity:** the `identity` role; 30px at widths up to 540px, then 28px at widths up to 360px. Keep its tight tracking.
- **Introduction:** the `introduction` role, regular inherited weight; 12px with a 6px top margin at widths up to 540px, otherwise a 10px top margin.
- **Destination:** the `profile-link` role; 15px at widths up to 540px.
- **New-tab note:** the `link-note` role, regular inherited weight and centered alignment.

## Layout
The page uses a single full-width column capped at 480px, centered with auto margins inside a flex body. The body has a minimum height of `100svh`, with `100vh` fallback. There is no card grid.

Desktop body insets are at least 48px vertically and 24px horizontally, each respecting its corresponding safe-area inset. The horizontal profile header uses a 76px avatar, 22px gap, and 36px separation from navigation. Link rows have a minimum height of 62px, 18px icon-to-label gap, and 12px by 14px padding. Negative 14px inline margins let the hover background extend beyond the aligned content column. The note follows navigation by 26px.

At `max-width: 540px`, body vertical insets become at least 32px; the avatar becomes 64px; profile gap and lower separation become 16px and 28px. Links have 54px minimum targets, 16px gap, and 10px vertical padding. Platform icons become 20px, and the note's top margin becomes 22px. At `max-width: 360px`, body insets become at least 24px vertically and 20px horizontally; the avatar becomes 56px and profile gap 14px. These are inclusive width breakpoints.

**The One Column Rule.** Keep identity and the destination list in one compact column, with the same row structure for every profile.

## Elevation & Depth
No shadows are used. Resting rows share the page background; interaction uses the existing surface color. Depth comes only from this tonal change and the thin separators.

## Shapes
The avatar is circular. Rows have a 10px radius that becomes visible through interaction backgrounds. Separators are 1px solid divider color between adjacent list items. Platform marks are authored inline SVG with 1.5-unit rounded strokes, normally 22px square; external arrows remain 18px square.

## Components
**Identity header — modest and immediate.** A circular photograph sits beside the name and small introduction. Preserve the source image's cover crop and responsive sizes. It has no interaction state.

**Profile navigation — flat destination rows.** Each anchor combines a platform SVG, text label, and right-aligned external arrow. The seven links share one appearance and open in a new tab with `noopener noreferrer`. The navigation has a Turkish accessible label. SVGs are hidden from assistive technology because the text names the destination.

Fine-pointer hover is gated by `(hover: hover) and (pointer: fine)`: surface background, mauve platform and external icons, and a 2px right / 2px upward external-arrow translation. Keyboard `:focus-visible` uses surface background and a 2px mauve outline offset by 3px; only the external arrow changes to mauve. `:active` uses the surface background. Background and external-arrow color/transform transitions use 140ms `ease-out`. Under `prefers-reduced-motion: reduce`, transitions and hover translation are removed while color and outline feedback remain. No disabled or error state exists.

**New-tab note — quiet clarification.** Centered muted text below navigation explains the destination behavior. It is static text, with no hover, focus, active, disabled, or error state.

## Do's and Don'ts
### Do:
- **Do** use the existing Catppuccin colors and local Manrope files.
- **Do** keep destination rows flat, with 1px dividers and 54px minimum targets at widths up to 540px.
- **Do** preserve visible keyboard focus, safe-area padding, and reduced-motion behavior.

### Don't:
- **Don't** add poster avatars, promotional slogans, bento cards, or ornamental sections.
- **Don't** assign competing brand colors to individual platforms.
- **Don't** replace SVG icons with text glyphs or remove the external-link cue.
