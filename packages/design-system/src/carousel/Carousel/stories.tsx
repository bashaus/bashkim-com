import { faker } from "@faker-js/faker";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { expect } from "storybook/test";

import Carousel, { CarouselProps } from ".";

type CarouselRendererProps = Readonly<
  CarouselProps & {
    slides: number;
  }
>;

const CarouselRenderer = ({ slides, ...args }: CarouselRendererProps) => (
  <Container sx={{ maxWidth: "md" }}>
    <Carousel {...args}>
      {new Array(slides)
        .fill("")
        .map((_value, i) => i + 1)
        .map((value) => (
          <div key={value}>
            <Typography variant="h6" gutterBottom>
              Slide {value}
            </Typography>

            <Typography gutterBottom>{faker.lorem.paragraph()}</Typography>
            <Typography gutterBottom>{faker.lorem.paragraph()}</Typography>
            <Typography gutterBottom>{faker.lorem.paragraph()}</Typography>
          </div>
        ))}
    </Carousel>
  </Container>
);

const meta = {
  component: Carousel,
  title: "Carousel/Carousel",
  argTypes: {
    slides: {
      control: "number",
      min: 1,
      table: { category: "Story helpers" },
    },
  },
  parameters: {
    layout: "centered",
  },
  render: CarouselRenderer,
} satisfies Meta<typeof CarouselRenderer>;

type Story = StoryObj<typeof meta>;

export const Fixture = {
  args: {
    slides: 3,
    slidesVisible: 1,
  },
} satisfies Story;

export const Interaction = {
  args: {
    slides: 3,
    slidesVisible: 1,
  },
  play: async ({ canvas, userEvent }) => {
    const user = userEvent.setup({ delay: 300 });
    const nextButton = canvas.getByRole("button", { name: "Next" });

    await expect(nextButton).toBeEnabled();
    await user.click(nextButton);
    await user.click(nextButton);
    await expect(nextButton).not.toBeEnabled();
  },
} satisfies Story;

export default meta;
