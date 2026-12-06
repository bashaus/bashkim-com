import Container from "@mui/material/Container";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import CarouselProvider from "../CarouselProvider";
import CarouselViewport from "../CarouselViewport";
import CarouselDots from ".";

const CarouselDotsRenderer = () => (
  <Container sx={{ maxWidth: "md" }}>
    <CarouselProvider>
      <CarouselViewport>
        <div>One</div>
        <div>Two</div>
        <div>Three</div>
      </CarouselViewport>

      <CarouselDots />
    </CarouselProvider>
  </Container>
);

const meta = {
  component: CarouselDots,
  title: "Carousel/Carousel Dots",
  parameters: {
    layout: "centered",
  },
  render: CarouselDotsRenderer,
} satisfies Meta<typeof CarouselDots>;

type Story = StoryObj<typeof meta>;

export const Fixture = {} satisfies Story;

export default meta;
