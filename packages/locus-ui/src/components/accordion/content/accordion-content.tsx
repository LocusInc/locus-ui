"use client";

import clsx from "clsx";
import { Children, FC, useLayoutEffect, useRef, version } from "react";
import { PaddingProps } from "../../../props";
import { getComponentProps } from "../../../utils/get-component-props";
import { useSkeleton } from "../../skeleton/skeleton-context";
import { useAccordionContext, useAccordionItemContext } from "../accordion-context";
import {
  AccordionContentInternalProps,
  AccordionContentPropDefs,
} from "./accordion-content.props";

interface AllAccordionContentProps
  extends AccordionContentInternalProps, PaddingProps {}

type AccordionContentProps = AllAccordionContentProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "children"> & {
    children?: React.ReactNode;
  };

/** Content for an accordion item */
const AccordionContent: FC<AccordionContentProps> = (props) => {
  const context = useAccordionContext();
  const composite = useSkeleton() === "composite";
  const { open, triggerId, contentId, triggerRef } = useAccordionItemContext();
  const panelRef = useRef<HTMLDivElement>(null);
  const { region, className, children, dataAttrs, ...rest } = getComponentProps(
    props,
    AccordionContentPropDefs,
  );

  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open && panel?.contains(panel.ownerDocument.activeElement)) {
      triggerRef.current?.focus();
    }
  }, [open, triggerRef]);

  // React 18 forwards inert only when supplied as a string attribute.
  const inert = version.startsWith("18.") ? (open ? undefined : "") : !open;

  return (
    <div
      role={region ? "region" : undefined}
      aria-labelledby={region ? triggerId : undefined}
      hidden={!context.variant && !open}
      {...rest}
      ref={panelRef}
      id={contentId}
      inert={inert as boolean | undefined}
      data-variant={context.variant}
      className={clsx("accordion-content", className)}
      {...dataAttrs}
    >
      <div className="accordion-content-inner">
        <div>
          {composite
            ? Children.map(children, (child) => {
                if (typeof child === "string" || typeof child === "number") {
                  return <span data-skeleton="text">{child}</span>;
                }

                return child;
              })
            : children}
        </div>
      </div>
    </div>
  );
};
AccordionContent.displayName = "Accordion.Content";

export type { AccordionContentProps, AllAccordionContentProps };
export { AccordionContent };
