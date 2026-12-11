/* Les variables CSS (--c, --accent…) passées dans style={{}}. */
import type * as CSS from 'csstype';
declare module 'csstype' {
  interface Properties {
    [variable: `--${string}`]: string | number | undefined;
  }
}
export type { CSS };
