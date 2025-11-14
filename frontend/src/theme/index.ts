/**
 * Theme configuration for styled-components
 * This can be extended with spacing, typography, breakpoints, etc.
 */

import { css } from "styled-components";
import { colors } from "./colors";

export const theme = {
  colors,
  typography: {
    header: {
      headline: css`
        font-size: 24px;
        font-weight: 700;
        line-height: 32px;
      `,
      subtitle1: css`
        font-size: 14px;
        font-weight: 700;
        line-height: 16px;
      `,
      subtitle2: css`
        font-size: 12px;
        font-weight: 700;
        line-height: 16px;
      `,
      subtitle3: css`
        font-size: 10px;
        font-weight: 700;
        line-height: 16px;
      `,
    },
    body: {
      body3: css`
        font-size: 10px;
        font-weight: 400;
        line-height: 16px;
      `,
      caption: css`
        font-size: 8px;
        font-weight: 400;
        line-height: 12px;
      `,
    },
  },
  elevation: {
    innerShadow: "0px 1px 3px 1px #00000040 inset",
    dropShadow: {
      "2dp": "0px 1px 3px 1px #00000033",
      "6dp": "0px 3px 12px 3px #00000033",
    },
  },
} as const;

export type Theme = typeof theme;

export default theme;
