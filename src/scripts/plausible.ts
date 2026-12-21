// The layout installs the queue and sanitizes URLs for every request.
export function sendGoal(name: string, props: Record<string, string>, interactive = true) {
  const analytics = (window as Window & {
    plausible?: (event: string, options: { props: Record<string, string>; interactive: boolean }) => void;
  }).plausible;
  analytics?.(name, { props, interactive });
}
