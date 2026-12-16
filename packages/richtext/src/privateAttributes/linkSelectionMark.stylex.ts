// Copyright (c) Meta Platforms, Inc. and affiliates.

/**
 * @file privateAttributes/linkSelectionMark.stylex.ts
 * @input The accent color token and one rectangle of the selected text
 * @output linkSelectionMarkProps, which marks one of those elements, and
 *   linkSelectionMark and linkSelectionMarkAt, the styles that paint and
 *   place it
 * @position Owner module of the private link-selection-mark attribute in
 *   RichText: the only file that writes its name. The toolbar's link popover
 *   spreads these exports. No package entry exports it.
 */

import * as stylex from '@stylexjs/stylex';
import {colorVars} from '@astryxdesign/core/theme/tokens.stylex';

/** Spread on one mark: decoration that no pointer or reader reaches. */
export const linkSelectionMarkProps = {
  'data-astryx-link-selection-mark': '',
  'aria-hidden': true,
} as const;

const styles = stylex.create({
  mark: {
    position: 'fixed',
    pointerEvents: 'none',
    backgroundColor: `color-mix(in srgb, ${colorVars['--color-accent']} 24%, transparent)`,
  },
  at: (rect: {top: number; left: number; width: number; height: number}) => ({
    top: rect.top,
    // eslint-disable-next-line @astryx/no-physical-properties -- intentional: laid out on a box the browser measured from the selection's client rects, in both directions.
    left: rect.left,
    width: rect.width,
    height: rect.height,
  }),
});

/** The mark's paint: a translucent wash in the accent color. */
export const linkSelectionMark = styles.mark;

/** The mark's place: one rectangle of the selection, in viewport coordinates. */
export const linkSelectionMarkAt = styles.at;
