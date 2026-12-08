import { render } from "@testing-library/react";

import CarouselViewport from ".";

describe("<CarouselViewport />", () => {
  it("renders each child as a slide", () => {
    const { container, getByText } = render(
      <CarouselViewport>
        <div key="first">First slide</div>
        <div key="second">Second slide</div>
      </CarouselViewport>,
    );

    expect(getByText("First slide")).toBeInTheDocument();
    expect(getByText("Second slide")).toBeInTheDocument();
    expect(
      container.firstElementChild?.firstElementChild?.children,
    ).toHaveLength(2);
  });
});
