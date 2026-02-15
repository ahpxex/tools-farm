import { format as sqlFormat } from "sql-formatter";

export function format(input: string): string {
  return sqlFormat(input);
}
