# Feature: Wizard State Reducer (S3)

**Created:** 2026-03-13

## What it does
Centralizes conversion UI state as explicit steps: `upload` → `device` → `ready` → `converting` → `done` / `error`, making transitions predictable and testable.

## How it was implemented
`src/state/wizardReducer.ts` owns state + actions; `ConverterWizard` uses `useReducer`. `canStartConversion` gates the primary button.

## How to edit
Add actions/transitions in `wizardReducer.ts` and cover them in `tests/wizardReducer.test.ts`. Keep the organism thin—dispatch only.
