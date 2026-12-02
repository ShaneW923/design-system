export * from './types';
export * from './button';
export * from './field';
export * from './choice';
export * from './tag';
export * from './table';
export * from './pagination';
export * from './follow';
export * from './compare';

import { buttonSpec } from './button';
import { fieldSpec } from './field';
import { checkboxSpec, switchSpec } from './choice';
import { tagSpec } from './tag';
import { tableSpec } from './table';
import { paginationSpec } from './pagination';

export const componentSpecs = [buttonSpec, fieldSpec, checkboxSpec, switchSpec, tagSpec, tableSpec, paginationSpec];
