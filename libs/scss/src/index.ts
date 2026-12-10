import team23Standard from '@team23/stylelint-config-team23-standard';

export default {

    /**
     * `stylelint-config-standard-scss` must come last, so its SCSS adjustments
     * (e.g. disabling CSS validity rules that can't parse SCSS) override `stylelint-config-standard`,
     * which is extended by `@team23/stylelint-config-team23-standard`.
     */
    extends: [
        '@team23/stylelint-config-team23-standard',
        'stylelint-config-standard-scss',
    ],
    rules: {

        /**
         * Re-apply the TEAM23 rules, which would otherwise be overridden by `stylelint-config-standard-scss`
         * (e.g. `selector-class-pattern`, which has to allow BEM).
         */
        ...team23Standard.rules,

        /**
         * Disallow unknown annotations.
         */
        'annotation-no-unknown': [
            true,
            {
                ignoreAnnotations: ['default', 'global'],
            },
        ],

        /**
         * Disallow duplicate selectors within a stylesheet.
         * Disabled by `stylelint-config-recommended-scss`.
         */
        'no-duplicate-selectors': true,

        /**
         * This is a rule that checks for situations where users have done a
         * loop using map-keys or map.keys and grabbed the value for that key inside of the loop.
         */
        'scss/at-each-key-value-single-line': true,

        /**
         * Specify a pattern for Sass/SCSS-like function names.
         */
        'scss/at-function-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$',

        /**
         * Require or disallow parentheses in argumentless `@mixin` calls.
         */
        'scss/at-mixin-argumentless-call-parentheses': null,

        /**
         * Specify a pattern for Sass/SCSS-like mixin names.
         */
        'scss/at-mixin-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$',

        /**
         * Disallow parentheses in conditional @ rules (if, elsif, while)
         */
        'scss/at-rule-conditional-no-parentheses': null,

        /**
         * Specify a pattern for Sass-like variables.
         */
        'scss/dollar-variable-pattern': '^[_]?[a-z]+([a-z0-9-]+[a-z0-9]+)?$',

        /**
         * Disallows the use of global function names, as these global functions are now located inside built-in Sass modules.
         */
        'scss/no-global-function-names': null,

        /**
         * Specify a pattern for %-placeholders.
         */
        'scss/percent-placeholder-pattern': '^[a-z]+([a-z0-9-]+[a-z0-9]+)?$',

        /**
         * Disallow redundant nesting selectors (&).
         */
        'scss/selector-no-redundant-nesting-selector': true,
    },
};
