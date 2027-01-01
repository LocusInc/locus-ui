import { Children, isValidElement, ReactNode } from "react";
import { matchesComponent } from "../../../utils/filter-children";
import { SelectItem, SelectItemProps } from "../item/select-item";

export interface SelectOption {
  id: string;
  value: string;
  text: string;
  disabled: boolean;
  children: ReactNode;
}

function readText(children: ReactNode): string {
  return Children.toArray(children).map((child) => {
    if (typeof child === "string" || typeof child === "number") {
      return String(child);
    }

    if (isValidElement<{ children?: ReactNode }>(child)) {
      return readText(child.props.children);
    }

    return "";
  }).join("");
}

// Walk groups and fragments in render order, even while the popup is unmounted.
export function collectOptions(children: ReactNode, listId: string) {
  const options = new Map<string, SelectOption>();

  function visit(nodes: ReactNode) {
    Children.forEach(nodes, (child) => {
      if (!isValidElement<SelectItemProps>(child)) {
        return;
      }

      if (!matchesComponent(child.type, SelectItem)) {
        visit(child.props.children);

        return;
      }

      const { value, textValue, children: label, disabled, id } = child.props;

      if (value) {
        options.set(value, {
          id: id ?? `${listId}-option-${encodeURIComponent(value)}`,
          value,
          text: textValue ?? (readText(label).trim() || value),
          disabled: !!disabled,
          children: label,
        });
      }
    });
  }

  visit(children);

  return options;
}
