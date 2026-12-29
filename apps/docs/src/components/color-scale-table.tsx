"use client";

import { Box, Text, ThemeColors as themeColors } from "@locus-ui/components";
import { useId } from "react";
import { ScrollableTable } from "./scrollable-table";
import styles from "./color-scale-table.module.css";

const groups = [
  { title: "Background", levels: [1, 2, 3] },
  { title: "Interactables", levels: [4, 5, 6] },
  { title: "Borders", levels: [7, 8] },
  { title: "Accents", levels: [9, 10] },
  { title: "Text", levels: [11, 12] },
];

const steps = groups.flatMap(({ title, levels }) =>
  levels.map((level, index) => ({ title, level, groupStart: index === 0 })),
);

export function ColorScaleTable() {
  const id = useId();

  return (
    <ScrollableTable
      caption="Theme color scales by usage and step"
      className={`${styles.table} w-full min-w-xl table-fixed`}
    >
      <colgroup className="w-20" />
      {groups.map(({ title, levels }) => (
        <colgroup key={title} span={levels.length} />
      ))}
      <thead>
        <tr>
          <th scope="col" rowSpan={2}>
            <span className="sr-only">Color</span>
          </th>
          {groups.map(({ title, levels }) => (
            <th
              key={title}
              id={`${id}-${title}`}
              scope="colgroup"
              colSpan={levels.length}
            >
              <Text as="span" size="sm" weight="semibold">
                {title}
              </Text>
            </th>
          ))}
        </tr>
        <tr>
          {steps.map(({ level, groupStart }) => (
            <th
              key={level}
              id={`${id}-step-${level}`}
              scope="col"
              data-group-start={groupStart || undefined}
            >
              <Text as="span" size="sm" weight="normal" className="opacity-70">
                <span className="sr-only">Step </span>{level}
              </Text>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {themeColors.map((token) => (
          <tr key={token}>
            <th id={`${id}-${token}`} scope="row">
              <Text as="span" size="sm" weight="normal">
                {token[0].toUpperCase() + token.slice(1)}
              </Text>
            </th>
            {steps.map(({ title, level, groupStart }) => {
              const variable = `--${token}-${level}`;
              return (
                <td
                  key={level}
                  headers={`${id}-${token} ${id}-${title} ${id}-step-${level}`}
                  data-group-start={groupStart || undefined}
                >
                  <Box
                    aria-hidden="true"
                    title={variable}
                    radius="sm"
                    className={`${styles.swatch} h-10 ring-1 ring-inset ring-(--gray-3)`}
                    style={{ backgroundColor: `var(${variable})` }}
                  />
                  <span className="sr-only">{variable}</span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </ScrollableTable>
  );
}
