# Finance Tracker LineWaves Integration TODO

## Phase 1: Core Visual Infrastructure
- [ ] Create VisualsContext with localStorage persistence for wave settings
- [ ] Implement LineWaves canvas component with requestAnimationFrame animation loop
- [ ] Add externalMouse prop support to LineWaves for mouse-reactive distortion
- [ ] Build GlobalLineWavesHost fixed background layer component
- [ ] Wire mouse event propagation from window to VisualsContext

## Phase 2: AnimatedString & Text Effects
- [ ] Implement AnimatedString component for character-by-character reveals
- [ ] Create useAnimatedText hook for animation logic
- [ ] Test AnimatedString on page headings

## Phase 3: Page Integration
- [ ] Migrate Dashboard page with wave overrides
- [ ] Migrate Portfolio page with wave overrides
- [ ] Migrate Transactions page with wave overrides
- [ ] Migrate Market Scanner (StockScanner) page with wave overrides
- [ ] Migrate Analysis page
- [ ] Migrate Currency page
- [ ] Migrate Home page
- [ ] Update App.tsx with all routes

## Phase 4: DashboardLayout & Navigation
- [ ] Set up DashboardLayout with sidebar navigation
- [ ] Link all pages in sidebar navigation
- [ ] Preserve dark finance-tracker theme across layout

## Phase 5: Settings Page & Backend Persistence
- [ ] Create Settings page with VisualsContext controls
- [ ] Add toggle for animations on/off
- [ ] Add color picker for wave color
- [ ] Add sliders for speed and line count
- [ ] Implement tRPC backend hooks for theme persistence
- [ ] Add user_visuals table to database schema
- [ ] Wire up Settings UI to tRPC mutations

## Phase 6: Testing & Optimization
- [ ] Test mouse interaction across all pages
- [ ] Verify localStorage persistence
- [ ] Test per-page wave overrides
- [ ] Verify tRPC theme persistence
- [ ] Performance optimization for canvas rendering
- [ ] Accessibility checks (reduced-motion support)

## Phase 7: Final Delivery
- [ ] Create checkpoint
- [ ] Verify all pages render correctly
- [ ] Test complete user flow
