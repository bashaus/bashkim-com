import {
  AccoladeSliceTypeFieldFragmentDoc,
  AccoladeSliceTypePrimaryFragmentDoc,
  makeFragmentData,
} from "@bashkim-com/prismic-dal";
import {
  accoladeSliceFactory,
  accoladeSliceFieldFactory,
  accoladeSlicePrimaryFactory,
  prismicHeading3Factory,
} from "@bashkim-com/prismic-dal/factories";
import { faker } from "@faker-js/faker";
import { render } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";

import LinkResolverContext from "../../prismic/LinkResolver";
import AccoladeSlice from ".";

describe("<AccoladeSlice />", () => {
  it("should render", () => {
    const text = faker.lorem.sentence();

    const slice = accoladeSliceFactory.build(undefined, {
      associations: {
        primary: makeFragmentData(
          accoladeSlicePrimaryFactory.build({
            accolade_slice_type_issuer: [
              prismicHeading3Factory.build({ text }),
            ],
          }),
          AccoladeSliceTypePrimaryFragmentDoc,
        ),

        fields: [
          makeFragmentData(
            accoladeSliceFieldFactory.build({
              accolade_slice_type_award_place: "gold",
            }),
            AccoladeSliceTypeFieldFragmentDoc,
          ),
        ],
      },
    });

    const { getByText } = render(
      <NextIntlClientProvider locale="en" timeZone="UTC">
        <LinkResolverContext value={() => "/"}>
          <AccoladeSlice slice={slice} />,
        </LinkResolverContext>
      </NextIntlClientProvider>,
    );

    expect(getByText(/gold/)).toBeInTheDocument();
    expect(getByText(text)).toBeInTheDocument();
  });
});
