"use client";

import { Separator, Text, ThemeColors as themeColors, Tooltip } from "@locus-ui/components";
import { type KeyboardEvent, useId, useState } from "react";
import { ScrollableTable } from "./scrollable-table";
import styles from "./color-scale-table.module.css";

const groups = [
  { title: "Backgrounds", uses: ["Page", "Layer", "Panel"] },
  { title: "Controls", uses: ["Rest", "Hover", "Active"] },
  { title: "Borders", uses: ["Divider", "Outline"] },
  { title: "Accents", uses: ["Solid", "Hover"] },
  { title: "Text", uses: ["Muted", "Body"] },
];

const steps = groups.flatMap(({ title, uses }) =>
  uses.map((usage) => ({ title, usage })),
).map((step, index) => ({ ...step, level: index + 1 }));

function handleSwatchKeyDown(event: KeyboardEvent<HTMLTableSectionElement>) {
  if (event.altKey || event.ctrlKey || event.metaKey || !(event.target instanceof HTMLButtonElement)) {
    return;
  }

  const cell = event.target.closest("td");
  const row = cell?.closest("tr");

  if (!cell || !row) {
    return;
  }

  let y = row.sectionRowIndex;
  let x = cell.cellIndex;

  switch (event.key) {
    case "ArrowLeft":
      x--;
      break;
    case "ArrowRight":
      x++;
      break;
    case "ArrowUp":
      y--;
      break;
    case "ArrowDown":
      y++;
      break;
    default:
      return;
  }

  event.preventDefault();
  event.currentTarget.rows[y]?.cells[x]?.querySelector("button")?.focus();
}

export function ColorScaleTable() {
  const id = useId();
  const [active, setActive] = useState("--gray-1");

  return (
    <ScrollableTable
      caption="Theme color scales by usage and step. Use the arrow keys to explore swatches."
      className={`${styles.table} w-full min-w-[44rem] table-fixed`}
    >
      <colgroup className="w-20" />
      {groups.map(({ title, uses }) => (
        <colgroup key={title} span={uses.length} />
      ))}
      <thead>
        <tr>
          <th scope="col">
            <Text as="span" size="sm" weight="semibold">Color</Text>
            <Separator variant="solid" decorative mt="2" />
          </th>
          {groups.map(({ title, uses }) => (
            <th
              key={title}
              id={`${id}-${title}`}
              scope="colgroup"
              colSpan={uses.length}
            >
              <Text as="span" size="sm" weight="semibold">
                {title}
              </Text>
              <Separator variant="solid" decorative mt="2" />
            </th>
          ))}
        </tr>
        <tr>
          <th scope="row">
            <Text as="span" size="sm" weight="normal" className="opacity-70">Step</Text>
            <Text as="span" size="xs" weight="normal">Usage</Text>
          </th>
          {steps.map(({ level, usage }) => (
            <th
              key={level}
              id={`${id}-step-${level}`}
              scope="col"
            >
              <Text as="span" size="sm" weight="normal" className="opacity-70">
                <span className="sr-only">Step </span>{level}
              </Text>
              <Text as="span" size="xs" weight="normal">
                {usage}
              </Text>
            </th>
          ))}
        </tr>
      </thead>
      <tbody onKeyDown={handleSwatchKeyDown}>
        {themeColors.map((token) => (
          <tr key={token}>
            <th id={`${id}-${token}`} scope="row">
              <Text as="span" size="sm" weight="normal">
                {token[0].toUpperCase() + token.slice(1)}
              </Text>
            </th>
            {steps.map(({ title, level, usage }) => {
              const variable = `--${token}-${level}`;

              return (
                <td
                  key={level}
                  headers={`${id}-${token} ${id}-${title} ${id}-step-${level}`}
                >
                  <Tooltip.Root side="top" openOnClick>
                    <Tooltip.Trigger
                      aria-label={`${token} ${level}, ${usage}`}
                      tabIndex={active === variable ? 0 : -1}
                      onFocus={() => setActive(variable)}
                      className={`${styles.swatch} rounded-sm ring-1 ring-inset ring-(--gray-3)`}
                      style={{ backgroundColor: `var(${variable})` }}
                    />
                    <Tooltip.Content variant="outlined">{variable}</Tooltip.Content>
                  </Tooltip.Root>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </ScrollableTable>
  );
}
