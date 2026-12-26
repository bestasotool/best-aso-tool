// The hosted server decides its tool set. This is the plugin's own check on it:
// Apple Search Ads is out of scope, so no gato_asa_* tool and no tool that reads
// an Apple Ads account. Apple's top terms and popularity stay.
export const EXCLUDED_TOOLS = ["gato_aso_get_apple_ads"];

export function outOfScope(id) {
  return id.startsWith("gato_asa_") || EXCLUDED_TOOLS.includes(id);
}

// Files written by `npm run sync`; everything else under skills/ is edited here.
export const GENERATED_SKILLS = ["app-store", "google-play"];
