"use client";

import {
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldGroup as FieldGroupPrimitive,
  FieldLabel as FieldLabelPrimitive,
  FieldLegend as FieldLegendPrimitive,
  Field as FieldPrimitive,
  FieldSet as FieldSetPrimitive,
} from "@ui-sdk/react/field";
import * as React from "react";
import { Label, type LabelProps } from "#/components/label";
import { cn } from "#/lib/utils";

// What a FieldSet tells the groups inside it: the ids of its legend and of the descriptions placed
// directly in it. Right in the set, the legend and descriptions register here. A Field passes the
// ids on only until a FieldLabel registers with it, so a labelled field's group takes the field's
// label and description instead, and a field used only for its invalid state keeps the set's.
type FieldSetContextValue = {
  legendId: string | undefined;
  descriptionIds: string[];
  setLegendId?: (id: string | undefined) => void;
  addDescriptionId?: (id: string) => () => void;
  addLabel?: () => () => void;
};

const noDescriptions: string[] = [];

const FieldSetContext = React.createContext<FieldSetContextValue | null>(null);

type FieldProps = Omit<React.ComponentProps<typeof FieldPrimitive>, "className"> & {
  className?: string;
  /**
   * `vertical` stacks the label above the control. `horizontal` puts a small control like a
   * Checkbox or Switch beside its label, with the description and error on lines below, lined up
   * with the label. Put the control first to lead with it, or the label first to end the row with
   * the control, like a settings row.
   */
  orientation?: "vertical" | "horizontal";
};

// Ties a control to its label, description and error. roop controls like Input join the field on
// their own: they take its id, name and disabled state, and get `aria-labelledby`,
// `aria-describedby` and `aria-invalid`. The root is the `group` Label dims from when disabled.
//
// Horizontal layout lives in the `field-horizontal` utility in styles.css. It finds the label,
// description and error by their `data-slot`, and treats every other child as the control.
function Field({ className, orientation = "vertical", children, ...props }: FieldProps) {
  const set = React.useContext(FieldSetContext);
  const [labels, setLabels] = React.useState(0);
  const addLabel = React.useCallback(() => {
    setLabels((count) => count + 1);
    return () => setLabels((count) => count - 1);
  }, []);
  const inherited = set && labels === 0 ? set : undefined;
  const context = React.useMemo(
    () => ({
      legendId: inherited?.legendId,
      descriptionIds: inherited?.descriptionIds ?? noDescriptions,
      addLabel,
    }),
    [inherited?.legendId, inherited?.descriptionIds, addLabel],
  );
  return (
    <FieldPrimitive
      data-orientation={orientation}
      className={cn(
        "group flex w-full flex-col gap-2",
        "data-[orientation=horizontal]:field-horizontal",
        className,
      )}
      {...props}
    >
      {(state) => (
        <FieldSetContext.Provider value={context}>
          {typeof children === "function" ? children(state) : children}
        </FieldSetContext.Provider>
      )}
    </FieldPrimitive>
  );
}

type FieldLabelProps = Omit<React.ComponentProps<typeof FieldLabelPrimitive>, "className"> & {
  className?: string;
};

// Renders roop's Label, so it looks and dims like one, and turns destructive with its field.
//
// Wrapped around a whole Field it becomes a choice card: a bordered box where a click anywhere
// checks the Checkbox or RadioGroupItem inside. The card highlights while its control is checked,
// rings while the control has keyboard focus, and turns destructive while it's invalid; those
// styles live in the `field-card` utility in styles.css. Name the control with a FieldTitle inside
// the field; a FieldDescription there describes it. A card labels nothing itself, so it renders a
// plain Label that stays out of any Field around it, like one holding a whole RadioGroup of cards.
function FieldLabel({ className, children, ...props }: FieldLabelProps) {
  const card = React.isValidElement(children) && children.type === Field;
  const addLabel = React.useContext(FieldSetContext)?.addLabel;
  React.useLayoutEffect(() => (card ? undefined : addLabel?.()), [card, addLabel]);
  const classes = cn(
    "w-fit group-data-invalid:text-destructive",
    "has-[>[data-slot=field]]:field-card",
    className,
  );
  if (card) {
    // Label takes the same props, but a `style` function gets its state rather than a field's.
    const { render: _render, ...rest } = props as LabelProps;
    return (
      <Label className={classes} {...rest}>
        {children}
      </Label>
    );
  }
  return (
    <FieldLabelPrimitive render={<Label />} className={classes} {...props}>
      {children}
    </FieldLabelPrimitive>
  );
}

type FieldContentProps = React.ComponentProps<"div">;

// Stacks a FieldTitle over its FieldDescription beside a horizontal field's control, so the
// control lines up with the title.
function FieldContent({ className, ...props }: FieldContentProps) {
  return (
    <div
      data-slot="field-content"
      className={cn("flex flex-1 flex-col gap-1.5 leading-snug", className)}
      {...props}
    />
  );
}

type FieldTitleProps = Omit<React.ComponentProps<typeof FieldLabelPrimitive>, "className"> & {
  className?: string;
};

// Names its field's control like a FieldLabel, but as a plain block of text, for a field already
// inside a label, like a choice card. Dims and turns destructive with its field.
function FieldTitle({ className, ...props }: FieldTitleProps) {
  return (
    <FieldLabelPrimitive
      render={<div />}
      className={cn(
        "flex w-fit items-center gap-2 text-sm leading-snug font-medium text-foreground",
        "group-data-disabled:opacity-50 group-data-invalid:text-destructive",
        className,
      )}
      {...props}
    />
  );
}

