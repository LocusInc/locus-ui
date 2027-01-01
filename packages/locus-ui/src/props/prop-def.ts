const breakpoints = ["initial", "xs", "sm", "md", "lg", "xl"] as const;

type Breakpoint = (typeof breakpoints)[number];
type Union<S = string, T extends string | number = string> = T | Omit<S, T>;
type Responsive<T> = T | Partial<Record<Breakpoint, T>>;

type BooleanPropDef = {
  type: "boolean";
  default?: boolean;
  required?: boolean;
  className?: string;
  cssProperty?: string;
  dataAttr?: string;
};

type StringPropDef = {
  type: "string";
  default?: string;
  required?: boolean;
  className?: string;
  cssProperty?: string;
};

type NumberPropDef = {
  type: "number";
  default?: number;
  required?: boolean;
  cssProperty?: string;
  dataAttr?: string;
  dataAttrDefault?: string;
};

type StringOrNumberPropDef = {
  type: "string | number";
  className: string;
};

type ReactNodePropDef<T = React.ReactNode> = {
  type: "reactNode";
  required?: boolean;
};

type EnumPropDef<T> = {
  type: "enum";
  values: readonly T[];
  default?: T | "theme";
  required?: boolean;
  className?: string;
  dataAttr?: string;
};

type EnumOrStringPropDef<T extends string> = {
  type: "enum | string";
  values: readonly T[];
  default?: T | "theme";
  required?: boolean;
  className?: string;
  dataAttr?: string;
  transform?: (value: string) => string;
};

type ArrayPropDef<T> = {
  type: "array";
  default?: readonly T[];
  required?: boolean;
};

type ValueOrArrayPropDef<T> = {
  type: "value | array";
  default?: T | T[];
  required?: boolean;
  className?: string;
};

type FunctionPropDef<
  T extends (...args: any[]) => any = (...args: any[]) => any,
> = {
  type: "function";
  required?: boolean;
};

type BasePropDef<T = any> =
  | BooleanPropDef
  | StringPropDef
  | NumberPropDef
  | StringOrNumberPropDef
  | ReactNodePropDef<T>
  | EnumPropDef<T>
  | EnumOrStringPropDef<T & string>
  | ArrayPropDef<T>
  | ValueOrArrayPropDef<T>
  | FunctionPropDef<T & ((...args: any[]) => any)>;

type ResponsivePropDef<T = any> = BasePropDef<T> & { responsive: true };

type PropDef<T = any> = (BasePropDef<T> | ResponsivePropDef<T>) & {
  nullable?: boolean;
};

type ScalarPropValues = {
  boolean: boolean;
  string: string;
  number: number;
  "string | number": string | number;
};

type GetPropDefType<Def> = Def extends { type: infer Kind extends keyof ScalarPropValues }
  ? Def extends ResponsivePropDef
    ? Responsive<ScalarPropValues[Kind]>
    : ScalarPropValues[Kind]
  : Def extends ReactNodePropDef<infer Type>
    ? Type
    : Def extends FunctionPropDef<infer Fn>
      ? Fn
      : Def extends EnumOrStringPropDef<infer Type>
        ? Def extends ResponsivePropDef<infer Type extends string>
          ? Responsive<Union<string, Type>>
          : Union<string, Type>
        : Def extends ValueOrArrayPropDef<infer Type>
          ? Def extends ResponsivePropDef<infer Type>
            ? Responsive<Type | Type[]>
            : Type | Type[]
          : Def extends EnumPropDef<infer Type>
            ? Def extends ResponsivePropDef<infer Type>
              ? Responsive<Type>
              : Type
            : Def extends ArrayPropDef<infer Item>
              ? readonly Item[]
              : never;

type GetPropDefTypes<P> = {
  [K in keyof P]?: P[K] extends { nullable: true }
    ? GetPropDefType<P[K]> | null
    : GetPropDefType<P[K]>;
};

export type { Breakpoint, GetPropDefTypes, PropDef, Responsive };
export type { ArrayPropDef, FunctionPropDef, ReactNodePropDef, ValueOrArrayPropDef };
