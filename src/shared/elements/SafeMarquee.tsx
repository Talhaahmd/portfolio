import MarqueeImport from "react-fast-marquee";
import type { ComponentType } from "react";

// react-fast-marquee is CommonJS: under Node (build-time prerender) the default import is the module object.
type MarqueeProps = { speed?: number; gradient?: boolean; pauseOnHover?: boolean; children?: React.ReactNode };
const mod = MarqueeImport as unknown as { default?: ComponentType<MarqueeProps> } & ComponentType<MarqueeProps>;
const SafeMarquee: ComponentType<MarqueeProps> = mod.default ?? mod;

export default SafeMarquee;
