const SAME_DAY_PACKAGE_IDS = new Set(["181", "182"]);

export const isSameDayPackage = (packageId) =>
  SAME_DAY_PACKAGE_IDS.has(String(packageId ?? ""));
