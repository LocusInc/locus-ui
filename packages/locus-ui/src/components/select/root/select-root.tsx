"use client";

import clsx from "clsx";
import {
  FC,
  HTMLAttributes,
  isValidElement,
  ReactNode,
  RefObject,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ColorProp,
  ColorPropDef,
  MarginPropDefs,
  MarginProps,
  BlurPropDefs,
  ShadowPropDefs,
  OpacityPropDefs,
  BlurProps,
  ShadowProps,
  OpacityProps,
  RadiusPropDefs,
  RadiusProps,
  RoundnessPropDef,
} from "../../../props";
import {
  filterChildren,
  matchesComponent,
  WithStrictChildren,
} from "../../../utils/filter-children";
import { getComponentProps } from "../../../utils/get-component-props";
import { useControllableState } from "../../../utils/use-controllable-state";
import { Box } from "../../box";
import { SelectContent, SelectContentProps } from "../content/select-content";
import { SelectLabel, SelectLabelProps } from "../label/select-label";
import { LabelPosition } from "../label/select-label.props";
import { SelectContext } from "../select-context";
import { SelectTrigger, SelectTriggerProps } from "../trigger/select-trigger";
import {
  SelectRootInternalProps,
  SelectRootPropsDefs,
  SelectVariant,
} from "./select-root.props";

interface AllSelectRootProps
  extends SelectRootInternalProps,
    ColorProp,
    MarginProps,
    BlurProps,
    ShadowProps,
    OpacityProps,
    RadiusProps {}

const ALLOWED_CHILDREN = [
  SelectLabel.displayName!,
  SelectTrigger.displayName!,
  SelectContent.displayName!,
];

type SelectRootProps = AllSelectRootProps &
  WithStrictChildren<
    HTMLAttributes<HTMLSelectElement>,
    SelectLabelProps | SelectTriggerProps | SelectContentProps
  >;

const SelectRoot: FC<SelectRootProps> = (props) => {
  const validChildren = filterChildren(props.children, ALLOWED_CHILDREN, {
    parentDisplayName: SelectRoot.displayName,
    allowedTypes: [SelectLabel, SelectTrigger, SelectContent],
  });

  // With an inside label the root itself paints the trigger surface.
  const trigger = validChildren.find((child) =>
    isValidElement(child) && matchesComponent(child.type, SelectTrigger),
  );
  const triggerProps = isValidElement<SelectTriggerProps>(trigger)
    ? trigger.props
    : undefined;

  const {
    ariaProps,
    className,
    color,
    dataAttrs,
    opacity,
    style,
    value: valueProp,
    defaultValue = "",
    onValueChange,
    disabled = false,
    required = false,
    placeholder,
    variant,
    name,
  } = getComponentProps(
    {
      ...props,
      blur: triggerProps?.blur ?? props.blur,
      shadow: triggerProps?.shadow ?? props.shadow,
    },
    SelectRootPropsDefs,
    ColorPropDef,
    MarginPropDefs,
    BlurPropDefs,
    ShadowPropDefs,
    OpacityPropDefs,
    RadiusPropDefs,
    RoundnessPropDef
  );

  const [value, setValue] = useControllableState({
    value: valueProp,
    defaultValue,
    onChange: onValueChange,
  });

  const [open, setOpen] = useState(false);

  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [labelPosition, setLabelPosition] = useState<LabelPosition>("top");
  const [triggerVariant, setTriggerVariant] =
    useState<SelectVariant>("outlined");
  const [displayValue, setDisplayValue] = useState<ReactNode>(null);

  const labelId = useId();

  const rootRef = useRef<HTMLDivElement | HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<Map<string, HTMLDivElement>>(new Map());
  const itemValues = useRef<string[]>([]);

  const contextValue = useMemo(
    () => ({
      ariaProps,
      color,
      blur: props.blur,
      shadow: props.shadow,
      opacity,
      open,
      value,
      displayValue,
      onOpenChange: setOpen,
      onValueChange: setValue,
      setDisplayValue,
      rootRef,
      triggerRef,
      contentRef,
      labelPosition,
      setLabelPosition,
      triggerVariant,
      setTriggerVariant,
      disabled,
      required,
      placeholder,
      name,
      labelId,
      highlightedIndex,
      setHighlightedIndex,
      itemsRef,
      itemValues,
    }),
    [
      ariaProps,
      color,
      props.blur,
      props.shadow,
      opacity,
      open,
      value,
      displayValue,
      disabled,
      required,
      name,
      placeholder,
      labelId,
      highlightedIndex,
      labelPosition,
      triggerVariant,
    ]
  );

  useLayoutEffect(() => {
    setTriggerVariant?.(variant ?? "outlined");
  }, [variant, setTriggerVariant]);

  const labelInside = labelPosition === "inside";

  const handleClick = () => {
    if (!disabled) {
      setOpen(!open);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) {
      return;
    }

    switch (event.key) {
      case "Enter":
      case " ":
      case "ArrowDown":
      case "ArrowUp":
        event.preventDefault();
        setOpen(true);
        break;
    }
  };

  if (labelInside) {
    return (
      <SelectContext.Provider value={contextValue}>
        <button
          type="button"
          role="combobox"
          {...ariaProps}
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-disabled={disabled}
          disabled={disabled}
          ref={rootRef as RefObject<HTMLButtonElement>}
          data-state={open ? "open" : "closed"}
          data-disabled={disabled ? "" : undefined}
          className={clsx("select-root", className)}
          style={style}
          onClick={handleClick}
          onKeyDown={handleKeyDown}
          {...dataAttrs}
        >
          {validChildren}
          {name && <input type="hidden" name={name} value={value} />}
        </button>
      </SelectContext.Provider>
    );
  }

  return (
    <SelectContext.Provider value={contextValue}>
      <Box
        ref={rootRef as RefObject<HTMLDivElement>}
        className={clsx("select-root", className)}
        style={style}
        {...dataAttrs}
      >
        {validChildren}
        {name && <input type="hidden" name={name} value={value} />}
      </Box>
    </SelectContext.Provider>
  );
};
SelectRoot.displayName = "Select.Root";

export { AllSelectRootProps, SelectRoot, SelectRootProps };
