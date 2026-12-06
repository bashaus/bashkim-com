import { faker } from "@faker-js/faker";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { placeholderImage } from "placeholder-image-data-url-svg";

import ScrollLockContainer from "../../scroll-lock/ScrollLockContainer";
import DeviceSmartphone, { DeviceSmartphoneProps } from ".";

type DeviceSmartphoneRendererProps = Readonly<
  Omit<DeviceSmartphoneProps, "figure"> & {
    figure: Array<string>;
  }
>;

const DeviceSmartphoneRenderer = ({
  children,
  figure,
  ...args
}: DeviceSmartphoneRendererProps) => (
  <DeviceSmartphone figure={<img src={figure[0]} alt="" />} {...args}>
    <Typography>{children}</Typography>
  </DeviceSmartphone>
);

const meta = {
  component: DeviceSmartphone,
  title: "Devices/Device Smartphone",
  argTypes: {
    figure: { control: "file" },
    children: { control: "text" },
  },
  parameters: {
    layout: "centered",
  },
  decorators: [
    (Story) => (
      <ScrollLockContainer>
        <Story />
      </ScrollLockContainer>
    ),
  ],
  render: DeviceSmartphoneRenderer,
} satisfies Meta<typeof DeviceSmartphoneRenderer>;

type Story = StoryObj<typeof meta>;

export const Fixture = {
  args: {
    figure: [placeholderImage({ width: 640, height: 2260, text: "figure" })],
    children: faker.lorem.sentence(8),
  },
} satisfies Story;

export default meta;
