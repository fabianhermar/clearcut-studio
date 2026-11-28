## 📝 Summary

<!-- Briefly describe what this Pull Request changes and why. Link any related issue, e.g., Closes #123 -->

## 🏷️ Type of Change

- [ ] 🐛 **Bug fix** (non-breaking change fixing an issue)
- [ ] ✨ **New feature / Studio tool** (non-breaking change adding functionality)
- [ ] ⚡ **Performance / WASM optimization** (worker, memory, or codec improvement)
- [ ] 🎨 **UI / UX / Accessibility** (layout, theming, keyboard nav, ARIA)
- [ ] 📚 **Documentation / Governance** (README, guides, comments)
- [ ] 🔒 **Security hardening**

## 🛡️ ClearCut Architecture & Privacy Checklist

- [ ] **Zero-Upload Preserved:** Local tools introduce **zero** unsolicited external network requests for user files.
- [ ] **Memory Hygiene:** Temporary `Blob` / `URL.createObjectURL` instances and Web Workers are properly cleaned up on unmount.
- [ ] **Bilingual Parity (`EN` & `ES`):** All user-facing strings are updated in both `dictionaries/en.json` and `dictionaries/es.json` (and `lib/tools-catalog.ts` if applicable).
- [ ] **Cross-Origin Isolation Safe:** Compatible with `COOP: same-origin` and `COEP: require-corp` headers.

## 🧪 Verification

- [ ] `pnpm typecheck` passes with 0 errors
- [ ] `pnpm test:unit` passes
- [ ] `pnpm build` succeeds cleanly
- [ ] `pnpm test:e2e` passes (for UI/workflow changes)

## 📸 Screenshots / Screen Recordings *(Optional)*

<!-- Attach before/after screenshots or a short video for UI changes (Light & Dark mode appreciated!) -->
