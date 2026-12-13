# Feature: Video Upload

**Created:** 2026-03-12

## What it does
Lets the user pick a video from their computer or phone using a large primary control, with optional drag-and-drop on desktop. Validates common video types before conversion starts.

## How it was implemented
`FileDropZone` (molecule) wraps a visually hidden file input and an accessible labeled button. Accepted MIME types and extensions live in `src/constants.ts`. Invalid selections surface an inline alert without clearing unrelated wizard state.

## How to edit
- Change allowed formats in `src/constants.ts`.
- Adjust button size/copy in `src/components/molecules/FileDropZone.tsx`.
- Wire additional side effects in `ConverterWizard` when `onFileChange` fires.
