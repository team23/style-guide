# 8.0.1

- Fixed: build with TypeScript 6 by adding the Node.js types to `tsconfig.json`. Since stylelint 18 they are no longer
  included through stylelint's type definitions.
- Updated dep: `@team23/stylelint-config-team23-standard` to `v8.0.1`. `8.0.0` of both packages was not published
  because of the build error.

# 8.0.0

- Removed: `stylelint` less than `18.0.0` from peer dependencies. See `@team23/stylelint-config-team23-standard`
  v8.0.0 changelog for the full list of changes this introduces.
- Updated dep: `stylelint-config-standard-scss` from `17.0.0` to `18.0.0`. This introduces the following changes:
    - Updated to `stylelint-config-standard@41.0.0` and `stylelint-config-recommended-scss@18.0.0`
    - Updated to `stylelint-scss@7.5.0`
    - Removed rule `declaration-block-single-line-max-declarations`
    - Added rule `selector-no-deprecated`
- Updated dep: `@team23/stylelint-config-team23-standard` to `v8.0.0`
- Changed: `extends` order is now `@team23/stylelint-config-team23-standard` first, `stylelint-config-standard-scss`
  last. Previously `stylelint-config-standard` (extended by `@team23/stylelint-config-team23-standard`) re-enabled
  CSS rules that `stylelint-config-recommended-scss` disables for SCSS. The TEAM23 rules of
  `@team23/stylelint-config-team23-standard` are re-applied on top, so they still take precedence. This introduces
  the following changes:
    - Rules new in stylelint 18 stay disabled for SCSS: `at-charset-rule-no-invalid`, `selector-no-invalid`,
      `selector-no-unmatchable` and `value-no-invalid` (which would report Sass variables inside CSS functions,
      e.g. `calc($a + 1px)`, `rgba($color, 0.5)`, and `!default`)
    - Disabled `at-rule-prelude-no-invalid`. Since stylelint 18 it validates `@function` and `@mixin` against the
      native CSS syntax and would report every SCSS function and every mixin with arguments
    - Disabled `at-rule-descriptor-no-unknown`, `at-rule-descriptor-value-no-unknown`,
      `media-feature-name-value-no-unknown` and `comment-no-empty` (replaced by `scss/comment-no-empty`)
    - `nesting-selector-no-missing-scoping-root` and `no-invalid-position-declaration` now ignore `@mixin`
      (e.g. `&:hover` or declarations directly inside a mixin are no longer reported)
    - `no-invalid-position-at-import-rule` now ignores `@use` and `@forward`
    - `at-rule-empty-line-before` no longer requires an empty line between different blockless at-rules
      (e.g. `@forward` directly after `@use`) and ignores `@else`
    - `length-zero-no-unit` now ignores the preludes of `@function` and `@mixin`
    - `string-no-newline` no longer ignores at-rule preludes and declaration values
    - `no-duplicate-selectors` stays enabled explicitly (disabled by `stylelint-config-recommended-scss`)
- Removed rules `at-rule-no-unknown`, `declaration-property-value-no-unknown` and `media-query-no-invalid` from this
  config, as they are already disabled by `stylelint-config-recommended-scss`. No behavioral change.
- Update `postcss` to `8.5.34`

# 7.0.0

- Removed: `stylelint` less than `17.0.0` from peer dependencies. See `@team23/stylelint-config-team23-standard`
  v7.0.0 changelog for the full list of changes this introduces.
- Updated dep: `stylelint-config-standard-scss` from `16.0.0` to `17.0.0`. This introduces the following changes:
    - Updated to `stylelint-config-standard@40.0.0`
    - Updated to `stylelint-scss@7.0.0`, which removed the deprecated rules `scss/at-import-no-partial-leading-underscore`,
      `scss/at-import-partial-extension-blacklist`, `scss/at-import-partial-extension-whitelist` and
      `scss/at-import-partial-extension`. The first two were already disabled in this config; the now-unknown
      rule references have been removed rather than left disabled.
- Updated dep: `@team23/stylelint-config-team23-standard` to `v7.0.0`
- Update `postcss` to `8.5.22`

# 6.2.3 - 6.2.1

No changes

# 6.2.0

- Update minimal required `stylelint` version to `16.23.0`
- Update dependency `@team23/stylelint-config-team23-standard` to `v6.1.0`

# 6.1.0

- Update dependency `@team23/stylelint-config-team23-standard` from `v5.0.0` to `v6.0.0`

# 6.0.0

