/**
 * @file
 * Pattern Nightstory: the title of each card rises word by word.
 *
 * Uses Drupal.Vvj.splitText (vvj_patterns/split-text). The CSS animates the
 * words; with JS off the title shows as plain text.
 *
 * @license SPDX-License-Identifier: GPL-2.0-or-later
 *
 * @param {Object} Drupal
 *   The Drupal global object.
 * @param {Function} once
 *   Core's once() helper, so each element is set up one time.
 */

((Drupal, once) => {
  Drupal.behaviors.vvjPatternVvjbNightstory = {
    attach(context) {
      once(
        'vvj-pattern-vvjb-nightstory',
        '.vvj-pattern--vvjb-nightstory .vvjb-item .vvj-title',
        context,
      ).forEach((title) => Drupal.Vvj.splitText(title, { unit: 'word' }));
    },
  };
})(Drupal, once);
