import type {
  Content,
  FunctionArg,
  Octothorpe,
  PlainArg,
  Select,
  SelectCase
} from '@messageformat/parser';

export type { Content, Octothorpe, Select, SelectCase };

export type Token = Content | PlainArg | FunctionArg | Select | Octothorpe;

export type Argument = PlainArg;

export type MFFunction = FunctionArg;

export type Plural = Select & { type: 'plural' | 'selectordinal' };

export type PluralCase = SelectCase;

export type Identifier = string; // not containing whitespace or control characters
