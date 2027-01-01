import * as React from "react";

type IconProps = Omit<
  React.ComponentPropsWithoutRef<"svg">,
  "children" | "dangerouslySetInnerHTML"
>;

export type IconComponent = React.ForwardRefExoticComponent<
  IconProps & React.RefAttributes<SVGSVGElement>
>;

/** Keep the SVG shape fixed while sharing native props and naming behavior. */
export function createIcon(
  name: string,
  size: number,
  path: string,
): IconComponent {
  const Icon = React.forwardRef<SVGSVGElement, IconProps>((props, ref) => {
    const {
      color,
      width = size,
      height = size,
      "aria-label": label,
      "aria-labelledby": labelledBy,
      ...rest
    } = props;
    const named = Boolean(label?.trim() || labelledBy?.trim());

    return (
      <svg
        ref={ref}
        width={width}
        height={height}
        viewBox="0 0 15 15"
        xmlns="http://www.w3.org/2000/svg"
        color={color === "primary" ? "rgb(var(--primary))" : color}
        fill="currentColor"
        focusable="false"
        aria-hidden={named ? undefined : true}
        role={named ? "img" : undefined}
        aria-label={label}
        aria-labelledby={labelledBy}
        data-auto-size={
          props.width == null && props.height == null ? "" : undefined
        }
        {...rest}
      >
        <path d={path} fillRule="evenodd" clipRule="evenodd" />
      </svg>
    );
  });

  Icon.displayName = name;

  return Icon;
}
