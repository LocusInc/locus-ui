"use client";

import {
  ChangeEvent,
  forwardRef,
  TextareaHTMLAttributes,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getComponentProps } from "../../../utils/get-component-props";
import { InputLayoutProps, useInputLayout } from "../../input/root/use-input-layout";
import { TextAreaRootInternalProps, TextAreaRootPropsDefs } from "./textarea-root.props";

type TextAreaRootProps = TextAreaRootInternalProps &
  InputLayoutProps &
  Omit<
    TextareaHTMLAttributes<HTMLTextAreaElement>,
    keyof TextAreaRootInternalProps | "color" | "children"
  >;

function textLength(value: TextAreaRootProps["value"]) {
  return String(value ?? "").replace(/\r\n?/g, "\n").length;
}

const TextAreaRoot = forwardRef<HTMLTextAreaElement, TextAreaRootProps>(
  (props, ref) => {
    const {
      rows = TextAreaRootPropsDefs.rows.default,
      maxRows = TextAreaRootPropsDefs.maxRows.default,
      autoGrow,
      showCount,
      dataAttrs,
      onChange,
      ...rest
    } = getComponentProps(props, TextAreaRootPropsDefs);
    const { value, defaultValue, maxLength, form } = rest;
    const textarea = useRef<HTMLTextAreaElement>(null);
    useImperativeHandle(ref, () => textarea.current!, []);

    const [length, setLength] = useState(() => textLength(defaultValue));
    const controlled = value !== undefined;
    const counting = showCount && maxLength != null;
    const remaining = counting
      ? maxLength - (controlled ? textLength(value) : length)
      : null;
    const counter =
      remaining === null
        ? null
        : `${remaining} character${remaining === 1 ? "" : "s"} remaining`;
    const { fieldProps, renderLayout } = useInputLayout(rest, counter);

    useLayoutEffect(() => {
      const field = textarea.current;
      const owner = field?.form;
      if (!field || !counting || controlled) {
        return;
      }

      setLength(field.value.length);
      if (!owner) {
        return;
      }

      // Reset restores the browser's default value without firing a change.
      function handleReset() {
        setTimeout(() => {
          if (textarea.current) {
            setLength(textarea.current.value.length);
          }
        });
      }

      owner.addEventListener("reset", handleReset);
      return () => owner.removeEventListener("reset", handleReset);
    }, [controlled, counting, form]);

    function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
      if (counting && !controlled) {
        setLength(event.currentTarget.value.length);
      }
      onChange?.(event);
    }

    return renderLayout(
      <textarea
        {...fieldProps}
        ref={textarea}
        rows={rows}
        {...dataAttrs}
        style={
          autoGrow
            ? {
                minHeight: `${rows}lh`,
                maxHeight: `${Math.max(rows, maxRows)}lh`,
              }
            : undefined
        }
        onChange={handleChange}
      />,
    );
  },
);
TextAreaRoot.displayName = "TextArea.Root";

export { TextAreaRoot };
export type { TextAreaRootProps };
