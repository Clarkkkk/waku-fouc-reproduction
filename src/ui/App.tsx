'use client'

// This dynamic import causes Vite to generate `__vite__mapDeps` entries
// that include the CSS emitted for `Dep.tsx` (and its dep.css).
//
// Bug: Waku's `__vite_rsc_assets_manifest.js` includes only direct CSS deps for client references,
// but not these transitive CSS deps from `__vite__mapDeps`, so SSR head won't preload them (FOUC).
import('./Dep')

export function App() {
    return (
        <div className="depBox">
            If you see me unstyled first (no background/border) and then styled a moment later, that
            is the FOUC.
        </div>
    )
}
