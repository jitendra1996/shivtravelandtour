import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    rules: {
      // Ported from only-flight: URL/calendar sync and portal mounting use effects intentionally.
      "react-hooks/set-state-in-effect": "off",
      "@next/next/no-img-element": "off",
      // TravelersCabinCombo uses a `children` prop for child passenger count (not React children).
      "react/no-children-prop": "off",
    },
    files: [
      "src/components/flight/**/*",
      "src/components/layout/MobileAppChrome.tsx",
      "src/app/flights/**/*",
      "src/app/book/**/*",
    ],
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
