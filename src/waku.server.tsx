import { fsRouter } from 'waku'
import adapter from 'waku/adapters/default'

// Minimal file-system router: src/pages/*
const router = fsRouter(import.meta.glob('./**/*.{tsx,ts}', { base: './pages' }))

export const getRouterConfigs = () => router.unstable_getRouterConfigs()

export default adapter(router)
