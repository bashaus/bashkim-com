import _isPlainObject from "lodash.isplainobject";

export const isObject = (val: unknown): val is Record<string, unknown> =>
  _isPlainObject(val);
