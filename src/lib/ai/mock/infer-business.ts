import type { BusinessType } from "@/lib/site/types";

const KEYWORDS: [RegExp, BusinessType][] = [
  [/plumb|pipe|drain|leak|hvac|heating|boiler/i, "plumber"],
  [/coffee|cafe|café|roast|espresso|brew/i, "cafe"],
  [/pizza|restaurant|bistro|kitchen|menu|dining|food|eatery|grill|sushi|taco/i, "restaurant"],
  [/photo|lens|wedding|portrait|studio|shoot|camera/i, "photographer"],
  [/gym|fitness|fit\b|yoga|pilates|coach|training|trainer|workout/i, "fitness"],
  [/hair|nail|salon|spa|beauty|barber|lash|glow/i, "salon"],
  [/law|legal|attorney|counsel|firm/i, "lawyer"],
  [/app|saas|platform|\bai\b|software|tech|startup|cloud|api/i, "startup"],
];

export function inferBusinessType(text: string): BusinessType {
  for (const [pattern, type] of KEYWORDS) {
    if (pattern.test(text)) return type;
  }
  return "generic";
}
