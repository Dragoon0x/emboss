/**
 * The single place the deployed origin lives. registry.json, the validator,
 * and the llms/docs generators all derive URLs from here; change the domain
 * here and the validator will flag anything left behind.
 */
export const REGISTRY_BASE_URL =
  process.env.REGISTRY_BASE_URL ?? "https://emboss-one.vercel.app";