type FieldDescriptionProps = Omit<
  React.ComponentProps<typeof FieldDescriptionPrimitive>,
  "className"
> & {
  className?: string;
};

// Describes its Field, or, right inside a FieldSet, the whole set: a RadioGroup or CheckboxGroup
// in the set is described by it.
function FieldDescription({ className, id, ...props }: FieldDescriptionProps) {
  const addDescriptionId = React.useContext(FieldSetContext)?.addDescriptionId;
  const made = React.useId();
  const descriptionId = addDescriptionId ? (id ?? made) : id;
  React.useLayoutEffect(() => {
    if (addDescriptionId && descriptionId) {
      return addDescriptionId(descriptionId);
    }
  }, [addDescriptionId, descriptionId]);
  return (
    <FieldDescriptionPrimitive
      id={descriptionId}
      className={cn(
        "text-sm leading-normal font-normal text-muted-foreground",
        "data-disabled:opacity-50",
        "[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

type FieldErrorProps = Omit<React.ComponentProps<typeof FieldErrorPrimitive>, "className"> & {
  className?: string;
};

// Shows only while its field is invalid. Without children it shows the browser's message.
function FieldError({ className, ...props }: FieldErrorProps) {
  return (
    <FieldErrorPrimitive
      className={cn("text-sm font-normal text-destructive", className)}
      {...props}
    />
  );
}

type FieldSetProps = Omit<React.ComponentProps<typeof FieldSetPrimitive>, "className"> & {
  className?: string;
};

// A native <fieldset>: `disabled` disables every control inside and dims every field. Its legend
// names, and its descriptions describe, a RadioGroup or CheckboxGroup right inside it, which a
// <legend> alone doesn't reach.
function FieldSet({ className, ...props }: FieldSetProps) {
  const [legendId, setLegendId] = React.useState<string | undefined>();
  const [descriptionIds, setDescriptionIds] = React.useState<string[]>([]);
  const addDescriptionId = React.useCallback((id: string) => {
    setDescriptionIds((ids) => [...ids, id]);
    return () => setDescriptionIds((ids) => ids.filter((other) => other !== id));
  }, []);
  const context = React.useMemo(
    () => ({ legendId, descriptionIds, setLegendId, addDescriptionId }),
    [legendId, descriptionIds, addDescriptionId],
  );
  return (
    <FieldSetContext.Provider value={context}>
      <FieldSetPrimitive className={cn("flex min-w-0 flex-col gap-6", className)} {...props} />
    </FieldSetContext.Provider>
  );
}

type FieldLegendProps = Omit<React.ComponentProps<typeof FieldLegendPrimitive>, "className"> & {
  className?: string;
  /** `legend` titles a section; `label` sizes it like a field label, for a group of options. */
  variant?: "legend" | "label";
};

// Names its FieldSet, and a RadioGroup or CheckboxGroup right inside it. Keep it the set's first
// child.
function FieldLegend({ className, id, variant = "legend", ...props }: FieldLegendProps) {
  const setLegendId = React.useContext(FieldSetContext)?.setLegendId;
  const made = React.useId();
  const legendId = setLegendId ? (id ?? made) : id;
  React.useLayoutEffect(() => {
    if (setLegendId) {
      setLegendId(legendId);
      return () => setLegendId(undefined);
    }
  }, [setLegendId, legendId]);
  return (
    <FieldLegendPrimitive
      id={legendId}
      data-variant={variant}
      className={cn(
        "mb-3 font-medium text-foreground",
        "data-[variant=legend]:text-base data-[variant=label]:text-sm",
        "data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

type FieldGroupProps = Omit<React.ComponentProps<typeof FieldGroupPrimitive>, "className"> & {
  className?: string;
};

// Stacks fields. It has no role; a FieldSet is what names and disables a group.
function FieldGroup({ className, ...props }: FieldGroupProps) {
  return <FieldGroupPrimitive className={cn("flex w-full flex-col gap-6", className)} {...props} />;
}

type GroupLabelling = {
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
};

/**
 * For a group control like RadioGroup or CheckboxGroup: inside a FieldSet, and not in a Field with
 * its own FieldLabel, names it by the set's legend and describes it by the set's descriptions. Its own
 * `aria-label` or `aria-labelledby` wins over the legend, and its own `aria-describedby` comes
 * ahead of the set's descriptions. Outside a FieldSet it returns the props unchanged.
 */
function useFieldSetGroup(props: GroupLabelling): GroupLabelling {
  const set = React.useContext(FieldSetContext);
  if (!set) {
    return props;
  }
  const named = props["aria-label"] !== undefined || props["aria-labelledby"] !== undefined;
  const describedBy = [props["aria-describedby"], ...set.descriptionIds].filter(Boolean).join(" ");
  return {
    "aria-label": props["aria-label"],
    "aria-labelledby": named ? props["aria-labelledby"] : set.legendId,
    "aria-describedby": describedBy || undefined,
  };
}

export type {
  FieldContentProps,
  FieldDescriptionProps,
  FieldErrorProps,
  FieldGroupProps,
  FieldLabelProps,
  FieldLegendProps,
  FieldProps,
  FieldSetProps,
  FieldTitleProps,
};
export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
  useFieldSetGroup,
};
