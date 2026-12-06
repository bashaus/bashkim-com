import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import DialogCloseButton from ".";

const meta = {
  component: DialogCloseButton,
  title: "Dialog/DialogCloseButton",
  parameters: {
    layout: "fullscreen",
  },
} satisfies Meta<typeof DialogCloseButton>;

type Story = StoryObj<typeof meta>;

export const Close = {
  args: {
    children: "Close",
  },
} satisfies Story;

export default meta;
