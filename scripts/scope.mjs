// Apple Search Ads is out of scope: no gato_asa_* tool, and no tool that reads an
// Apple Ads account. Apple's top terms and popularity stay, read through the
// gato_aso_* tools.
export const EXCLUDED_TOOLS = ["gato_aso_get_apple_ads"];
export const SHARED_TOOLS = ["gato_list_projects"];

export function inScope(id) {
  return (id.startsWith("gato_aso_") && !EXCLUDED_TOOLS.includes(id)) || SHARED_TOOLS.includes(id);
}

// Files written by `npm run sync`; everything else under skills/ is edited here.
export const GENERATED_SKILLS = ["app-store", "google-play"];
