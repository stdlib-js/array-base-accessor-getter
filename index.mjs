// Copyright (c) 2026 The Stdlib Authors. License is Apache-2.0: http://www.apache.org/licenses/LICENSE-2.0
/// <reference types="./index.d.ts" />
var t={complex128:function(t,n){return t.get(n)},complex64:function(t,n){return t.get(n)},uint64:function(t,n){return t.get(n)},int64:function(t,n){return t.get(n)},bool:function(t,n){return t.get(n)},default:function(t,n){return t.get(n)}};function n(n){var e=t[n];return"function"==typeof e?e:t.default}export{n as default};
//# sourceMappingURL=index.mjs.map
