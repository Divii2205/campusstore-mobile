/**
 * Keeps the sign-in token fresh only while the app is on screen.
 *
 * On a phone the SDK cannot see when the app goes to the background, so the app tells it:
 *   app comes to the front  ->  start refreshing tokens
 *   app goes to the back    ->  stop refreshing tokens
 *
 * The dependencies are passed in, so this can be tested without a phone.
 * It returns a cleanup function that removes the listener and stops the refresh.
 */

type AppStateLike = {
  currentState: string | null | undefined;
  addEventListener: (type: 'change', listener: (state: string) => void) => { remove: () => void };
};

type AuthLike = {
  startAutoRefresh: () => Promise<void> | void;
  stopAutoRefresh: () => Promise<void> | void;
};

export function bindAutoRefresh(appState: AppStateLike, auth: AuthLike): () => void {
  const apply = (state: string) => {
    if (state === 'active') void auth.startAutoRefresh();
    else void auth.stopAutoRefresh();
  };

  // The app is on screen when this runs. Only a clear "background" or "inactive" stops the refresh.
  apply(appState.currentState ?? 'active');
  const subscription = appState.addEventListener('change', apply);

  return () => {
    subscription.remove();
    void auth.stopAutoRefresh();
  };
}
