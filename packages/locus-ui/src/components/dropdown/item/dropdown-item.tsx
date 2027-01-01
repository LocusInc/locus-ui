"use client";

import clsx from "clsx";
import {
  FocusEvent,
  forwardRef,
  HTMLAttributes,
  KeyboardEvent,
  MouseEvent,
  ReactNode,
  useId,
  useState,
} from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { Text } from "../../text";
import { useDropdownContext } from "../dropdown-context";
import {
  DropdownItemInternalProps,
  DropdownItemPropsDefs,
} from "./dropdown-item.props";

/**
 * Props shared by Dropdown.Item, including disabled, destructive, icon, and
 * selection behavior.
 */
interface AllDropdownItemProps extends DropdownItemInternalProps {
  "data-dropdown-trigger"?: boolean;
}

/**
 * Props for a keyboard-focusable dropdown menu item.
 */
type DropdownItemProps = AllDropdownItemProps &
  Omit<HTMLAttributes<HTMLElement>, "children" | "onSelect"> & {
    children?: ReactNode;
  };

/**
 * Renders a menu item that can be selected, highlighted, focused, or used as a
 * nested dropdown trigger.
 */
const DropdownItem = forwardRef<HTMLElement, DropdownItemProps>(
  (props, forwardedRef) => {
    const {
      disabled = false,
      destructive = false,
      textValue,
      id,
      closeOnSelect = true,
      leadingIcon: leading,
      trailingIcon: trailing,
      onSelect,
      className,
      dataAttrs,
      style,
      children,
      onBlur,
      onClick,
      onFocus,
      onKeyDown,
      onMouseDown,
      onMouseEnter,
      onMouseLeave,
      "data-dropdown-trigger": dropdownTrigger,
      ...rest
    } = getComponentProps(props, DropdownItemPropsDefs);

    const context = useDropdownContext();
    const leadingIcon = leading as ReactNode;
    const trailingIcon = trailing as ReactNode;
    const generatedId = useId();
    const itemId = id ?? generatedId;
    const [focused, setFocused] = useState(false);
    const [hovered, setHovered] = useState(false);

    function handleClick(event: MouseEvent<HTMLElement>) {
      if (disabled) {
        event.preventDefault();

        return;
      }

      const previousFocus = document.activeElement;

      onClick?.(event);

      if (event.defaultPrevented || dropdownTrigger) {
        return;
      }

      onSelect?.(event);

      if (closeOnSelect && !event.defaultPrevented) {
        context.closeTree(document.activeElement === previousFocus);
      }
    }

    function handleMouseDown(event: MouseEvent<HTMLElement>) {
      if (disabled) {
        event.preventDefault();

        return;
      }

      onMouseDown?.(event);
    }

    function handleMouseEnter(event: MouseEvent<HTMLElement>) {
      if (!disabled) {
        // Return from a portaled submenu when the pointer reaches a sibling.
        if (!context.contentRef.current?.contains(document.activeElement)) {
          event.currentTarget.focus({ preventScroll: true });
        }

        setHovered(true);
        onMouseEnter?.(event);
      }
    }

    function handleMouseLeave(event: MouseEvent<HTMLElement>) {
      setHovered(false);
      onMouseLeave?.(event);
    }

    function handleFocus(event: FocusEvent<HTMLElement>) {
      context.setActiveId(itemId);
      setFocused(true);
      onFocus?.(event);
    }

    function handleBlur(event: FocusEvent<HTMLElement>) {
      setFocused(false);
      onBlur?.(event);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
      if (disabled) {
        return;
      }

      onKeyDown?.(event);

      if (
        !event.defaultPrevented &&
        !dropdownTrigger &&
        (event.key === "Enter" || event.key === " ")
      ) {
        event.preventDefault();
        event.currentTarget.click();
      }
    }

    return (
      <div
        {...dataAttrs}
        {...rest}
        id={itemId}
        ref={forwardedRef as React.Ref<HTMLDivElement>}
        role="menuitem"
        tabIndex={disabled ? undefined : context.activeId === itemId ? 0 : -1}
        aria-disabled={disabled}
        data-text-value={textValue}
        data-highlighted={focused || hovered ? "" : undefined}
        data-focused={focused ? "" : undefined}
        data-disabled={disabled ? "" : undefined}
        data-destructive={destructive ? "" : undefined}
        data-dropdown-trigger={dropdownTrigger}
        data-dropdown-tree={context.treeId}
        className={clsx("dropdown-item", className)}
        style={style}
        onBlur={handleBlur}
        onClick={handleClick}
        onFocus={handleFocus}
        onKeyDown={handleKeyDown}
        onMouseDown={handleMouseDown}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {leadingIcon && (
          <span aria-hidden="true" className="dropdown-item-icon">
            {leadingIcon}
          </span>
        )}
        <Text as="span" disabled={disabled} data-dropdown-label="">
          {children}
        </Text>
        {trailingIcon && (
          <span
            aria-hidden="true"
            className="dropdown-item-icon dropdown-item-trailing-icon"
          >
            {trailingIcon}
          </span>
        )}
      </div>
    );
  },
);

DropdownItem.displayName = "Dropdown.Item";

export type { AllDropdownItemProps, DropdownItemProps };
export { DropdownItem };
