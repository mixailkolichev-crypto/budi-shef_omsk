/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function cn(...inputs: (string | undefined | null | boolean | { [key: string]: any })[]) {
  const classes: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string") {
      classes.push(input);
    } else if (typeof input === "object") {
      for (const key in input) {
        if (Object.prototype.hasOwnProperty.call(input, key) && input[key]) {
          classes.push(key);
        }
      }
    }
  }
  return classes.join(" ");
}
