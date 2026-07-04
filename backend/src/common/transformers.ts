import { ValueTransformer } from 'typeorm';

/**
 * MySQL BIGINT columns are returned as strings by the driver. This transformer
 * converts them back to numbers on read so the JSON contract matches the
 * original Eloquent output (which serialized ids as integers).
 */
export const bigintTransformer: ValueTransformer = {
  to: (value) => value,
  from: (value) =>
    value === null || value === undefined ? value : Number(value),
};
