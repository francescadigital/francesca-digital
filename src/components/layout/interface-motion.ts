export function permitsMotion() {
  return !matchMedia(
    "(prefers-reduced-motion: reduce), (forced-colors: active)",
  ).matches;
}

let lighting: ViewTransition | undefined;

export function stopLighting() {
  lighting?.skipTransition();
  lighting = undefined;
  delete document.documentElement.dataset.themeSnapshot;
}

export function trackLighting(transition: ViewTransition) {
  lighting = transition;
  function releaseSnapshot() {
    if (lighting === transition)
      delete document.documentElement.dataset.themeSnapshot;
  }
  // Both capture and cancellation restore normal hover transitions.
  void transition.ready.then(releaseSnapshot, releaseSnapshot);
  function finish() {
    releaseSnapshot();
    if (lighting === transition) lighting = undefined;
  }
  void transition.finished.then(finish, finish);
}
