/**
 * Local static data hooks replacing previous Sanity CMS queries.
 * Returns null in Phase 1 for 3D scene components that already supply static data,
 * allowing RoomWarmup and SceneContext to proceed immediately with zero network fetches.
 */

export const isSanityConfigured = false;

export function loadSanityData() {
    return Promise.resolve({
        loaded: true,
        projects: null,
        content: null,
        awards: null,
    });
}

export function isSanityDataLoaded() {
    return true;
}

export function useGalleryProjects() {
    return null;
}

export function useStudioContent() {
    return null;
}

export function useAwards() {
    return null;
}
