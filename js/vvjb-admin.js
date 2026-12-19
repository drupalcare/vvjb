/**
 * @file
 * Handles form field visibility toggles in Views UI for VVJB.
 *
 * Filename:     vvjb-admin.js
 * Website:      https://www.flashwebcenter.com
 * Developer:    Alaa Haddad https://www.alaahaddad.com.
 */

// phpcs:disable Drupal.NamingConventions.UpperCaseConstant
// phpcs:disable Generic.PHP.UpperCaseConstant
// phpcs:disable Squiz.WhiteSpace.OperatorSpacing
(function vvjbAdmin(Drupal, once) {
  /**
   * Toggle deep link identifier field visibility.
   */
  Drupal.behaviors.vvjbDeeplinkToggle = {
    attach(context, settings) {
      const toggleCheckbox = once(
        'vvjb-deeplink-toggle',
        '[data-vvjb-deeplink-toggle="true"]',
        context,
      );

      if (!toggleCheckbox.length) {
        return;
      }

      toggleCheckbox.forEach(function wireDeeplinkToggle(checkbox) {
        const wrapper = context.querySelector(
          '[data-vvjb-deeplink-field="true"]',
        );

        if (!wrapper) {
          return;
        }

        // Mark as processed to prevent duplicate handlers
        if (checkbox.hasAttribute('data-vvjb-processed')) {
          return;
        }
        checkbox.setAttribute('data-vvjb-processed', 'true');

        /**
         * Update field visibility and required state.
         * @param {boolean} isEnabled
         *   TRUE when the checkbox is checked, so the field shows and is required.
         */
        const updateVisibility = function setDeeplinkVisibility(isEnabled) {
          const input = wrapper.querySelector('input[type="text"]');

          if (isEnabled) {
            wrapper.classList.remove('hidden-element');
            wrapper.removeAttribute('aria-hidden');
            if (input) {
              input.removeAttribute('tabindex');
              input.setAttribute('required', 'required');
            }
          } else {
            wrapper.classList.add('hidden-element');
            wrapper.setAttribute('aria-hidden', 'true');
            if (input) {
              input.setAttribute('tabindex', '-1');
              input.removeAttribute('required');
            }
          }
        };

        // Set initial state
        updateVisibility(checkbox.checked);

        // Listen for changes
        checkbox.addEventListener('change', function onDeeplinkChange() {
          updateVisibility(this.checked);
        });
      });
    },
  };
})(Drupal, once);
