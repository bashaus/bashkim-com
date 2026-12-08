import type {
  DocumentTypeDecoration,
  ResultOf,
} from "@graphql-typed-document-node/core";

type FragmentReference<TData> = TData extends {
  " $fragmentName"?: infer FragmentName;
}
  ? FragmentName extends string
    ? { " $fragmentRefs"?: { [key in FragmentName]: TData } }
    : never
  : never;

export const makeFragmentData = <
  TDocument extends DocumentTypeDecoration<unknown, never>,
  TData extends ResultOf<TDocument>,
>(
  data: TData,
  _document: TDocument,
): FragmentReference<TData> => {
  return data as FragmentReference<TData>;
};
