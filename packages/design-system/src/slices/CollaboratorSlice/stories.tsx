import { collaboratorSliceFactory } from "@bashkim-com/prismic-dal/factories";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import CollaboratorSlice from ".";

const meta = {
  component: CollaboratorSlice,
  title: "Prismic slices/Collaborator Slice",
  argTypes: {
    slice: {
      control: "object",
      table: { category: "Prismic fixture" },
    },
  },
  parameters: {
    layout: "centered",
    controls: { expanded: false },
  },
} satisfies Meta<typeof CollaboratorSlice>;

type Story = StoryObj<typeof meta>;

export const Fixture = {
  args: {
    slice: collaboratorSliceFactory.build(),
  },
} satisfies Story;

export default meta;
