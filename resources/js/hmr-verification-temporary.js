export const message = 'hot-reload-before';

if (import.meta.hot) {
    import.meta.hot.accept((module) => {
        document.body.dataset.hmrVerification = module.message;
    });
}
