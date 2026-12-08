import type { ComponentType } from "react";
import { ButtonDemo } from "./demos/button";
import { ButtonGroupDemo } from "./demos/button-group";
import { CardDemo } from "./demos/card";
import { CheckboxDemo } from "./demos/checkbox";
import { ChoiceCardDemo } from "./demos/choice-card";
import { FieldDemo } from "./demos/field";
import { InputDemo } from "./demos/input";
import { LabelDemo } from "./demos/label";
import { NumberInputDemo } from "./demos/number-input";
import { OtpInputDemo } from "./demos/otp-input";
import { PasswordInputDemo } from "./demos/password-input";
import { RadioGroupDemo } from "./demos/radio-group";
import { RatingDemo } from "./demos/rating";
import { SeparatorDemo } from "./demos/separator";
import { SliderDemo } from "./demos/slider";
import { SwitchDemo } from "./demos/switch";
import { TextareaDemo } from "./demos/textarea";

// Every playground page, by group. The home page lists the groups in this order, and a page's
// previous and next links follow it. A slug is the component's registry item name, and is the
// page's URL: `#/<slug>`.
export type Page = {
  slug: string;
  title: string;
  Demo: ComponentType;
};

export type Group = {
  title: string;
  pages: Page[];
};

export const groups: Group[] = [
  {
    title: "Actions",
    pages: [
      { slug: "button", title: "Button", Demo: ButtonDemo },
      { slug: "button-group", title: "Button Group", Demo: ButtonGroupDemo },
    ],
  },
  {
    title: "Inputs",
    pages: [
      { slug: "input", title: "Input", Demo: InputDemo },
      { slug: "number-input", title: "Number Input", Demo: NumberInputDemo },
      { slug: "otp-input", title: "OTP Input", Demo: OtpInputDemo },
      { slug: "password-input", title: "Password Input", Demo: PasswordInputDemo },
      { slug: "textarea", title: "Textarea", Demo: TextareaDemo },
    ],
  },
  {
    title: "Selection",
    pages: [
      { slug: "checkbox", title: "Checkbox", Demo: CheckboxDemo },
      { slug: "choice-card", title: "Choice Card", Demo: ChoiceCardDemo },
      { slug: "radio-group", title: "Radio Group", Demo: RadioGroupDemo },
      { slug: "rating", title: "Rating", Demo: RatingDemo },
      { slug: "slider", title: "Slider", Demo: SliderDemo },
      { slug: "switch", title: "Switch", Demo: SwitchDemo },
    ],
  },
  {
    title: "Forms",
    pages: [
      { slug: "field", title: "Field", Demo: FieldDemo },
      { slug: "label", title: "Label", Demo: LabelDemo },
    ],
  },
  {
    title: "Layout",
    pages: [
      { slug: "card", title: "Card", Demo: CardDemo },
      { slug: "separator", title: "Separator", Demo: SeparatorDemo },
    ],
  },
];

export const pages = groups.flatMap((group) => group.pages);
