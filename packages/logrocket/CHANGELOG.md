# @workleap/logrocket

## 4.1.5

### Patch Changes

- [#316](https://github.com/workleap/wl-telemetry/pull/316) [`356d3c0`](https://github.com/workleap/wl-telemetry/commit/356d3c081ef9ff37b37eef8c407baca7517f8713) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 4.1.4

### Patch Changes

- [#306](https://github.com/workleap/wl-telemetry/pull/306) [`d1974ac`](https://github.com/workleap/wl-telemetry/commit/d1974ac6b9028e9aea6fa1de51c5025c4e40a185) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`d1974ac`](https://github.com/workleap/wl-telemetry/commit/d1974ac6b9028e9aea6fa1de51c5025c4e40a185)]:
  - @workleap-telemetry/core@2.1.4

## 4.1.3

### Patch Changes

- [#304](https://github.com/workleap/wl-telemetry/pull/304) [`65175a2`](https://github.com/workleap/wl-telemetry/commit/65175a2d3c651c2688578fe24f5c2cacfd8db912) Thanks [@patricklafrance](https://github.com/patricklafrance)! - The package is now published from the protected `npm-publish` GitHub environment with npm Trusted Publishing. The code of the package did not change.
- Updated dependencies [[`65175a2`](https://github.com/workleap/wl-telemetry/commit/65175a2d3c651c2688578fe24f5c2cacfd8db912)]:
  - @workleap-telemetry/core@2.1.3

## 4.1.2

### Patch Changes

- [#300](https://github.com/workleap/wl-telemetry/pull/300) [`83c80e1`](https://github.com/workleap/wl-telemetry/commit/83c80e1942246d14891f2b5c13c071339e307fcd) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`83c80e1`](https://github.com/workleap/wl-telemetry/commit/83c80e1942246d14891f2b5c13c071339e307fcd)]:
  - @workleap-telemetry/core@2.1.2

## 4.1.1

### Patch Changes

- [#295](https://github.com/workleap/wl-telemetry/pull/295) [`73cd5fa`](https://github.com/workleap/wl-telemetry/commit/73cd5fa8a85861cbe6db6bb0397f75cf734b1d7a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - A private query parameter that is nested in a percent-encoded value, such as the `token` of `returnUrl=https%3A%2F%2Fapp%2Fcallback%3Ftoken%3DABCDEF`, is now redacted from the URLs. The percent-encoded value is redacted as a whole. A private name that is partially percent-encoded in a URL, such as `to%6Ben`, is now matched as well.
- Updated dependencies [[`73cd5fa`](https://github.com/workleap/wl-telemetry/commit/73cd5fa8a85861cbe6db6bb0397f75cf734b1d7a)]:
  - @workleap-telemetry/core@2.1.1

## 4.1.0

### Minor Changes

- [#289](https://github.com/workleap/wl-telemetry/pull/289) [`a233944`](https://github.com/workleap/wl-telemetry/commit/a233944db31a52c20cfbe2d086dfa698e2a685b3) Thanks [@patricklafrance](https://github.com/patricklafrance)! - A name provided with the `privateQueryParameterNames` option is now matched literally, and is also matched in its percent-encoded form. Previously, a name was used as a regular expression without being escaped: a name such as `user[email]` was not redacted, and a name that is not a valid regular expression made the sanitizer throw. A name that relied on the regular expression syntax, such as `(sid|key)`, no longer matches and must be replaced by the actual names.

### Patch Changes

- Updated dependencies [[`a233944`](https://github.com/workleap/wl-telemetry/commit/a233944db31a52c20cfbe2d086dfa698e2a685b3)]:
  - @workleap-telemetry/core@2.1.0

## 4.0.7

### Patch Changes

- [#278](https://github.com/workleap/wl-telemetry/pull/278) [`c75b3cf`](https://github.com/workleap/wl-telemetry/commit/c75b3cfc89799f2cc76170066cfc512e1db7055a) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Redact the private query parameters from the URL of the network requests recorded in LogRocket session replays. Previously, the private query parameters were only redacted from the page URLs. Every occurrence of a private query parameter is now redacted, previously only the first occurrence was.

## 4.0.6

### Patch Changes

- [#275](https://github.com/workleap/wl-telemetry/pull/275) [`0128608`](https://github.com/workleap/wl-telemetry/commit/012860830e4e4a17dc6960c9e3d310e7aac98b8e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Redact the credential headers of the network requests and responses recorded in LogRocket session replays, regardless of the casing of the header name. A header is now redacted when its name contains `auth`, `cookie`, `token`, `session`, `secret`, `key`, `csrf`, `xsrf` or `x-honeycomb-team`. Previously, only a request header named exactly `Authorization` was redacted.

## 4.0.5

### Patch Changes

- [#269](https://github.com/workleap/wl-telemetry/pull/269) [`0a200c0`](https://github.com/workleap/wl-telemetry/commit/0a200c0dcbb3997a4cc3857836a4c4e269c41723) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Raise the minimum `@workleap/logging` version to `2.1.0`.
- Updated dependencies [[`0a200c0`](https://github.com/workleap/wl-telemetry/commit/0a200c0dcbb3997a4cc3857836a4c4e269c41723)]:
  - @workleap-telemetry/core@2.0.7

## 4.0.4

### Patch Changes

- [#255](https://github.com/workleap/wl-telemetry/pull/255) [`ffb23a6`](https://github.com/workleap/wl-telemetry/commit/ffb23a6ee93eae1c9c4ccc5f763e09e9717a563c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Declare `@types/react` as an optional peer dependency, so the React types in the package declarations resolve under installs that link packages from outside the project, such as pnpm's global virtual store.

## 4.0.3

### Patch Changes

- [#243](https://github.com/workleap/wl-telemetry/pull/243) [`48818ad`](https://github.com/workleap/wl-telemetry/commit/48818ad89999ad2a9aae75f9516da04a3341c4a2) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.
- Updated dependencies [[`48818ad`](https://github.com/workleap/wl-telemetry/commit/48818ad89999ad2a9aae75f9516da04a3341c4a2)]:
  - @workleap-telemetry/core@2.0.6

## 4.0.2

### Patch Changes

- [#241](https://github.com/workleap/wl-telemetry/pull/241) [`7f19ea8`](https://github.com/workleap/wl-telemetry/commit/7f19ea8e3fa1d460818b26dd61beb507dd4fefd4) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`7f19ea8`](https://github.com/workleap/wl-telemetry/commit/7f19ea8e3fa1d460818b26dd61beb507dd4fefd4)]:
  - @workleap-telemetry/core@2.0.5

## 4.0.1

### Patch Changes

- [#221](https://github.com/workleap/wl-telemetry/pull/221) [`3c9332a`](https://github.com/workleap/wl-telemetry/commit/3c9332a2017626f5a3c081a83c827816e8f4623e) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.
- Updated dependencies [[`3c9332a`](https://github.com/workleap/wl-telemetry/commit/3c9332a2017626f5a3c081a83c827816e8f4623e)]:
  - @workleap-telemetry/core@2.0.4

## 4.0.0

### Major Changes

- [#216](https://github.com/workleap/wl-telemetry/pull/216) [`63681db`](https://github.com/workleap/wl-telemetry/commit/63681db29d72515f435df680acb0946ee7ff9625) Thanks [@mahmoudmoravej](https://github.com/mahmoudmoravej)! - Fixed the default user traits so they can be forwarded to `LogRocket.identify` as documented, and removed the ShareGate partner program trait.

  ## Breaking changes
  - The `isInPartnerProgram` option of `LogRocketShareGateIdentification` and the `Is In Partner Program` trait it produced have been removed.
  - `LogRocketWorkleapPlatformUserTraits` and `LogRocketShareGateUserTraits` are no longer extending `Record<string, unknown>`. The `unknown` index signature made them incompatible with LogRocket `IUserTraits` type, causing a `TS2345` error when the traits were passed to `LogRocket.identify`. They are now declared as type aliases, which means accessing an unknown trait is a compilation error rather than an `unknown` value.

  ## Improvements
  - The `microsoftUserId`, `microsoftTenantId` and `workspaceId` options of `LogRocketShareGateIdentification` are now optional. The matching traits fall back to `N/A` when no value is provided, as the correlation ids already do.
  - `LogRocketWorkleapPlatformUserTraits` now includes the `Is Executive - Compensation`, `Is Collaborator - Compensation` and `Plan Code - Compensation` traits, which `createWorkleapPlatformDefaultUserTraits` was already returning.

## 3.0.5

### Patch Changes

- [#200](https://github.com/workleap/wl-telemetry/pull/200) [`b701dfc`](https://github.com/workleap/wl-telemetry/commit/b701dfc76e24d0da147be8662291e71dc6945fad) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies to their latest versions.

- Updated dependencies [[`b701dfc`](https://github.com/workleap/wl-telemetry/commit/b701dfc76e24d0da147be8662291e71dc6945fad)]:
  - @workleap-telemetry/core@2.0.3

## 3.0.4

### Patch Changes

- [#189](https://github.com/workleap/wl-telemetry/pull/189) [`f009896`](https://github.com/workleap/wl-telemetry/commit/f0098965209846a04933c890ba77cf4f645c916c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated dependencies.

- Updated dependencies [[`f009896`](https://github.com/workleap/wl-telemetry/commit/f0098965209846a04933c890ba77cf4f645c916c)]:
  - @workleap-telemetry/core@2.0.2

## 3.0.3

### Patch Changes

- [#178](https://github.com/workleap/wl-telemetry/pull/178) [`10a7532`](https://github.com/workleap/wl-telemetry/commit/10a753252343f98b1f0a8b9dd80aea5a9e8d137c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Update dependencies.

- Updated dependencies [[`10a7532`](https://github.com/workleap/wl-telemetry/commit/10a753252343f98b1f0a8b9dd80aea5a9e8d137c)]:
  - @workleap-telemetry/core@2.0.1

## 3.0.2

### Patch Changes

- [#171](https://github.com/workleap/wl-telemetry/pull/171) [`cc9042f`](https://github.com/workleap/wl-telemetry/commit/cc9042f47ba4726c09fe9c5f12a7523954181f1d) Thanks [@claude](https://github.com/apps/claude)! - Updated dependencies to their latest versions.

## 3.0.1

### Patch Changes

- [#165](https://github.com/workleap/wl-telemetry/pull/165) [`049e75d`](https://github.com/workleap/wl-telemetry/commit/049e75d3954c8564b757bb15bf6b75c4f8e79cb7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated packages to use range version for workspace dependency versions.

## 3.0.0

### Major Changes

- [#150](https://github.com/workleap/wl-telemetry/pull/150) [`133e534`](https://github.com/workleap/wl-telemetry/commit/133e53429453d821086574789e29437001a3c0d5) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Remove deprecated global variables and functions. View [migration documentation](https://workleap.github.io/wl-telemetry/updating/logrocket/migrate-to-v3.0/).

### Patch Changes

- Updated dependencies [[`133e534`](https://github.com/workleap/wl-telemetry/commit/133e53429453d821086574789e29437001a3c0d5)]:
  - @workleap-telemetry/core@2.0.0

## 2.1.9

### Patch Changes

- [#148](https://github.com/workleap/wl-telemetry/pull/148) [`1c81d0a`](https://github.com/workleap/wl-telemetry/commit/1c81d0aa6e8ea5793b34a76a491c837748c7612b) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`1c81d0a`](https://github.com/workleap/wl-telemetry/commit/1c81d0aa6e8ea5793b34a76a491c837748c7612b)]:
  - @workleap-telemetry/core@1.0.8

## 2.1.8

### Patch Changes

- [#133](https://github.com/workleap/wl-telemetry/pull/133) [`c1bd63a`](https://github.com/workleap/wl-telemetry/commit/c1bd63a18764ac34db9a1bafcc861fc87b5ce1f7) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies.

- Updated dependencies [[`c1bd63a`](https://github.com/workleap/wl-telemetry/commit/c1bd63a18764ac34db9a1bafcc861fc87b5ce1f7)]:
  - @workleap-telemetry/core@1.0.7

## 2.1.7

### Patch Changes

- [#129](https://github.com/workleap/wl-telemetry/pull/129) [`2b3bf24`](https://github.com/workleap/wl-telemetry/commit/2b3bf24e69abdcfe33c0bd3ce09350ec4f49d9ff) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependency versions.

- Updated dependencies [[`2b3bf24`](https://github.com/workleap/wl-telemetry/commit/2b3bf24e69abdcfe33c0bd3ce09350ec4f49d9ff)]:
  - @workleap-telemetry/core@1.0.6

## 2.1.6

### Patch Changes

- Updated dependencies [[`03f399c`](https://github.com/workleap/wl-telemetry/commit/03f399c6e97579da6fa5e7cc3f754830f91c7016)]:
  - @workleap-telemetry/core@1.0.5

## 2.1.5

### Patch Changes

- [#117](https://github.com/workleap/wl-telemetry/pull/117) [`5bc65a7`](https://github.com/workleap/wl-telemetry/commit/5bc65a700b3b2066498456f470e1b914998c6bb8) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependency versions.

- Updated dependencies [[`5bc65a7`](https://github.com/workleap/wl-telemetry/commit/5bc65a700b3b2066498456f470e1b914998c6bb8)]:
  - @workleap-telemetry/core@1.0.4

## 2.1.4

### Patch Changes

- [#115](https://github.com/workleap/wl-telemetry/pull/115) [`97f3f76`](https://github.com/workleap/wl-telemetry/commit/97f3f76199231d43a56d78209e8193a781df490d) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Renamed `dontThrowOnUndefined` to `throwOnUndefined` for the hooks to retrieve the telemetry clients.

## 2.1.3

### Patch Changes

- [#111](https://github.com/workleap/wl-telemetry/pull/111) [`e146e03`](https://github.com/workleap/wl-telemetry/commit/e146e030aa9e4a624d4429e0ba4f0627153179cc) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a `NoopTelemetryClient` and added `dontThrowOnUndefined` option to the hooks to retrieve the telemetry clients.

## 2.1.2

### Patch Changes

- [#112](https://github.com/workleap/wl-telemetry/pull/112) [`5d70e28`](https://github.com/workleap/wl-telemetry/commit/5d70e286d428ee5ffcd3466924662274f97232c8) Thanks [@alexasselin008](https://github.com/alexasselin008)! - Bump versions to test OIDC publishing

- Updated dependencies [[`5d70e28`](https://github.com/workleap/wl-telemetry/commit/5d70e286d428ee5ffcd3466924662274f97232c8)]:
  - @workleap-telemetry/core@1.0.3

## 2.1.1

### Patch Changes

- [#109](https://github.com/workleap/wl-telemetry/pull/109) [`0a423ff`](https://github.com/workleap/wl-telemetry/commit/0a423ffc47baea121607283fc23aacdad43e36f9) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Fix a typing issues with the React context providers.

## 2.1.0

### Minor Changes

- [#101](https://github.com/workleap/wl-telemetry/pull/101) [`107d7ef`](https://github.com/workleap/wl-telemetry/commit/107d7efecd77470c8d13ee2ca055cf27405b31a8) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added "noop" clients for LogRocket, Honeycomb and Mixpanel.

## 2.0.2

### Patch Changes

- [#99](https://github.com/workleap/wl-telemetry/pull/99) [`0fc78f2`](https://github.com/workleap/wl-telemetry/commit/0fc78f29c914075ced4d96c916edcb78e8033983) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a MixpanelPartialClient to the core package.

- Updated dependencies [[`0fc78f2`](https://github.com/workleap/wl-telemetry/commit/0fc78f29c914075ced4d96c916edcb78e8033983)]:
  - @workleap-telemetry/core@1.0.2

## 2.0.1

### Patch Changes

- Updated dependencies [[`6666dd8`](https://github.com/workleap/wl-telemetry/commit/6666dd843eb7e9d5db3ec28b8777668e62543a1f)]:
  - @workleap-telemetry/core@1.0.1

## 2.0.0

### Major Changes

- [#86](https://github.com/workleap/wl-telemetry/pull/86) [`6d399dd`](https://github.com/workleap/wl-telemetry/commit/6d399dd6e01448a474ec098c64b185e45d9b6b5e) Thanks [@patricklafrance](https://github.com/patricklafrance)! - New API for telemetry packages and a new @workleap/telemetry umbrella package.

### Patch Changes

- Updated dependencies [[`6d399dd`](https://github.com/workleap/wl-telemetry/commit/6d399dd6e01448a474ec098c64b185e45d9b6b5e)]:
  - @workleap-telemetry/core@1.0.0

## 1.2.7

### Patch Changes

- [#83](https://github.com/workleap/wl-telemetry/pull/83) [`a7f57fd`](https://github.com/workleap/wl-telemetry/commit/a7f57fd389584438d61456e3ff62c6fc43edabeb) Thanks [@victortrinh2](https://github.com/victortrinh2)! - Add Compensation to LogRocketIdentification and adapt createDefaultUserTraits

## 1.2.6

### Patch Changes

- [#79](https://github.com/workleap/wl-telemetry/pull/79) [`7ad31c6`](https://github.com/workleap/wl-telemetry/commit/7ad31c6c317c4aad758e29862b6d06f9465b4da3) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Updated LogRocketLogger group logs by indenting the logs under the label rather than prefixing every log with the label.

## 1.2.5

### Patch Changes

- [#68](https://github.com/workleap/wl-telemetry/pull/68) [`80c1f39`](https://github.com/workleap/wl-telemetry/commit/80c1f39747ac689d6e175ff6b880a2b8c8fa9abd) Thanks [@patricklafrance](https://github.com/patricklafrance)! - LogRocketLogger refactor.

- Updated dependencies [[`80c1f39`](https://github.com/workleap/wl-telemetry/commit/80c1f39747ac689d6e175ff6b880a2b8c8fa9abd)]:
  - @workleap/telemetry@1.1.6

## 1.2.4

### Patch Changes

- [#66](https://github.com/workleap/wl-telemetry/pull/66) [`6b79793`](https://github.com/workleap/wl-telemetry/commit/6b79793e26937f562f51193aedec1a7f57b1578c) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Bumped dependencies and LogRocketLogger refactor.

- Updated dependencies [[`6b79793`](https://github.com/workleap/wl-telemetry/commit/6b79793e26937f562f51193aedec1a7f57b1578c)]:
  - @workleap/telemetry@1.1.5

## 1.2.3

### Patch Changes

- [#60](https://github.com/workleap/wl-telemetry/pull/60) [`ed078b6`](https://github.com/workleap/wl-telemetry/commit/ed078b698cfb78e9299f53d0580bf5c5751b9294) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Improved debug vs information logs.

- Updated dependencies [[`ed078b6`](https://github.com/workleap/wl-telemetry/commit/ed078b698cfb78e9299f53d0580bf5c5751b9294)]:
  - @workleap/telemetry@1.1.4

## 1.2.2

### Patch Changes

- [#58](https://github.com/workleap/wl-telemetry/pull/58) [`10d0c3f`](https://github.com/workleap/wl-telemetry/commit/10d0c3fe6e7565a2a95aeed9f3bc83274d90f1ad) Thanks [@patricklafrance](https://github.com/patricklafrance)! - LogRocketLogger object segment type is now unknown.

- Updated dependencies [[`10d0c3f`](https://github.com/workleap/wl-telemetry/commit/10d0c3fe6e7565a2a95aeed9f3bc83274d90f1ad)]:
  - @workleap/telemetry@1.1.3

## 1.2.1

### Patch Changes

- [#56](https://github.com/workleap/wl-telemetry/pull/56) [`7be6e06`](https://github.com/workleap/wl-telemetry/commit/7be6e06b0f1f42e549ff043dc9b68db91ceb8d15) Thanks [@patricklafrance](https://github.com/patricklafrance)! - LogRocket logger now supports optional segments.

- Updated dependencies [[`7be6e06`](https://github.com/workleap/wl-telemetry/commit/7be6e06b0f1f42e549ff043dc9b68db91ceb8d15)]:
  - @workleap/telemetry@1.1.2

## 1.2.0

### Minor Changes

- [#54](https://github.com/workleap/wl-telemetry/pull/54) [`79ce028`](https://github.com/workleap/wl-telemetry/commit/79ce028f2418cc43ed18017e82ce9599e97d0e40) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added support for line change segments to the LogRocket logger.

### Patch Changes

- Updated dependencies [[`79ce028`](https://github.com/workleap/wl-telemetry/commit/79ce028f2418cc43ed18017e82ce9599e97d0e40)]:
  - @workleap/telemetry@1.1.1

## 1.1.0

### Minor Changes

- [#52](https://github.com/workleap/wl-telemetry/pull/52) [`4affd67`](https://github.com/workleap/wl-telemetry/commit/4affd670d7c5c0495eb41a700e6fe9af1f9f4e0f) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Added a `loggers` option and removed the peerDependency to `@workleap/telemetry`.

### Patch Changes

- Updated dependencies [[`4affd67`](https://github.com/workleap/wl-telemetry/commit/4affd670d7c5c0495eb41a700e6fe9af1f9f4e0f)]:
  - @workleap/telemetry@1.1.0

## 1.0.1

### Patch Changes

- [#36](https://github.com/workleap/wl-telemetry/pull/36) [`85f432b`](https://github.com/workleap/wl-telemetry/commit/85f432bb1c45433d24a765da7249fef4abb949d4) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Minor fixes to the API.

## 1.0.0

### Major Changes

- [#29](https://github.com/workleap/wl-telemetry/pull/29) [`812f691`](https://github.com/workleap/wl-telemetry/commit/812f691676c60a7748b0db87e38e3b86591e2a85) Thanks [@patricklafrance](https://github.com/patricklafrance)! - Those new packages provides an integration experience for telemetry. By linking session data, performance traces, and user interactions through consistent identifiers. It becomes possible to trace a single application event across systems, from backend performance to frontend behavior to product impact. This integration streamlines will hopefully enables faster, and more informed decision-making.

  For migration instruction, visit the [migrate](https://workleap.github.io/wl-telemetry/introduction/migrate/) page.

### Patch Changes

- Updated dependencies [[`812f691`](https://github.com/workleap/wl-telemetry/commit/812f691676c60a7748b0db87e38e3b86591e2a85)]:
  - @workleap/telemetry@1.0.0
