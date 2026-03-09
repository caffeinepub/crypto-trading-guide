# Crypto Trading Guide

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- A step-by-step crypto trading guide website with all steps from beginner to advanced
- Each step has a title, description, key learning points, and an embedded free YouTube video
- Navigation between steps (prev/next, step indicator)
- Progress tracking (which steps the user has completed)
- A landing/hero section introducing the guide
- A sidebar or step list for quick navigation

### Modify
N/A

### Remove
N/A

## Implementation Plan

**Backend:**
- Store steps data: title, description, key points, YouTube video ID, category
- Track user progress (which steps are marked complete) using stable storage

**Frontend:**
- Hero section with title and intro text
- Step list sidebar (desktop) / accordion (mobile) showing all steps
- Main content area showing the current step: title, description, bullet key points, embedded YouTube video
- Progress bar showing overall completion
- Mark as Complete button per step
- Previous / Next navigation buttons
- All steps organized in phases: Getting Started, Understanding Markets, Executing Trades, Risk Management, Advanced Strategies
