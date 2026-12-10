export default {
    extends: [
        'stylelint-config-standard-scss',
        '@team23/stylelint-config-team23-standard',
    ],
    rules: {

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
         * Disallow unknown at-rules.
         */
        'at-rule-no-unknown': null,
        'declaration-property-value-no-unknown': null,

        'media-query-no-invalid': null,

        /**
         * The following CSS validity rules are disabled by `stylelint-config-recommended-scss`,
         * but get re-enabled because `@team23/stylelint-config-team23-standard` extends
         * `stylelint-config-standard` after it. They can't parse SCSS reliably.
         */

        /**
         * Disallow invalid `@charset` rules. Sass emits the charset itself.
         */
        'at-charset-rule-no-invalid': null,

        /**
         * Disallow invalid at-rule preludes. Since stylelint 18 this validates `@function` and `@mixin`
         * against the native CSS syntax (`--dashed-ident`) and reports every SCSS function and mixin with arguments.
         */
        'at-rule-prelude-no-invalid': null,

        /**
         * Disallow invalid selectors. Does not understand all SCSS selector syntax (interpolation, placeholders).
         */
        'selector-no-invalid': null,

        /**
         * Disallow selectors that can never match.
         */
        'selector-no-unmatchable': null,

        /**
         * Disallow invalid values. Reports Sass variables inside CSS functions (e.g. `calc($a + 1px)`,
         * `rgba($color, 0.5)`), custom functions and `!default`.
         */
        'value-no-invalid': null,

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
         * Require or disallow parentheses in argumentless @mixin calls.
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
