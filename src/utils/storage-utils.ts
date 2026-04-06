export function createStorageKey(pageName: string, featureType: string) {
  return `app_${pageName}_${featureType}`;
}