Library has been moved to `style-guide` mono-repository. Files and project structure have been updated accordingly.

## Breaking changes

- Update minimal required `stylelint` version to `16.19.1`
- Update dependency `stylelint-config-scss` from `14.0.0` to `15.0.1`

# 5.0.1

- disable `media-query-no-invalid` rule.

# 5.0.0

- Removed: stylelint less than 16.12.0 from peer dependencies. This introduces the following changes:
    - Only ESM syntax is now supported
    - Removed: 76 rules deprecated in 15.0.0
    - Removed rules which are already configured by `stylint-config-scss-standard`
    - Disabled deprecated rules `scss/at-import-no-partial-leading-underscore` and
      `scss/at-import-partial-extension-blacklist`
- Updated dep: `stylelint-config-scss` from `11.0.0` to `14.0.0`. This introduces the following changes:
    - Removed: Node.js less than 18.12.0 support.
    - Changed: updated to stylelint-config-standard@36.0.0
    - Changed: updated to stylelint-config-recommended-scss@14.1.0
    - Changed: scss/dollar-variable-colon-space-after from always to always-single-line to be compatible with the
      default formatting of Prettier.
- Other changes in project:
    - Migrated eslint to latest with flat config setup and usage of eslint-config-team23-standard
    - Removed prettier
    - Updated .editorconfig to use official team23 .editorconfig
    - Removed dependencies @stylelint/remark-preset, cz-conventional-changelog, husky, lint-staged, npm-run-all
      and remark-cli
    - Improved tests for stylint errors

# 4.0.1

- disable `media-query-no-invalid` rule.

# 4.0.0

- remove `stylelint` less than `15.10.0` from peer dependencies.
- update `@team23/stylelint-config-team23-standard` to `4.0.0`
- update `stylelint-config-standard-scss` to `11.0.0`
- remove `stylelint-config-prettier-scss`

# 3.0.2

- allow `!global` annotation
- update `stylelint-config-standard-scss` to `6.1.0`

# 3.0.1

- allow `!default` annotation

# 3.0.0

- removes `stylelint` less than `14.14.0` from peer dependencies.
- updates `stylelint-config-standard-scss` to `5.0.0`
- updates `stylelint-config-team23-standard` to `3.0.0`

# 2.0.0

- removes `stylelint` less than `14.9.0` from peer dependencies.
- updates `stylelint-config-standard-scss` to `4.0.0`
- updates `stylelint-config-team23-standard` to `2.0.0`

# 1.0.3

- fixes package dependencies

# 1.0.2

- package is now available via npm!
- updates package name from `stylelint-config-team23-scss` to `@team23/stylelint-config-team23-scss`

Note that as the package name changed, instead of

```json
{
    "extends": "stylelint-config-team23-scss"
}
```

in your stylelint config, you have to use

```json
{
    "extends": "@team23/stylelint-config-team23-scss"
}
```

since this version.

# 1.0.1

- updates `stylelint` to version 14.6.0
- updates `stylelint-config-team23-standard` to version 1.0.1

# 1.0.0

## Dependencies

- removed `stylelint-scss` dependency
- added `stylelint-config-standard-scss` dependency
- added `stylelint-config-prettier-scss` dependency
- updated `stylelint-config-team23-standard` from version 0.2.1 to version 1.0.0
- updated `stylelint` peer dependency to ^14.5.1, i.e. removed support for older versions

## Linting rule changes

- stylelint config now depends on

```
"extends": [
  "stylelint-config-standard-scss",
  "stylelint-config-prettier-scss",
  "stylelint-config-team23-standard",
],
```

- by adding `stylelint-config-standard-scss`, all rules of this repo and of `stylelint-config-recommended-scss` are
  added.

- by adding `stylelint-config-prettier-scss`, all rules that might conflict with prettier are disabled.

- removed duplicate rules as they are provided by an extended config:

```
"at-rule-disallowed-list": ["debug"],
'scss/at-rule-no-unknown': true,
'scss/at-extend-no-missing-placeholder': true,
'scss/at-import-no-partial-leading-underscore': true,
'scss/dollar-variable-colon-space-after': 'always',
'scss/dollar-variable-colon-space-before': 'never',
```

- added these rules:

```
'function-no-unknown': null,
'scss/at-mixin-argumentless-call-parentheses': null,
'scss/no-global-function-names': null,
'scss/at-rule-conditional-no-parentheses': null,
```

# 0.1.0

- Initial release based on stylelint-config-standard. Add stylelint-scss plugin and a set of custom rules.
