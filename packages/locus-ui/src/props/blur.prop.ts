import { GetPropDefTypes, PropDef } from "./prop-def";

const BlurPropDefs = {
  /** Backdrop blur in pixels. Set to zero to disable the filter. */
  blur: {
    type: "number",
    dataAttr: "blur",
    dataAttrDefault: "theme",
    cssProperty: "--custom-blur",
  } satisfies PropDef<number>,
};

type BlurProps = GetPropDefTypes<typeof BlurPropDefs>;

// Panel and Portal.Backdrop also accept CSS lengths from the original API.
function withBlurLength<T extends { blur?: number | string; style?: React.CSSProperties }>(
  { blur, ...props }: T,
) {
  if (typeof blur !== "string") {
    return { ...props, blur };
  }

  return {
    ...props,
    blur: undefined,
    style: {
      ...props.style,
      "--blur": /^0(?:px)?$/.test(blur) ? "none" : `blur(${blur})`,
    },
  };
}

export type { BlurProps };
export { BlurPropDefs, withBlurLength };
