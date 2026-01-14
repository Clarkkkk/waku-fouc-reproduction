import { App } from '../ui/App'

export default async function HomePage() {
    return (
        <main style={{ padding: 24, fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto' }}>
            <h1>Waku FOUC reproduction</h1>
            <p>
                The box below is SSR-rendered with class <code>.depBox</code>.
                <br />
                Its CSS is imported from a module that is <strong>dynamically imported</strong> by a
                client component.
                <br />
                On affected Waku versions, the CSS is not preloaded in SSR head, so you will see a
                flash of unstyled content.
            </p>
            <App />
        </main>
    )
}

export const getConfig = async () => ({ render: 'dynamic' }) as const
