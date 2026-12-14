import {
  Box,
  Grid,
  Text,
  ThemeColors as themeColors,
} from "@locus-ui/components";
import { Fragment } from "react";

const groups = [
  { title: "Background", levels: [1, 2, 3] },
  { title: "Interactables", levels: [4, 5, 6] },
  { title: "Borders", levels: [7, 8] },
  { title: "Accents", levels: [9, 10] },
  { title: "Text", levels: [11, 12] },
];
const groupColumns = groups
  .map(({ levels }) => `minmax(0, ${levels.length}fr)`)
  .join(" ");

export function ColorScaleTable() {
  return (
    <Box className="overflow-x-auto">
      <Grid
        gap="2"
        className="min-w-xl items-center"
        style={{ gridTemplateColumns: `5rem ${groupColumns}` }}
      >
        <Box aria-hidden="true" />
        {groups.map(({ title }) => (
          <Text key={title} as="span" size="sm" weight="semibold">
            {title}
          </Text>
        ))}

        <Box aria-hidden="true" />
        {groups.map(({ title, levels }) => (
          <Grid key={title} gap="1" className="grid-flow-col auto-cols-fr">
            {levels.map((level) => (
              <Text
                key={level}
                as="span"
                size="sm"
                weight="normal"
                className="text-center opacity-70"
              >
                {level}
              </Text>
            ))}
          </Grid>
        ))}

        {themeColors.map((token) => {
          const label = token[0].toUpperCase() + token.slice(1);

          return (
            <Fragment key={token}>
              <Text size="sm">{label}</Text>
              {groups.map(({ title, levels }) => (
                <Grid
                  key={title}
                  gap="1"
                  className="grid-flow-col auto-cols-fr"
                >
                  {levels.map((level) => {
                    const variable = `--${token}-${level}`;

                    return (
                      <Box
                        key={level}
                        role="img"
                        aria-label={`${label}, ${title}, step ${level}`}
                        title={variable}
                        radius="sm"
                        className="h-10 ring-1 ring-inset ring-(--gray-3)"
                        style={{ backgroundColor: `var(${variable})` }}
                      />
                    );
                  })}
                </Grid>
              ))}
            </Fragment>
          );
        })}
      </Grid>
    </Box>
  );
}
