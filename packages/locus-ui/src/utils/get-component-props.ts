import clsx from "clsx";
import { PropDef } from "../props";

type PropDefKeys<T> = T extends unknown ? keyof T : never;

/**
 * Exposes nativeProps for child controls and ariaProps for ARIA attributes alone.
 * ARIA attributes also remain in the native props for ordinary rest forwarding.
 * The grouped views are non-enumerable, so rest/spread forwards only native props.
 */
export function getComponentProps<
  P extends {
    className?: string;
    style?: React.CSSProperties;
    [key: string]: any;
  },
  T extends Record<string, PropDef>[],
>(props: P, ...propDefs: T) {
  let style: React.CSSProperties = props.style ?? {};
  const classNames: string[] = props.className ? [props.className] : [];
  const dataAttrs: Record<string, string> = {};
  const ariaProps: React.AriaAttributes = {};
  const extractedProps: Record<string, any> = {};

  const allProps = Object.assign({}, ...propDefs);
  const propKeys = Object.keys(allProps);

  // Create a copy of props excluding the component-specific props
  const restProps = { ...props };

  delete restProps.className;
  delete restProps.style;

  for (const key of Object.keys(restProps)) {
    if (key.startsWith("aria-")) {
      Object.assign(ariaProps, { [key]: restProps[key] });
    }
  }

  for (const key of propKeys) {
    const prop = allProps[key];
    const value = props?.[key];

    // Remove the processed prop from restProps
    delete restProps[key];

    if (prop.nullable && value === null) {
      extractedProps[key] = null;
      continue;
    }

    // Store the value for non-enum props (boolean, string, function)
    if (
      prop.type === "boolean" ||
      prop.type === "string" ||
      prop.type === "number" ||
      prop.type === "array" ||
      prop.type === "value | array" ||
      prop.type === "reactNode" ||
      prop.type === "function"
    ) {
      extractedProps[key] = value;

      const isNumeric = prop.type === "number";
      const hasValue = isNumeric
        ? Number.isFinite(value)
        : value !== undefined && value !== null;

      if (prop.cssProperty) {
        if (hasValue) {
          style = {
            ...style,
            [prop.cssProperty]:
              prop.type === "boolean" ? (value ? "1" : "0") : value,
          };
        } else if (prop.default !== undefined) {
          style = {
            ...style,
            [prop.cssProperty]:
              prop.type === "boolean"
                ? prop.default
                  ? "1"
                  : "0"
                : prop.default,
          };
        }
      }

      if (prop.dataAttr) {
        if (isNumeric ? hasValue : value) {
          dataAttrs[`data-${prop.dataAttr}`] = value;
        } else if (prop.type === "number" && prop.dataAttrDefault !== undefined) {
          dataAttrs[`data-${prop.dataAttr}`] = prop.dataAttrDefault;
        } else if (prop.default !== undefined) {
          dataAttrs[`data-${prop.dataAttr}`] = prop.default;
        }
      }

      if (
        prop.default !== undefined &&
        !prop.cssProperty &&
        !prop.dataAttr &&
        !prop.className
      ) {
        extractedProps[key] = value !== undefined ? value : prop.default;
      }

      continue;
    }

    const applyValue = (propValue: any, breakpoint?: string) => {
      const usedBreakpoint = breakpoint ? `-${breakpoint}` : "";

      if (prop.type === "enum" || prop.type === "enum | string" || prop.type === "string | number") {
        if (propValue !== null && propValue !== undefined) {
          if (!breakpoint) {
            extractedProps[key] = propValue;
          }

          if (prop.type === "string | number" || !prop.values.includes(propValue)) {
            const transformedValue =
              "transform" in prop && prop.transform
                ? prop.transform(propValue)
                : propValue;

            if (prop.className) {
              classNames.push(
                breakpoint ? `${prop.className}-${breakpoint}` : prop.className,
              );
              style = {
                ...style,
                [`--custom-${key}${usedBreakpoint}`]: transformedValue,
              };
            }

            if (prop.dataAttr) {
              dataAttrs[`data-${prop.dataAttr}${usedBreakpoint}`] = propValue;
            }
          } else if (prop.dataAttr) {
            if (propValue === "inherit" && prop.className) {
              classNames.push(prop.className);
            }

            dataAttrs[`data-${prop.dataAttr}${usedBreakpoint}`] = propValue;
          }
        } else if (prop.dataAttr && prop.default !== undefined) {
          if (!breakpoint) {
            extractedProps[key] = prop.default;
          }

          if (prop.dataAttr) {
            dataAttrs[`data-${prop.dataAttr}${usedBreakpoint}`] = prop.default;
          }
        }
      }
    };

    if (
      "responsive" in prop &&
      prop.responsive &&
      value &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      // Apply breakpoint-specific values
      for (const [bp, bpValue] of Object.entries(value)) {
        applyValue(bpValue, bp);
      }

      if ("dataAttr" in prop && prop.dataAttr) {
        dataAttrs[`data-${prop.dataAttr}`] = "";
      }
    } else {
      applyValue(value);
    }
  }

  const componentProps = {
    ...restProps,
    ...extractedProps,
    style,
    dataAttrs,
    ariaProps,
    nativeProps: restProps as Omit<P, PropDefKeys<T[number]> | "className" | "style">,
    className: clsx(classNames),
  };

  // Allow direct access/destructuring without leaking the grouped objects to DOM
  // elements when consumers spread the result or collect the remaining props.
  Object.defineProperty(componentProps, "ariaProps", { enumerable: false });

  Object.defineProperty(componentProps, "nativeProps", { enumerable: false });

  return componentProps;
}
