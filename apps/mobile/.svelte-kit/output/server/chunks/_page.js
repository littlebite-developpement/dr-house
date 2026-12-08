import { j as is_array, k as get_prototype_of, o as object_prototype, s as sanitize_props, a as spread_props, b as slot, n as noop$1, l as state, r as render_effect, m as set, p as deferred, q as get$1, t as createContext, g as derived, e as ensure_array_like, u as attributes, i as stringify, v as clsx, w as bind_props, f as escape_html, c as attr, x as props_id, h as attr_style, d as attr_class, y as await_block, z as run, A as fallback, B as exclude_from_object } from "./root.js";
import { C as Container, S as SheetY } from "./SheetY.js";
import { clsx as clsx$1 } from "clsx";
import { I as Icon } from "./Icon.js";
import { P as Page, S as SheetX } from "./Page.js";
import { P as Pill, G as Glass_water } from "./pill.js";
import { C as Chevron_right } from "./chevron-right.js";
const empty = [];
function snapshot(value2, skip_warning = false, no_tojson = false) {
  return clone(value2, /* @__PURE__ */ new Map(), "", empty, null, no_tojson);
}
function clone(value2, cloned, path2, paths, original = null, no_tojson = false) {
  if (typeof value2 === "object" && value2 !== null) {
    var unwrapped = cloned.get(value2);
    if (unwrapped !== void 0) return unwrapped;
    if (value2 instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(value2)
    );
    if (value2 instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(value2)
    );
    if (is_array(value2)) {
      var copy = (
        /** @type {Snapshot<any>} */
        Array(value2.length)
      );
      cloned.set(value2, copy);
      if (original !== null) {
        cloned.set(original, copy);
      }
      for (var i = 0; i < value2.length; i += 1) {
        var element = value2[i];
        if (i in value2) {
          copy[i] = clone(element, cloned, path2, paths, null, no_tojson);
        }
      }
      return copy;
    }
    if (get_prototype_of(value2) === object_prototype) {
      copy = {};
      cloned.set(value2, copy);
      if (original !== null) {
        cloned.set(original, copy);
      }
      for (var key of Object.keys(value2)) {
        copy[key] = clone(
          // @ts-expect-error
          value2[key],
          cloned,
          path2,
          paths,
          null,
          no_tojson
        );
      }
      return copy;
    }
    if (value2 instanceof Date) {
      value2.getTime();
      return (
        /** @type {Snapshot<T>} */
        structuredClone(value2)
      );
    }
    if (typeof /** @type {T & { toJSON?: any } } */
    value2.toJSON === "function" && !no_tojson) {
      return clone(
        /** @type {T & { toJSON(): any } } */
        value2.toJSON(),
        cloned,
        path2,
        paths,
        // Associate the instance with the toJSON clone
        value2
      );
    }
  }
  if (value2 instanceof EventTarget) {
    return (
      /** @type {Snapshot<T>} */
      value2
    );
  }
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(value2)
    );
  } catch (e) {
    return (
      /** @type {Snapshot<T>} */
      value2
    );
  }
}
function Activity($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "activity" },
    $$sanitized_props,
    {
      /**
       * @component @name Activity
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjIgMTJoLTIuNDhhMiAyIDAgMCAwLTEuOTMgMS40NmwtMi4zNSA4LjM2YS4yNS4yNSAwIDAgMS0uNDggMEw5LjI0IDIuMThhLjI1LjI1IDAgMCAwLS40OCAwbC0yLjM1IDguMzZBMiAyIDAgMCAxIDQuNDkgMTJIMiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/activity
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Bed_double($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8" }],
    ["path", { "d": "M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4" }],
    ["path", { "d": "M12 4v6" }],
    ["path", { "d": "M2 18h20" }]
  ];
  Icon($$renderer, spread_props([
    { name: "bed-double" },
    $$sanitized_props,
    {
      /**
       * @component @name BedDouble
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMiAyMHYtOGEyIDIgMCAwIDEgMi0yaDE2YTIgMiAwIDAgMSAyIDJ2OCIgLz4KICA8cGF0aCBkPSJNNCAxMFY2YTIgMiAwIDAgMSAyLTJoMTJhMiAyIDAgMCAxIDIgMnY0IiAvPgogIDxwYXRoIGQ9Ik0xMiA0djYiIC8+CiAgPHBhdGggZD0iTTIgMThoMjAiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/bed-double
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Calendar_days($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M8 2v4" }],
    ["path", { "d": "M16 2v4" }],
    [
      "rect",
      { "width": "18", "height": "18", "x": "3", "y": "4", "rx": "2" }
    ],
    ["path", { "d": "M3 10h18" }],
    ["path", { "d": "M8 14h.01" }],
    ["path", { "d": "M12 14h.01" }],
    ["path", { "d": "M16 14h.01" }],
    ["path", { "d": "M8 18h.01" }],
    ["path", { "d": "M12 18h.01" }],
    ["path", { "d": "M16 18h.01" }]
  ];
  Icon($$renderer, spread_props([
    { name: "calendar-days" },
    $$sanitized_props,
    {
      /**
       * @component @name CalendarDays
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNOCAydjQiIC8+CiAgPHBhdGggZD0iTTE2IDJ2NCIgLz4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjQiIHJ4PSIyIiAvPgogIDxwYXRoIGQ9Ik0zIDEwaDE4IiAvPgogIDxwYXRoIGQ9Ik04IDE0aC4wMSIgLz4KICA8cGF0aCBkPSJNMTIgMTRoLjAxIiAvPgogIDxwYXRoIGQ9Ik0xNiAxNGguMDEiIC8+CiAgPHBhdGggZD0iTTggMThoLjAxIiAvPgogIDxwYXRoIGQ9Ik0xMiAxOGguMDEiIC8+CiAgPHBhdGggZD0iTTE2IDE4aC4wMSIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/calendar-days
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Droplet($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "droplet" },
    $$sanitized_props,
    {
      /**
       * @component @name Droplet
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgMjJhNyA3IDAgMCAwIDctN2MwLTItMS0zLjktMy01LjVzLTMuNS00LTQtNi41Yy0uNSAyLjUtMiA0LjktNCA2LjVDNiAxMS4xIDUgMTMgNSAxNWE3IDcgMCAwIDAgNyA3eiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/droplet
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Flame($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "flame" },
    $$sanitized_props,
    {
      /**
       * @component @name Flame
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgM3ExIDQgNCA2LjV0MyA1LjVhMSAxIDAgMCAxLTE0IDAgNSA1IDAgMCAxIDEtMyAxIDEgMCAwIDAgNSAwYzAtMi0xLjUtMy0xLjUtNXEwLTIgMi41LTQiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/flame
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Footprints($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z"
      }
    ],
    [
      "path",
      {
        "d": "M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z"
      }
    ],
    ["path", { "d": "M16 17h4" }],
    ["path", { "d": "M4 13h4" }]
  ];
  Icon($$renderer, spread_props([
    { name: "footprints" },
    $$sanitized_props,
    {
      /**
       * @component @name Footprints
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCAxNnYtMi4zOEM0IDExLjUgMi45NyAxMC41IDMgOGMuMDMtMi43MiAxLjQ5LTYgNC41LTZDOS4zNyAyIDEwIDMuOCAxMCA1LjVjMCAzLjExLTIgNS42Ni0yIDguNjhWMTZhMiAyIDAgMSAxLTQgMFoiIC8+CiAgPHBhdGggZD0iTTIwIDIwdi0yLjM4YzAtMi4xMiAxLjAzLTMuMTIgMS01LjYyLS4wMy0yLjcyLTEuNDktNi00LjUtNkMxNC42MyA2IDE0IDcuOCAxNCA5LjVjMCAzLjExIDIgNS42NiAyIDguNjhWMjBhMiAyIDAgMSAwIDQgMFoiIC8+CiAgPHBhdGggZD0iTTE2IDE3aDQiIC8+CiAgPHBhdGggZD0iTTQgMTNoNCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/footprints
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Heart_pulse($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"
      }
    ],
    ["path", { "d": "M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" }]
  ];
  Icon($$renderer, spread_props([
    { name: "heart-pulse" },
    $$sanitized_props,
    {
      /**
       * @component @name HeartPulse
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMiA5LjVhNS41IDUuNSAwIDAgMSA5LjU5MS0zLjY3Ni41Ni41NiAwIDAgMCAuODE4IDBBNS40OSA1LjQ5IDAgMCAxIDIyIDkuNWMwIDIuMjktMS41IDQtMyA1LjVsLTUuNDkyIDUuMzEzYTIgMiAwIDAgMS0zIC4wMTlMNSAxNWMtMS41LTEuNS0zLTMuMi0zLTUuNSIgLz4KICA8cGF0aCBkPSJNMy4yMiAxM0g5LjVsLjUtMSAyIDQuNSAyLTcgMS41IDMuNWg1LjI3IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/heart-pulse
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Layout_dashboard($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "rect",
      { "width": "7", "height": "9", "x": "3", "y": "3", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "5", "x": "14", "y": "3", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "9", "x": "14", "y": "12", "rx": "1" }
    ],
    [
      "rect",
      { "width": "7", "height": "5", "x": "3", "y": "16", "rx": "1" }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "layout-dashboard" },
    $$sanitized_props,
    {
      /**
       * @component @name LayoutDashboard
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI5IiB4PSIzIiB5PSIzIiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI1IiB4PSIxNCIgeT0iMyIgcng9IjEiIC8+CiAgPHJlY3Qgd2lkdGg9IjciIGhlaWdodD0iOSIgeD0iMTQiIHk9IjEyIiByeD0iMSIgLz4KICA8cmVjdCB3aWR0aD0iNyIgaGVpZ2h0PSI1IiB4PSIzIiB5PSIxNiIgcng9IjEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/layout-dashboard
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Map_pin($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
      }
    ],
    ["circle", { "cx": "12", "cy": "10", "r": "3" }]
  ];
  Icon($$renderer, spread_props([
    { name: "map-pin" },
    $$sanitized_props,
    {
      /**
       * @component @name MapPin
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgMTBjMCA0Ljk5My01LjUzOSAxMC4xOTMtNy4zOTkgMTEuNzk5YTEgMSAwIDAgMS0xLjIwMiAwQzkuNTM5IDIwLjE5MyA0IDE0Ljk5MyA0IDEwYTggOCAwIDAgMSAxNiAwIiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/map-pin
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Scale($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M12 3v18" }],
    ["path", { "d": "m19 8 3 8a5 5 0 0 1-6 0zV7" }],
    ["path", { "d": "M3 7h1a17 17 0 0 0 8-2 17 17 0 0 0 8 2h1" }],
    ["path", { "d": "m5 8 3 8a5 5 0 0 1-6 0zV7" }],
    ["path", { "d": "M7 21h10" }]
  ];
  Icon($$renderer, spread_props([
    { name: "scale" },
    $$sanitized_props,
    {
      /**
       * @component @name Scale
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgM3YxOCIgLz4KICA8cGF0aCBkPSJtMTkgOCAzIDhhNSA1IDAgMCAxLTYgMHpWNyIgLz4KICA8cGF0aCBkPSJNMyA3aDFhMTcgMTcgMCAwIDAgOC0yIDE3IDE3IDAgMCAwIDggMmgxIiAvPgogIDxwYXRoIGQ9Im01IDggMyA4YTUgNSAwIDAgMS02IDB6VjciIC8+CiAgPHBhdGggZD0iTTcgMjFoMTAiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/scale
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Square($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "rect",
      { "width": "18", "height": "18", "x": "3", "y": "3", "rx": "2" }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "square" },
    $$sanitized_props,
    {
      /**
       * @component @name Square
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTgiIGhlaWdodD0iMTgiIHg9IjMiIHk9IjMiIHJ4PSIyIiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/square
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
function Syringe($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "m18 2 4 4" }],
    ["path", { "d": "m17 7 3-3" }],
    [
      "path",
      {
        "d": "M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5"
      }
    ],
    ["path", { "d": "m9 11 4 4" }],
    ["path", { "d": "m5 19-3 3" }],
    ["path", { "d": "m14 4 6 6" }]
  ];
  Icon($$renderer, spread_props([
    { name: "syringe" },
    $$sanitized_props,
    {
      /**
       * @component @name Syringe
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMTggMiA0IDQiIC8+CiAgPHBhdGggZD0ibTE3IDcgMy0zIiAvPgogIDxwYXRoIGQ9Ik0xOSA5IDguNyAxOS4zYy0xIDEtMi41IDEtMy40IDBsLS42LS42Yy0xLTEtMS0yLjUgMC0zLjRMMTUgNSIgLz4KICA8cGF0aCBkPSJtOSAxMSA0IDQiIC8+CiAgPHBhdGggZD0ibTUgMTktMyAzIiAvPgogIDxwYXRoIGQ9Im0xNCA0IDYgNiIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/syringe
       * @see https://lucide.dev/guide/packages/lucide-svelte - Documentation
       *
       * @param {Object} props - Lucide icons props and any valid SVG attribute
       * @returns {FunctionalComponent} Svelte component
       *
       */
      iconNode,
      children: ($$renderer2) => {
        $$renderer2.push(`<!--[-->`);
        slot($$renderer2, $$props, "default", {});
        $$renderer2.push(`<!--]-->`);
      },
      $$slots: { default: true }
    }
  ]));
}
const linear$3 = (x2) => x2;
function fade(node, { delay = 0, duration = 400, easing = linear$3 } = {}) {
  const o = +getComputedStyle(node).opacity;
  return {
    delay,
    duration,
    easing,
    css: (t) => `opacity: ${t * o}`
  };
}
function linear$2(t) {
  return t;
}
function cubicInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 0.5 * Math.pow(2 * t - 2, 3) + 1;
}
function cubicIn(t) {
  return t * t * t;
}
function ascending(a, b) {
  return a == null || b == null ? NaN : a < b ? -1 : a > b ? 1 : a >= b ? 0 : NaN;
}
function descending(a, b) {
  return a == null || b == null ? NaN : b < a ? -1 : b > a ? 1 : b >= a ? 0 : NaN;
}
function bisector(f2) {
  let compare1, compare2, delta;
  if (f2.length !== 2) {
    compare1 = ascending;
    compare2 = (d, x2) => ascending(f2(d), x2);
    delta = (d, x2) => f2(d) - x2;
  } else {
    compare1 = f2 === ascending || f2 === descending ? f2 : zero$1;
    compare2 = f2;
    delta = f2;
  }
  function left(a, x2, lo = 0, hi = a.length) {
    if (lo < hi) {
      if (compare1(x2, x2) !== 0) return hi;
      do {
        const mid = lo + hi >>> 1;
        if (compare2(a[mid], x2) < 0) lo = mid + 1;
        else hi = mid;
      } while (lo < hi);
    }
    return lo;
  }
  function right(a, x2, lo = 0, hi = a.length) {
    if (lo < hi) {
      if (compare1(x2, x2) !== 0) return hi;
      do {
        const mid = lo + hi >>> 1;
        if (compare2(a[mid], x2) <= 0) lo = mid + 1;
        else hi = mid;
      } while (lo < hi);
    }
    return lo;
  }
  function center(a, x2, lo = 0, hi = a.length) {
    const i = left(a, x2, lo, hi - 1);
    return i > lo && delta(a[i - 1], x2) > -delta(a[i], x2) ? i - 1 : i;
  }
  return { left, center, right };
}
function zero$1() {
  return 0;
}
function number$3(x2) {
  return x2 === null ? NaN : +x2;
}
function* numbers(values, valueof) {
  {
    for (let value2 of values) {
      if (value2 != null && (value2 = +value2) >= value2) {
        yield value2;
      }
    }
  }
}
const ascendingBisect = bisector(ascending);
const bisectRight = ascendingBisect.right;
bisector(number$3).center;
function extent(values, valueof) {
  let min2;
  let max2;
  if (valueof === void 0) {
    for (const value2 of values) {
      if (value2 != null) {
        if (min2 === void 0) {
          if (value2 >= value2) min2 = max2 = value2;
        } else {
          if (min2 > value2) min2 = value2;
          if (max2 < value2) max2 = value2;
        }
      }
    }
  } else {
    let index = -1;
    for (let value2 of values) {
      if ((value2 = valueof(value2, ++index, values)) != null) {
        if (min2 === void 0) {
          if (value2 >= value2) min2 = max2 = value2;
        } else {
          if (min2 > value2) min2 = value2;
          if (max2 < value2) max2 = value2;
        }
      }
    }
  }
  return [min2, max2];
}
class Adder {
  constructor() {
    this._partials = new Float64Array(32);
    this._n = 0;
  }
  add(x2) {
    const p = this._partials;
    let i = 0;
    for (let j = 0; j < this._n && j < 32; j++) {
      const y2 = p[j], hi = x2 + y2, lo = Math.abs(x2) < Math.abs(y2) ? x2 - (hi - y2) : y2 - (hi - x2);
      if (lo) p[i++] = lo;
      x2 = hi;
    }
    p[i] = x2;
    this._n = i + 1;
    return this;
  }
  valueOf() {
    const p = this._partials;
    let n = this._n, x2, y2, lo, hi = 0;
    if (n > 0) {
      hi = p[--n];
      while (n > 0) {
        x2 = hi;
        y2 = p[--n];
        hi = x2 + y2;
        lo = y2 - (hi - x2);
        if (lo) break;
      }
      if (n > 0 && (lo < 0 && p[n - 1] < 0 || lo > 0 && p[n - 1] > 0)) {
        y2 = lo * 2;
        x2 = hi + y2;
        if (y2 == x2 - hi) hi = x2;
      }
    }
    return hi;
  }
}
class InternMap extends Map {
  constructor(entries2, key = keyof) {
    super();
    Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: key } });
    if (entries2 != null) for (const [key2, value2] of entries2) this.set(key2, value2);
  }
  get(key) {
    return super.get(intern_get(this, key));
  }
  has(key) {
    return super.has(intern_get(this, key));
  }
  set(key, value2) {
    return super.set(intern_set(this, key), value2);
  }
  delete(key) {
    return super.delete(intern_delete(this, key));
  }
}
class InternSet extends Set {
  constructor(values, key = keyof) {
    super();
    Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: key } });
    if (values != null) for (const value2 of values) this.add(value2);
  }
  has(value2) {
    return super.has(intern_get(this, value2));
  }
  add(value2) {
    return super.add(intern_set(this, value2));
  }
  delete(value2) {
    return super.delete(intern_delete(this, value2));
  }
}
function intern_get({ _intern, _key }, value2) {
  const key = _key(value2);
  return _intern.has(key) ? _intern.get(key) : value2;
}
function intern_set({ _intern, _key }, value2) {
  const key = _key(value2);
  if (_intern.has(key)) return _intern.get(key);
  _intern.set(key, value2);
  return value2;
}
function intern_delete({ _intern, _key }, value2) {
  const key = _key(value2);
  if (_intern.has(key)) {
    value2 = _intern.get(key);
    _intern.delete(key);
  }
  return value2;
}
function keyof(value2) {
  return value2 !== null && typeof value2 === "object" ? value2.valueOf() : value2;
}
function identity$3(x2) {
  return x2;
}
function group(values, ...keys2) {
  return nest(values, identity$3, identity$3, keys2);
}
function nest(values, map2, reduce, keys2) {
  return (function regroup(values2, i) {
    if (i >= keys2.length) return reduce(values2);
    const groups = new InternMap();
    const keyof2 = keys2[i++];
    let index = -1;
    for (const value2 of values2) {
      const key = keyof2(value2, ++index, values2);
      const group2 = groups.get(key);
      if (group2) group2.push(value2);
      else groups.set(key, [value2]);
    }
    for (const [key, values3] of groups) {
      groups.set(key, regroup(values3, i));
    }
    return map2(groups);
  })(values, 0);
}
function compareDefined(compare = ascending) {
  if (compare === ascending) return ascendingDefined;
  if (typeof compare !== "function") throw new TypeError("compare is not a function");
  return (a, b) => {
    const x2 = compare(a, b);
    if (x2 || x2 === 0) return x2;
    return (compare(b, b) === 0) - (compare(a, a) === 0);
  };
}
function ascendingDefined(a, b) {
  return (a == null || !(a >= a)) - (b == null || !(b >= b)) || (a < b ? -1 : a > b ? 1 : 0);
}
const e10 = Math.sqrt(50), e5 = Math.sqrt(10), e2 = Math.sqrt(2);
function tickSpec(start, stop, count) {
  const step2 = (stop - start) / Math.max(0, count), power = Math.floor(Math.log10(step2)), error = step2 / Math.pow(10, power), factor = error >= e10 ? 10 : error >= e5 ? 5 : error >= e2 ? 2 : 1;
  let i1, i2, inc;
  if (power < 0) {
    inc = Math.pow(10, -power) / factor;
    i1 = Math.round(start * inc);
    i2 = Math.round(stop * inc);
    if (i1 / inc < start) ++i1;
    if (i2 / inc > stop) --i2;
    inc = -inc;
  } else {
    inc = Math.pow(10, power) * factor;
    i1 = Math.round(start / inc);
    i2 = Math.round(stop / inc);
    if (i1 * inc < start) ++i1;
    if (i2 * inc > stop) --i2;
  }
  if (i2 < i1 && 0.5 <= count && count < 2) return tickSpec(start, stop, count * 2);
  return [i1, i2, inc];
}
function ticks(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  if (!(count > 0)) return [];
  if (start === stop) return [start];
  const reverse = stop < start, [i1, i2, inc] = reverse ? tickSpec(stop, start, count) : tickSpec(start, stop, count);
  if (!(i2 >= i1)) return [];
  const n = i2 - i1 + 1, ticks2 = new Array(n);
  if (reverse) {
    if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) / -inc;
    else for (let i = 0; i < n; ++i) ticks2[i] = (i2 - i) * inc;
  } else {
    if (inc < 0) for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) / -inc;
    else for (let i = 0; i < n; ++i) ticks2[i] = (i1 + i) * inc;
  }
  return ticks2;
}
function tickIncrement(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  return tickSpec(start, stop, count)[2];
}
function tickStep(start, stop, count) {
  stop = +stop, start = +start, count = +count;
  const reverse = stop < start, inc = reverse ? tickIncrement(stop, start, count) : tickIncrement(start, stop, count);
  return (reverse ? -1 : 1) * (inc < 0 ? 1 / -inc : inc);
}
function max$1(values, valueof) {
  let max2;
  {
    for (const value2 of values) {
      if (value2 != null && (max2 < value2 || max2 === void 0 && value2 >= value2)) {
        max2 = value2;
      }
    }
  }
  return max2;
}
function min$1(values, valueof) {
  let min2;
  {
    for (const value2 of values) {
      if (value2 != null && (min2 > value2 || min2 === void 0 && value2 >= value2)) {
        min2 = value2;
      }
    }
  }
  return min2;
}
function quickselect(array2, k, left = 0, right = Infinity, compare) {
  k = Math.floor(k);
  left = Math.floor(Math.max(0, left));
  right = Math.floor(Math.min(array2.length - 1, right));
  if (!(left <= k && k <= right)) return array2;
  compare = compare === void 0 ? ascendingDefined : compareDefined(compare);
  while (right > left) {
    if (right - left > 600) {
      const n = right - left + 1;
      const m = k - left + 1;
      const z = Math.log(n);
      const s = 0.5 * Math.exp(2 * z / 3);
      const sd = 0.5 * Math.sqrt(z * s * (n - s) / n) * (m - n / 2 < 0 ? -1 : 1);
      const newLeft = Math.max(left, Math.floor(k - m * s / n + sd));
      const newRight = Math.min(right, Math.floor(k + (n - m) * s / n + sd));
      quickselect(array2, k, newLeft, newRight, compare);
    }
    const t = array2[k];
    let i = left;
    let j = right;
    swap(array2, left, k);
    if (compare(array2[right], t) > 0) swap(array2, left, right);
    while (i < j) {
      swap(array2, i, j), ++i, --j;
      while (compare(array2[i], t) < 0) ++i;
      while (compare(array2[j], t) > 0) --j;
    }
    if (compare(array2[left], t) === 0) swap(array2, left, j);
    else ++j, swap(array2, j, right);
    if (j <= k) left = j + 1;
    if (k <= j) right = j - 1;
  }
  return array2;
}
function swap(array2, i, j) {
  const t = array2[i];
  array2[i] = array2[j];
  array2[j] = t;
}
function greatest(values, compare = ascending) {
  let max2;
  let defined = false;
  if (compare.length === 1) {
    let maxValue;
    for (const element of values) {
      const value2 = compare(element);
      if (defined ? ascending(value2, maxValue) > 0 : ascending(value2, value2) === 0) {
        max2 = element;
        maxValue = value2;
        defined = true;
      }
    }
  } else {
    for (const value2 of values) {
      if (defined ? compare(value2, max2) > 0 : compare(value2, value2) === 0) {
        max2 = value2;
        defined = true;
      }
    }
  }
  return max2;
}
function quantile(values, p, valueof) {
  values = Float64Array.from(numbers(values));
  if (!(n = values.length) || isNaN(p = +p)) return;
  if (p <= 0 || n < 2) return min$1(values);
  if (p >= 1) return max$1(values);
  var n, i = (n - 1) * p, i0 = Math.floor(i), value0 = max$1(quickselect(values, i0).subarray(0, i0 + 1)), value1 = min$1(values.subarray(i0 + 1));
  return value0 + (value1 - value0) * (i - i0);
}
function* flatten(arrays) {
  for (const array2 of arrays) {
    yield* array2;
  }
}
function merge$1(arrays) {
  return Array.from(flatten(arrays));
}
function range$1(start, stop, step2) {
  start = +start, stop = +stop, step2 = (n = arguments.length) < 2 ? (stop = start, start = 0, 1) : n < 3 ? 1 : +step2;
  var i = -1, n = Math.max(0, Math.ceil((stop - start) / step2)) | 0, range2 = new Array(n);
  while (++i < n) {
    range2[i] = start + i * step2;
  }
  return range2;
}
function sum(values, valueof) {
  let sum2 = 0;
  if (valueof === void 0) {
    for (let value2 of values) {
      if (value2 = +value2) {
        sum2 += value2;
      }
    }
  } else {
    let index = -1;
    for (let value2 of values) {
      if (value2 = +valueof(value2, ++index, values)) {
        sum2 += value2;
      }
    }
  }
  return sum2;
}
function parsePath(path2) {
  if (path2 === "") {
    return [""];
  }
  const segments = [];
  let current = "";
  let i = 0;
  while (i < path2.length) {
    const char = path2[i];
    if (char === ".") {
      if (current) {
        segments.push(current);
        current = "";
      }
      i++;
      continue;
    }
    if (char === "[") {
      if (current) {
        segments.push(current);
        current = "";
      }
      i++;
      if (path2[i] === '"' || path2[i] === "'") {
        const quote = path2[i];
        i++;
        let key = "";
        while (i < path2.length && path2[i] !== quote) {
          key += path2[i];
          i++;
        }
        segments.push(key);
        i += 2;
        continue;
      }
      let index = "";
      while (i < path2.length && path2[i] !== "]") {
        index += path2[i];
        i++;
      }
      segments.push(parseInt(index, 10));
      i++;
      continue;
    }
    current += char;
    i++;
  }
  if (current) {
    segments.push(current);
  }
  return segments;
}
function get(obj, propsArg, defaultValue) {
  if (!obj) {
    return defaultValue;
  }
  let props;
  if (Array.isArray(propsArg)) {
    props = propsArg.slice(0);
  } else if (typeof propsArg === "string") {
    props = parsePath(propsArg);
  } else if (typeof propsArg === "symbol") {
    props = [propsArg];
  } else if (typeof propsArg === "number") {
    props = [propsArg];
  } else {
    throw new Error("props arg must be an array, a string, a number or a symbol");
  }
  let result = obj;
  while (props.length) {
    const prop = props.shift();
    if (!result) {
      return defaultValue;
    }
    result = result[prop];
    if (result === void 0) {
      return defaultValue;
    }
  }
  return result;
}
function isObject(value2) {
  return typeof value2 === "object" && value2 !== null;
}
function isPlainObject$1(value2) {
  if (typeof value2 !== "object" || value2 === null)
    return false;
  const proto = Object.getPrototypeOf(value2);
  return proto === null || proto === Object.prototype;
}
function mergeOne(target, source, customizer) {
  if (!isObject(target) || !isObject(source))
    return target;
  for (const key in source) {
    const srcVal = source[key];
    const tgtVal = target[key];
    if (customizer) {
      const custom8 = customizer(tgtVal, srcVal, key);
      if (custom8 !== void 0) {
        target[key] = custom8;
        continue;
      }
    }
    if (Array.isArray(srcVal)) {
      if (!Array.isArray(tgtVal))
        target[key] = [];
      srcVal.forEach((item, i) => {
        if (isPlainObject$1(item) && isPlainObject$1(target[key][i])) {
          target[key][i] = mergeOne(target[key][i], item, customizer);
        } else {
          target[key][i] = item;
        }
      });
    } else if (isPlainObject$1(srcVal)) {
      if (!isPlainObject$1(tgtVal))
        target[key] = {};
      mergeOne(target[key], srcVal, customizer);
    } else {
      target[key] = srcVal;
    }
  }
  return target;
}
function mergeWith(target, ...args) {
  const last = args[args.length - 1];
  const hasCustomizer = typeof last === "function";
  const customizer = hasCustomizer ? last : void 0;
  const sources = hasCustomizer ? args.slice(0, -1) : args;
  for (const source of sources) {
    if (source)
      mergeOne(target, source, customizer);
  }
  return target;
}
function merge(target, ...sources) {
  for (const source of sources) {
    if (source)
      mergeOne(target, source);
  }
  return target;
}
function defaultsDeep(target, ...sources) {
  return mergeWith(target, ...sources, (objValue, srcValue) => {
    if (objValue !== void 0) {
      if (isPlainObject$1(objValue) && isPlainObject$1(srcValue)) {
        return void 0;
      }
      return objValue;
    }
    return void 0;
  });
}
function keys(o) {
  return Object.keys(o);
}
function entries(o) {
  if (o instanceof Map)
    return Array.from(o.entries());
  return Object.entries(o);
}
function fromEntries(entries2) {
  return Object.fromEntries(entries2);
}
function isLiteralObject(obj) {
  return obj && typeof obj === "object" && obj.constructor === Object;
}
function propAccessor(prop) {
  return typeof prop === "function" ? prop : typeof prop === "string" ? (d) => get(d, prop) : (x2) => x2;
}
var objIdMap = /* @__PURE__ */ new WeakMap(), objectCount = 0;
function objectId(object2) {
  if (!objIdMap.has(object2))
    objIdMap.set(object2, ++objectCount);
  return objIdMap.get(object2);
}
function omitNil(obj) {
  if (keys.length === 0) {
    return obj;
  } else {
    return fromEntries(entries(obj).filter(([key, value2]) => value2 != null));
  }
}
function unique(values) {
  return Array.from(new Set(values));
}
function greatestAbs(array2) {
  return greatest(array2, (a, b) => Math.abs(a) - Math.abs(b));
}
const t0$1 = /* @__PURE__ */ new Date(), t1$1 = /* @__PURE__ */ new Date();
function timeInterval$1(floori, offseti, count, field) {
  function interval(date2) {
    return floori(date2 = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+date2)), date2;
  }
  interval.floor = (date2) => {
    return floori(date2 = /* @__PURE__ */ new Date(+date2)), date2;
  };
  interval.ceil = (date2) => {
    return floori(date2 = new Date(date2 - 1)), offseti(date2, 1), floori(date2), date2;
  };
  interval.round = (date2) => {
    const d0 = interval(date2), d1 = interval.ceil(date2);
    return date2 - d0 < d1 - date2 ? d0 : d1;
  };
  interval.offset = (date2, step2) => {
    return offseti(date2 = /* @__PURE__ */ new Date(+date2), step2 == null ? 1 : Math.floor(step2)), date2;
  };
  interval.range = (start, stop, step2) => {
    const range2 = [];
    start = interval.ceil(start);
    step2 = step2 == null ? 1 : Math.floor(step2);
    if (!(start < stop) || !(step2 > 0)) return range2;
    let previous;
    do
      range2.push(previous = /* @__PURE__ */ new Date(+start)), offseti(start, step2), floori(start);
    while (previous < start && start < stop);
    return range2;
  };
  interval.filter = (test) => {
    return timeInterval$1((date2) => {
      if (date2 >= date2) while (floori(date2), !test(date2)) date2.setTime(date2 - 1);
    }, (date2, step2) => {
      if (date2 >= date2) {
        if (step2 < 0) while (++step2 <= 0) {
          while (offseti(date2, -1), !test(date2)) {
          }
        }
        else while (--step2 >= 0) {
          while (offseti(date2, 1), !test(date2)) {
          }
        }
      }
    });
  };
  if (count) {
    interval.count = (start, end) => {
      t0$1.setTime(+start), t1$1.setTime(+end);
      floori(t0$1), floori(t1$1);
      return Math.floor(count(t0$1, t1$1));
    };
    interval.every = (step2) => {
      step2 = Math.floor(step2);
      return !isFinite(step2) || !(step2 > 0) ? null : !(step2 > 1) ? interval : interval.filter(field ? (d) => field(d) % step2 === 0 : (d) => interval.count(0, d) % step2 === 0);
    };
  }
  return interval;
}
const millisecond = timeInterval$1(() => {
}, (date2, step2) => {
  date2.setTime(+date2 + step2);
}, (start, end) => {
  return end - start;
});
millisecond.every = (k) => {
  k = Math.floor(k);
  if (!isFinite(k) || !(k > 0)) return null;
  if (!(k > 1)) return millisecond;
  return timeInterval$1((date2) => {
    date2.setTime(Math.floor(date2 / k) * k);
  }, (date2, step2) => {
    date2.setTime(+date2 + step2 * k);
  }, (start, end) => {
    return (end - start) / k;
  });
};
millisecond.range;
const durationSecond = 1e3;
const durationMinute = durationSecond * 60;
const durationHour = durationMinute * 60;
const durationDay = durationHour * 24;
const durationWeek = durationDay * 7;
const durationMonth = durationDay * 30;
const durationYear = durationDay * 365;
const second = timeInterval$1((date2) => {
  date2.setTime(date2 - date2.getMilliseconds());
}, (date2, step2) => {
  date2.setTime(+date2 + step2 * durationSecond);
}, (start, end) => {
  return (end - start) / durationSecond;
}, (date2) => {
  return date2.getUTCSeconds();
});
second.range;
const timeMinute = timeInterval$1((date2) => {
  date2.setTime(date2 - date2.getMilliseconds() - date2.getSeconds() * durationSecond);
}, (date2, step2) => {
  date2.setTime(+date2 + step2 * durationMinute);
}, (start, end) => {
  return (end - start) / durationMinute;
}, (date2) => {
  return date2.getMinutes();
});
timeMinute.range;
const utcMinute = timeInterval$1((date2) => {
  date2.setUTCSeconds(0, 0);
}, (date2, step2) => {
  date2.setTime(+date2 + step2 * durationMinute);
}, (start, end) => {
  return (end - start) / durationMinute;
}, (date2) => {
  return date2.getUTCMinutes();
});
utcMinute.range;
const timeHour = timeInterval$1((date2) => {
  date2.setTime(date2 - date2.getMilliseconds() - date2.getSeconds() * durationSecond - date2.getMinutes() * durationMinute);
}, (date2, step2) => {
  date2.setTime(+date2 + step2 * durationHour);
}, (start, end) => {
  return (end - start) / durationHour;
}, (date2) => {
  return date2.getHours();
});
timeHour.range;
const utcHour = timeInterval$1((date2) => {
  date2.setUTCMinutes(0, 0, 0);
}, (date2, step2) => {
  date2.setTime(+date2 + step2 * durationHour);
}, (start, end) => {
  return (end - start) / durationHour;
}, (date2) => {
  return date2.getUTCHours();
});
utcHour.range;
const timeDay = timeInterval$1(
  (date2) => date2.setHours(0, 0, 0, 0),
  (date2, step2) => date2.setDate(date2.getDate() + step2),
  (start, end) => (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationDay,
  (date2) => date2.getDate() - 1
);
timeDay.range;
const utcDay = timeInterval$1((date2) => {
  date2.setUTCHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setUTCDate(date2.getUTCDate() + step2);
}, (start, end) => {
  return (end - start) / durationDay;
}, (date2) => {
  return date2.getUTCDate() - 1;
});
utcDay.range;
const unixDay = timeInterval$1((date2) => {
  date2.setUTCHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setUTCDate(date2.getUTCDate() + step2);
}, (start, end) => {
  return (end - start) / durationDay;
}, (date2) => {
  return Math.floor(date2 / durationDay);
});
unixDay.range;
function timeWeekday(i) {
  return timeInterval$1((date2) => {
    date2.setDate(date2.getDate() - (date2.getDay() + 7 - i) % 7);
    date2.setHours(0, 0, 0, 0);
  }, (date2, step2) => {
    date2.setDate(date2.getDate() + step2 * 7);
  }, (start, end) => {
    return (end - start - (end.getTimezoneOffset() - start.getTimezoneOffset()) * durationMinute) / durationWeek;
  });
}
const timeSunday = timeWeekday(0);
const timeMonday = timeWeekday(1);
const timeTuesday = timeWeekday(2);
const timeWednesday = timeWeekday(3);
const timeThursday = timeWeekday(4);
const timeFriday = timeWeekday(5);
const timeSaturday = timeWeekday(6);
timeSunday.range;
timeMonday.range;
timeTuesday.range;
timeWednesday.range;
timeThursday.range;
timeFriday.range;
timeSaturday.range;
function utcWeekday(i) {
  return timeInterval$1((date2) => {
    date2.setUTCDate(date2.getUTCDate() - (date2.getUTCDay() + 7 - i) % 7);
    date2.setUTCHours(0, 0, 0, 0);
  }, (date2, step2) => {
    date2.setUTCDate(date2.getUTCDate() + step2 * 7);
  }, (start, end) => {
    return (end - start) / durationWeek;
  });
}
const utcSunday = utcWeekday(0);
const utcMonday = utcWeekday(1);
const utcTuesday = utcWeekday(2);
const utcWednesday = utcWeekday(3);
const utcThursday = utcWeekday(4);
const utcFriday = utcWeekday(5);
const utcSaturday = utcWeekday(6);
utcSunday.range;
utcMonday.range;
utcTuesday.range;
utcWednesday.range;
utcThursday.range;
utcFriday.range;
utcSaturday.range;
const timeMonth = timeInterval$1((date2) => {
  date2.setDate(1);
  date2.setHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setMonth(date2.getMonth() + step2);
}, (start, end) => {
  return end.getMonth() - start.getMonth() + (end.getFullYear() - start.getFullYear()) * 12;
}, (date2) => {
  return date2.getMonth();
});
timeMonth.range;
const utcMonth = timeInterval$1((date2) => {
  date2.setUTCDate(1);
  date2.setUTCHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setUTCMonth(date2.getUTCMonth() + step2);
}, (start, end) => {
  return end.getUTCMonth() - start.getUTCMonth() + (end.getUTCFullYear() - start.getUTCFullYear()) * 12;
}, (date2) => {
  return date2.getUTCMonth();
});
utcMonth.range;
const timeYear = timeInterval$1((date2) => {
  date2.setMonth(0, 1);
  date2.setHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setFullYear(date2.getFullYear() + step2);
}, (start, end) => {
  return end.getFullYear() - start.getFullYear();
}, (date2) => {
  return date2.getFullYear();
});
timeYear.every = (k) => {
  return !isFinite(k = Math.floor(k)) || !(k > 0) ? null : timeInterval$1((date2) => {
    date2.setFullYear(Math.floor(date2.getFullYear() / k) * k);
    date2.setMonth(0, 1);
    date2.setHours(0, 0, 0, 0);
  }, (date2, step2) => {
    date2.setFullYear(date2.getFullYear() + step2 * k);
  });
};
timeYear.range;
const utcYear = timeInterval$1((date2) => {
  date2.setUTCMonth(0, 1);
  date2.setUTCHours(0, 0, 0, 0);
}, (date2, step2) => {
  date2.setUTCFullYear(date2.getUTCFullYear() + step2);
}, (start, end) => {
  return end.getUTCFullYear() - start.getUTCFullYear();
}, (date2) => {
  return date2.getUTCFullYear();
});
utcYear.every = (k) => {
  return !isFinite(k = Math.floor(k)) || !(k > 0) ? null : timeInterval$1((date2) => {
    date2.setUTCFullYear(Math.floor(date2.getUTCFullYear() / k) * k);
    date2.setUTCMonth(0, 1);
    date2.setUTCHours(0, 0, 0, 0);
  }, (date2, step2) => {
    date2.setUTCFullYear(date2.getUTCFullYear() + step2 * k);
  });
};
utcYear.range;
function ticker(year, month, week, day, hour, minute) {
  const tickIntervals = [
    [second, 1, durationSecond],
    [second, 5, 5 * durationSecond],
    [second, 15, 15 * durationSecond],
    [second, 30, 30 * durationSecond],
    [minute, 1, durationMinute],
    [minute, 5, 5 * durationMinute],
    [minute, 15, 15 * durationMinute],
    [minute, 30, 30 * durationMinute],
    [hour, 1, durationHour],
    [hour, 3, 3 * durationHour],
    [hour, 6, 6 * durationHour],
    [hour, 12, 12 * durationHour],
    [day, 1, durationDay],
    [day, 2, 2 * durationDay],
    [week, 1, durationWeek],
    [month, 1, durationMonth],
    [month, 3, 3 * durationMonth],
    [year, 1, durationYear]
  ];
  function ticks2(start, stop, count) {
    const reverse = stop < start;
    if (reverse) [start, stop] = [stop, start];
    const interval = count && typeof count.range === "function" ? count : tickInterval(start, stop, count);
    const ticks3 = interval ? interval.range(start, +stop + 1) : [];
    return reverse ? ticks3.reverse() : ticks3;
  }
  function tickInterval(start, stop, count) {
    const target = Math.abs(stop - start) / count;
    const i = bisector(([, , step3]) => step3).right(tickIntervals, target);
    if (i === tickIntervals.length) return year.every(tickStep(start / durationYear, stop / durationYear, count));
    if (i === 0) return millisecond.every(Math.max(tickStep(start, stop, count), 1));
    const [t, step2] = tickIntervals[target / tickIntervals[i - 1][2] < tickIntervals[i][2] / target ? i - 1 : i];
    return t.every(step2);
  }
  return [ticks2, tickInterval];
}
const [timeTicks, timeTickInterval] = ticker(timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute);
function localDate(d) {
  if (0 <= d.y && d.y < 100) {
    var date2 = new Date(-1, d.m, d.d, d.H, d.M, d.S, d.L);
    date2.setFullYear(d.y);
    return date2;
  }
  return new Date(d.y, d.m, d.d, d.H, d.M, d.S, d.L);
}
function utcDate(d) {
  if (0 <= d.y && d.y < 100) {
    var date2 = new Date(Date.UTC(-1, d.m, d.d, d.H, d.M, d.S, d.L));
    date2.setUTCFullYear(d.y);
    return date2;
  }
  return new Date(Date.UTC(d.y, d.m, d.d, d.H, d.M, d.S, d.L));
}
function newDate(y2, m, d) {
  return { y: y2, m, d, H: 0, M: 0, S: 0, L: 0 };
}
function formatLocale$1(locale2) {
  var locale_dateTime = locale2.dateTime, locale_date = locale2.date, locale_time = locale2.time, locale_periods = locale2.periods, locale_weekdays = locale2.days, locale_shortWeekdays = locale2.shortDays, locale_months = locale2.months, locale_shortMonths = locale2.shortMonths;
  var periodRe = formatRe(locale_periods), periodLookup = formatLookup(locale_periods), weekdayRe = formatRe(locale_weekdays), weekdayLookup = formatLookup(locale_weekdays), shortWeekdayRe = formatRe(locale_shortWeekdays), shortWeekdayLookup = formatLookup(locale_shortWeekdays), monthRe = formatRe(locale_months), monthLookup = formatLookup(locale_months), shortMonthRe = formatRe(locale_shortMonths), shortMonthLookup = formatLookup(locale_shortMonths);
  var formats = {
    "a": formatShortWeekday,
    "A": formatWeekday,
    "b": formatShortMonth,
    "B": formatMonth,
    "c": null,
    "d": formatDayOfMonth,
    "e": formatDayOfMonth,
    "f": formatMicroseconds,
    "g": formatYearISO,
    "G": formatFullYearISO,
    "H": formatHour24,
    "I": formatHour12,
    "j": formatDayOfYear,
    "L": formatMilliseconds,
    "m": formatMonthNumber,
    "M": formatMinutes,
    "p": formatPeriod,
    "q": formatQuarter,
    "Q": formatUnixTimestamp,
    "s": formatUnixTimestampSeconds,
    "S": formatSeconds,
    "u": formatWeekdayNumberMonday,
    "U": formatWeekNumberSunday,
    "V": formatWeekNumberISO,
    "w": formatWeekdayNumberSunday,
    "W": formatWeekNumberMonday,
    "x": null,
    "X": null,
    "y": formatYear,
    "Y": formatFullYear,
    "Z": formatZone,
    "%": formatLiteralPercent
  };
  var utcFormats = {
    "a": formatUTCShortWeekday,
    "A": formatUTCWeekday,
    "b": formatUTCShortMonth,
    "B": formatUTCMonth,
    "c": null,
    "d": formatUTCDayOfMonth,
    "e": formatUTCDayOfMonth,
    "f": formatUTCMicroseconds,
    "g": formatUTCYearISO,
    "G": formatUTCFullYearISO,
    "H": formatUTCHour24,
    "I": formatUTCHour12,
    "j": formatUTCDayOfYear,
    "L": formatUTCMilliseconds,
    "m": formatUTCMonthNumber,
    "M": formatUTCMinutes,
    "p": formatUTCPeriod,
    "q": formatUTCQuarter,
    "Q": formatUnixTimestamp,
    "s": formatUnixTimestampSeconds,
    "S": formatUTCSeconds,
    "u": formatUTCWeekdayNumberMonday,
    "U": formatUTCWeekNumberSunday,
    "V": formatUTCWeekNumberISO,
    "w": formatUTCWeekdayNumberSunday,
    "W": formatUTCWeekNumberMonday,
    "x": null,
    "X": null,
    "y": formatUTCYear,
    "Y": formatUTCFullYear,
    "Z": formatUTCZone,
    "%": formatLiteralPercent
  };
  var parses = {
    "a": parseShortWeekday,
    "A": parseWeekday,
    "b": parseShortMonth,
    "B": parseMonth,
    "c": parseLocaleDateTime,
    "d": parseDayOfMonth,
    "e": parseDayOfMonth,
    "f": parseMicroseconds,
    "g": parseYear,
    "G": parseFullYear,
    "H": parseHour24,
    "I": parseHour24,
    "j": parseDayOfYear,
    "L": parseMilliseconds,
    "m": parseMonthNumber,
    "M": parseMinutes,
    "p": parsePeriod,
    "q": parseQuarter,
    "Q": parseUnixTimestamp,
    "s": parseUnixTimestampSeconds,
    "S": parseSeconds,
    "u": parseWeekdayNumberMonday,
    "U": parseWeekNumberSunday,
    "V": parseWeekNumberISO,
    "w": parseWeekdayNumberSunday,
    "W": parseWeekNumberMonday,
    "x": parseLocaleDate,
    "X": parseLocaleTime,
    "y": parseYear,
    "Y": parseFullYear,
    "Z": parseZone,
    "%": parseLiteralPercent
  };
  formats.x = newFormat(locale_date, formats);
  formats.X = newFormat(locale_time, formats);
  formats.c = newFormat(locale_dateTime, formats);
  utcFormats.x = newFormat(locale_date, utcFormats);
  utcFormats.X = newFormat(locale_time, utcFormats);
  utcFormats.c = newFormat(locale_dateTime, utcFormats);
  function newFormat(specifier, formats2) {
    return function(date2) {
      var string2 = [], i = -1, j = 0, n = specifier.length, c, pad2, format2;
      if (!(date2 instanceof Date)) date2 = /* @__PURE__ */ new Date(+date2);
      while (++i < n) {
        if (specifier.charCodeAt(i) === 37) {
          string2.push(specifier.slice(j, i));
          if ((pad2 = pads[c = specifier.charAt(++i)]) != null) c = specifier.charAt(++i);
          else pad2 = c === "e" ? " " : "0";
          if (format2 = formats2[c]) c = format2(date2, pad2);
          string2.push(c);
          j = i + 1;
        }
      }
      string2.push(specifier.slice(j, i));
      return string2.join("");
    };
  }
  function newParse(specifier, Z) {
    return function(string2) {
      var d = newDate(1900, void 0, 1), i = parseSpecifier(d, specifier, string2 += "", 0), week, day;
      if (i != string2.length) return null;
      if ("Q" in d) return new Date(d.Q);
      if ("s" in d) return new Date(d.s * 1e3 + ("L" in d ? d.L : 0));
      if (Z && !("Z" in d)) d.Z = 0;
      if ("p" in d) d.H = d.H % 12 + d.p * 12;
      if (d.m === void 0) d.m = "q" in d ? d.q : 0;
      if ("V" in d) {
        if (d.V < 1 || d.V > 53) return null;
        if (!("w" in d)) d.w = 1;
        if ("Z" in d) {
          week = utcDate(newDate(d.y, 0, 1)), day = week.getUTCDay();
          week = day > 4 || day === 0 ? utcMonday.ceil(week) : utcMonday(week);
          week = utcDay.offset(week, (d.V - 1) * 7);
          d.y = week.getUTCFullYear();
          d.m = week.getUTCMonth();
          d.d = week.getUTCDate() + (d.w + 6) % 7;
        } else {
          week = localDate(newDate(d.y, 0, 1)), day = week.getDay();
          week = day > 4 || day === 0 ? timeMonday.ceil(week) : timeMonday(week);
          week = timeDay.offset(week, (d.V - 1) * 7);
          d.y = week.getFullYear();
          d.m = week.getMonth();
          d.d = week.getDate() + (d.w + 6) % 7;
        }
      } else if ("W" in d || "U" in d) {
        if (!("w" in d)) d.w = "u" in d ? d.u % 7 : "W" in d ? 1 : 0;
        day = "Z" in d ? utcDate(newDate(d.y, 0, 1)).getUTCDay() : localDate(newDate(d.y, 0, 1)).getDay();
        d.m = 0;
        d.d = "W" in d ? (d.w + 6) % 7 + d.W * 7 - (day + 5) % 7 : d.w + d.U * 7 - (day + 6) % 7;
      }
      if ("Z" in d) {
        d.H += d.Z / 100 | 0;
        d.M += d.Z % 100;
        return utcDate(d);
      }
      return localDate(d);
    };
  }
  function parseSpecifier(d, specifier, string2, j) {
    var i = 0, n = specifier.length, m = string2.length, c, parse;
    while (i < n) {
      if (j >= m) return -1;
      c = specifier.charCodeAt(i++);
      if (c === 37) {
        c = specifier.charAt(i++);
        parse = parses[c in pads ? specifier.charAt(i++) : c];
        if (!parse || (j = parse(d, string2, j)) < 0) return -1;
      } else if (c != string2.charCodeAt(j++)) {
        return -1;
      }
    }
    return j;
  }
  function parsePeriod(d, string2, i) {
    var n = periodRe.exec(string2.slice(i));
    return n ? (d.p = periodLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
  }
  function parseShortWeekday(d, string2, i) {
    var n = shortWeekdayRe.exec(string2.slice(i));
    return n ? (d.w = shortWeekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
  }
  function parseWeekday(d, string2, i) {
    var n = weekdayRe.exec(string2.slice(i));
    return n ? (d.w = weekdayLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
  }
  function parseShortMonth(d, string2, i) {
    var n = shortMonthRe.exec(string2.slice(i));
    return n ? (d.m = shortMonthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
  }
  function parseMonth(d, string2, i) {
    var n = monthRe.exec(string2.slice(i));
    return n ? (d.m = monthLookup.get(n[0].toLowerCase()), i + n[0].length) : -1;
  }
  function parseLocaleDateTime(d, string2, i) {
    return parseSpecifier(d, locale_dateTime, string2, i);
  }
  function parseLocaleDate(d, string2, i) {
    return parseSpecifier(d, locale_date, string2, i);
  }
  function parseLocaleTime(d, string2, i) {
    return parseSpecifier(d, locale_time, string2, i);
  }
  function formatShortWeekday(d) {
    return locale_shortWeekdays[d.getDay()];
  }
  function formatWeekday(d) {
    return locale_weekdays[d.getDay()];
  }
  function formatShortMonth(d) {
    return locale_shortMonths[d.getMonth()];
  }
  function formatMonth(d) {
    return locale_months[d.getMonth()];
  }
  function formatPeriod(d) {
    return locale_periods[+(d.getHours() >= 12)];
  }
  function formatQuarter(d) {
    return 1 + ~~(d.getMonth() / 3);
  }
  function formatUTCShortWeekday(d) {
    return locale_shortWeekdays[d.getUTCDay()];
  }
  function formatUTCWeekday(d) {
    return locale_weekdays[d.getUTCDay()];
  }
  function formatUTCShortMonth(d) {
    return locale_shortMonths[d.getUTCMonth()];
  }
  function formatUTCMonth(d) {
    return locale_months[d.getUTCMonth()];
  }
  function formatUTCPeriod(d) {
    return locale_periods[+(d.getUTCHours() >= 12)];
  }
  function formatUTCQuarter(d) {
    return 1 + ~~(d.getUTCMonth() / 3);
  }
  return {
    format: function(specifier) {
      var f2 = newFormat(specifier += "", formats);
      f2.toString = function() {
        return specifier;
      };
      return f2;
    },
    parse: function(specifier) {
      var p = newParse(specifier += "", false);
      p.toString = function() {
        return specifier;
      };
      return p;
    },
    utcFormat: function(specifier) {
      var f2 = newFormat(specifier += "", utcFormats);
      f2.toString = function() {
        return specifier;
      };
      return f2;
    },
    utcParse: function(specifier) {
      var p = newParse(specifier += "", true);
      p.toString = function() {
        return specifier;
      };
      return p;
    }
  };
}
var pads = { "-": "", "_": " ", "0": "0" }, numberRe = /^\s*\d+/, percentRe = /^%/, requoteRe = /[\\^$*+?|[\]().{}]/g;
function pad(value2, fill, width) {
  var sign2 = value2 < 0 ? "-" : "", string2 = (sign2 ? -value2 : value2) + "", length = string2.length;
  return sign2 + (length < width ? new Array(width - length + 1).join(fill) + string2 : string2);
}
function requote(s) {
  return s.replace(requoteRe, "\\$&");
}
function formatRe(names) {
  return new RegExp("^(?:" + names.map(requote).join("|") + ")", "i");
}
function formatLookup(names) {
  return new Map(names.map((name, i) => [name.toLowerCase(), i]));
}
function parseWeekdayNumberSunday(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 1));
  return n ? (d.w = +n[0], i + n[0].length) : -1;
}
function parseWeekdayNumberMonday(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 1));
  return n ? (d.u = +n[0], i + n[0].length) : -1;
}
function parseWeekNumberSunday(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.U = +n[0], i + n[0].length) : -1;
}
function parseWeekNumberISO(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.V = +n[0], i + n[0].length) : -1;
}
function parseWeekNumberMonday(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.W = +n[0], i + n[0].length) : -1;
}
function parseFullYear(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 4));
  return n ? (d.y = +n[0], i + n[0].length) : -1;
}
function parseYear(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3), i + n[0].length) : -1;
}
function parseZone(d, string2, i) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(string2.slice(i, i + 6));
  return n ? (d.Z = n[1] ? 0 : -(n[2] + (n[3] || "00")), i + n[0].length) : -1;
}
function parseQuarter(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 1));
  return n ? (d.q = n[0] * 3 - 3, i + n[0].length) : -1;
}
function parseMonthNumber(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.m = n[0] - 1, i + n[0].length) : -1;
}
function parseDayOfMonth(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.d = +n[0], i + n[0].length) : -1;
}
function parseDayOfYear(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 3));
  return n ? (d.m = 0, d.d = +n[0], i + n[0].length) : -1;
}
function parseHour24(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.H = +n[0], i + n[0].length) : -1;
}
function parseMinutes(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.M = +n[0], i + n[0].length) : -1;
}
function parseSeconds(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 2));
  return n ? (d.S = +n[0], i + n[0].length) : -1;
}
function parseMilliseconds(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 3));
  return n ? (d.L = +n[0], i + n[0].length) : -1;
}
function parseMicroseconds(d, string2, i) {
  var n = numberRe.exec(string2.slice(i, i + 6));
  return n ? (d.L = Math.floor(n[0] / 1e3), i + n[0].length) : -1;
}
function parseLiteralPercent(d, string2, i) {
  var n = percentRe.exec(string2.slice(i, i + 1));
  return n ? i + n[0].length : -1;
}
function parseUnixTimestamp(d, string2, i) {
  var n = numberRe.exec(string2.slice(i));
  return n ? (d.Q = +n[0], i + n[0].length) : -1;
}
function parseUnixTimestampSeconds(d, string2, i) {
  var n = numberRe.exec(string2.slice(i));
  return n ? (d.s = +n[0], i + n[0].length) : -1;
}
function formatDayOfMonth(d, p) {
  return pad(d.getDate(), p, 2);
}
function formatHour24(d, p) {
  return pad(d.getHours(), p, 2);
}
function formatHour12(d, p) {
  return pad(d.getHours() % 12 || 12, p, 2);
}
function formatDayOfYear(d, p) {
  return pad(1 + timeDay.count(timeYear(d), d), p, 3);
}
function formatMilliseconds(d, p) {
  return pad(d.getMilliseconds(), p, 3);
}
function formatMicroseconds(d, p) {
  return formatMilliseconds(d, p) + "000";
}
function formatMonthNumber(d, p) {
  return pad(d.getMonth() + 1, p, 2);
}
function formatMinutes(d, p) {
  return pad(d.getMinutes(), p, 2);
}
function formatSeconds(d, p) {
  return pad(d.getSeconds(), p, 2);
}
function formatWeekdayNumberMonday(d) {
  var day = d.getDay();
  return day === 0 ? 7 : day;
}
function formatWeekNumberSunday(d, p) {
  return pad(timeSunday.count(timeYear(d) - 1, d), p, 2);
}
function dISO(d) {
  var day = d.getDay();
  return day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
}
function formatWeekNumberISO(d, p) {
  d = dISO(d);
  return pad(timeThursday.count(timeYear(d), d) + (timeYear(d).getDay() === 4), p, 2);
}
function formatWeekdayNumberSunday(d) {
  return d.getDay();
}
function formatWeekNumberMonday(d, p) {
  return pad(timeMonday.count(timeYear(d) - 1, d), p, 2);
}
function formatYear(d, p) {
  return pad(d.getFullYear() % 100, p, 2);
}
function formatYearISO(d, p) {
  d = dISO(d);
  return pad(d.getFullYear() % 100, p, 2);
}
function formatFullYear(d, p) {
  return pad(d.getFullYear() % 1e4, p, 4);
}
function formatFullYearISO(d, p) {
  var day = d.getDay();
  d = day >= 4 || day === 0 ? timeThursday(d) : timeThursday.ceil(d);
  return pad(d.getFullYear() % 1e4, p, 4);
}
function formatZone(d) {
  var z = d.getTimezoneOffset();
  return (z > 0 ? "-" : (z *= -1, "+")) + pad(z / 60 | 0, "0", 2) + pad(z % 60, "0", 2);
}
function formatUTCDayOfMonth(d, p) {
  return pad(d.getUTCDate(), p, 2);
}
function formatUTCHour24(d, p) {
  return pad(d.getUTCHours(), p, 2);
}
function formatUTCHour12(d, p) {
  return pad(d.getUTCHours() % 12 || 12, p, 2);
}
function formatUTCDayOfYear(d, p) {
  return pad(1 + utcDay.count(utcYear(d), d), p, 3);
}
function formatUTCMilliseconds(d, p) {
  return pad(d.getUTCMilliseconds(), p, 3);
}
function formatUTCMicroseconds(d, p) {
  return formatUTCMilliseconds(d, p) + "000";
}
function formatUTCMonthNumber(d, p) {
  return pad(d.getUTCMonth() + 1, p, 2);
}
function formatUTCMinutes(d, p) {
  return pad(d.getUTCMinutes(), p, 2);
}
function formatUTCSeconds(d, p) {
  return pad(d.getUTCSeconds(), p, 2);
}
function formatUTCWeekdayNumberMonday(d) {
  var dow = d.getUTCDay();
  return dow === 0 ? 7 : dow;
}
function formatUTCWeekNumberSunday(d, p) {
  return pad(utcSunday.count(utcYear(d) - 1, d), p, 2);
}
function UTCdISO(d) {
  var day = d.getUTCDay();
  return day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
}
function formatUTCWeekNumberISO(d, p) {
  d = UTCdISO(d);
  return pad(utcThursday.count(utcYear(d), d) + (utcYear(d).getUTCDay() === 4), p, 2);
}
function formatUTCWeekdayNumberSunday(d) {
  return d.getUTCDay();
}
function formatUTCWeekNumberMonday(d, p) {
  return pad(utcMonday.count(utcYear(d) - 1, d), p, 2);
}
function formatUTCYear(d, p) {
  return pad(d.getUTCFullYear() % 100, p, 2);
}
function formatUTCYearISO(d, p) {
  d = UTCdISO(d);
  return pad(d.getUTCFullYear() % 100, p, 2);
}
function formatUTCFullYear(d, p) {
  return pad(d.getUTCFullYear() % 1e4, p, 4);
}
function formatUTCFullYearISO(d, p) {
  var day = d.getUTCDay();
  d = day >= 4 || day === 0 ? utcThursday(d) : utcThursday.ceil(d);
  return pad(d.getUTCFullYear() % 1e4, p, 4);
}
function formatUTCZone() {
  return "+0000";
}
function formatLiteralPercent() {
  return "%";
}
function formatUnixTimestamp(d) {
  return +d;
}
function formatUnixTimestampSeconds(d) {
  return Math.floor(+d / 1e3);
}
var locale$1;
var timeFormat;
var utcFormat;
var utcParse;
defaultLocale$2({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function defaultLocale$2(definition) {
  locale$1 = formatLocale$1(definition);
  timeFormat = locale$1.format;
  locale$1.parse;
  utcFormat = locale$1.utcFormat;
  utcParse = locale$1.utcParse;
  return locale$1;
}
var isoSpecifier = "%Y-%m-%dT%H:%M:%S.%LZ";
function formatIsoNative(date2) {
  return date2.toISOString();
}
Date.prototype.toISOString ? formatIsoNative : utcFormat(isoSpecifier);
function parseIsoNative(string2) {
  var date2 = new Date(string2);
  return isNaN(date2) ? null : date2;
}
+/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? parseIsoNative : utcParse(isoSpecifier);
function notNull(value2) {
  return value2 != null;
}
function isSVGElement(elem) {
  return !!elem && (elem instanceof SVGElement || "ownerSVGElement" in elem);
}
function isSVGSVGElement(elem) {
  return !!elem && "createSVGPoint" in elem;
}
function isSVGGraphicsElement(elem) {
  return !!elem && "getScreenCTM" in elem;
}
function isTouchEvent(event) {
  return !!event && "changedTouches" in event;
}
var PeriodType;
(function(PeriodType2) {
  PeriodType2[PeriodType2["Custom"] = 1] = "Custom";
  PeriodType2[PeriodType2["Day"] = 10] = "Day";
  PeriodType2[PeriodType2["DayTime"] = 11] = "DayTime";
  PeriodType2[PeriodType2["TimeOnly"] = 15] = "TimeOnly";
  PeriodType2[PeriodType2["Hour"] = 16] = "Hour";
  PeriodType2[PeriodType2["Minute"] = 17] = "Minute";
  PeriodType2[PeriodType2["Second"] = 18] = "Second";
  PeriodType2[PeriodType2["Millisecond"] = 19] = "Millisecond";
  PeriodType2[PeriodType2["Week"] = 20] = "Week";
  PeriodType2[PeriodType2["WeekSun"] = 21] = "WeekSun";
  PeriodType2[PeriodType2["WeekMon"] = 22] = "WeekMon";
  PeriodType2[PeriodType2["WeekTue"] = 23] = "WeekTue";
  PeriodType2[PeriodType2["WeekWed"] = 24] = "WeekWed";
  PeriodType2[PeriodType2["WeekThu"] = 25] = "WeekThu";
  PeriodType2[PeriodType2["WeekFri"] = 26] = "WeekFri";
  PeriodType2[PeriodType2["WeekSat"] = 27] = "WeekSat";
  PeriodType2[PeriodType2["Month"] = 30] = "Month";
  PeriodType2[PeriodType2["MonthYear"] = 31] = "MonthYear";
  PeriodType2[PeriodType2["Quarter"] = 40] = "Quarter";
  PeriodType2[PeriodType2["CalendarYear"] = 50] = "CalendarYear";
  PeriodType2[PeriodType2["FiscalYearOctober"] = 60] = "FiscalYearOctober";
  PeriodType2[PeriodType2["BiWeek1"] = 70] = "BiWeek1";
  PeriodType2[PeriodType2["BiWeek1Sun"] = 71] = "BiWeek1Sun";
  PeriodType2[PeriodType2["BiWeek1Mon"] = 72] = "BiWeek1Mon";
  PeriodType2[PeriodType2["BiWeek1Tue"] = 73] = "BiWeek1Tue";
  PeriodType2[PeriodType2["BiWeek1Wed"] = 74] = "BiWeek1Wed";
  PeriodType2[PeriodType2["BiWeek1Thu"] = 75] = "BiWeek1Thu";
  PeriodType2[PeriodType2["BiWeek1Fri"] = 76] = "BiWeek1Fri";
  PeriodType2[PeriodType2["BiWeek1Sat"] = 77] = "BiWeek1Sat";
  PeriodType2[PeriodType2["BiWeek2"] = 80] = "BiWeek2";
  PeriodType2[PeriodType2["BiWeek2Sun"] = 81] = "BiWeek2Sun";
  PeriodType2[PeriodType2["BiWeek2Mon"] = 82] = "BiWeek2Mon";
  PeriodType2[PeriodType2["BiWeek2Tue"] = 83] = "BiWeek2Tue";
  PeriodType2[PeriodType2["BiWeek2Wed"] = 84] = "BiWeek2Wed";
  PeriodType2[PeriodType2["BiWeek2Thu"] = 85] = "BiWeek2Thu";
  PeriodType2[PeriodType2["BiWeek2Fri"] = 86] = "BiWeek2Fri";
  PeriodType2[PeriodType2["BiWeek2Sat"] = 87] = "BiWeek2Sat";
})(PeriodType || (PeriodType = {}));
const periodTypeMappings = {
  [PeriodType.Custom]: "custom",
  [PeriodType.Day]: "day",
  [PeriodType.DayTime]: "daytime",
  [PeriodType.TimeOnly]: "time",
  [PeriodType.Hour]: "hour",
  [PeriodType.Minute]: "minute",
  [PeriodType.Second]: "second",
  [PeriodType.Millisecond]: "millisecond",
  [PeriodType.WeekSun]: "week-sun",
  [PeriodType.WeekMon]: "week-mon",
  [PeriodType.WeekTue]: "week-tue",
  [PeriodType.WeekWed]: "week-wed",
  [PeriodType.WeekThu]: "week-thu",
  [PeriodType.WeekFri]: "week-fri",
  [PeriodType.WeekSat]: "week-sat",
  [PeriodType.Week]: "week",
  [PeriodType.Month]: "month",
  [PeriodType.MonthYear]: "month-year",
  [PeriodType.Quarter]: "quarter",
  [PeriodType.CalendarYear]: "year",
  [PeriodType.FiscalYearOctober]: "fiscal-year-october",
  [PeriodType.BiWeek1Sun]: "biweek1-sun",
  [PeriodType.BiWeek1Mon]: "biweek1-mon",
  [PeriodType.BiWeek1Tue]: "biweek1-tue",
  [PeriodType.BiWeek1Wed]: "biweek1-wed",
  [PeriodType.BiWeek1Thu]: "biweek1-thu",
  [PeriodType.BiWeek1Fri]: "biweek1-fri",
  [PeriodType.BiWeek1Sat]: "biweek1-sat",
  [PeriodType.BiWeek1]: "biweek1",
  [PeriodType.BiWeek2Sun]: "biweek2-sun",
  [PeriodType.BiWeek2Mon]: "biweek2-mon",
  [PeriodType.BiWeek2Tue]: "biweek2-tue",
  [PeriodType.BiWeek2Wed]: "biweek2-wed",
  [PeriodType.BiWeek2Thu]: "biweek2-thu",
  [PeriodType.BiWeek2Fri]: "biweek2-fri",
  [PeriodType.BiWeek2Sat]: "biweek2-sat",
  [PeriodType.BiWeek2]: "biweek2"
};
var DayOfWeek;
(function(DayOfWeek2) {
  DayOfWeek2[DayOfWeek2["Sunday"] = 0] = "Sunday";
  DayOfWeek2[DayOfWeek2["Monday"] = 1] = "Monday";
  DayOfWeek2[DayOfWeek2["Tuesday"] = 2] = "Tuesday";
  DayOfWeek2[DayOfWeek2["Wednesday"] = 3] = "Wednesday";
  DayOfWeek2[DayOfWeek2["Thursday"] = 4] = "Thursday";
  DayOfWeek2[DayOfWeek2["Friday"] = 5] = "Friday";
  DayOfWeek2[DayOfWeek2["Saturday"] = 6] = "Saturday";
})(DayOfWeek || (DayOfWeek = {}));
var DateToken;
(function(DateToken2) {
  DateToken2["Year_numeric"] = "yyy";
  DateToken2["Year_2Digit"] = "yy";
  DateToken2["Month_long"] = "MMMM";
  DateToken2["Month_short"] = "MMM";
  DateToken2["Month_2Digit"] = "MM";
  DateToken2["Month_numeric"] = "M";
  DateToken2["Hour_numeric"] = "h";
  DateToken2["Hour_2Digit"] = "hh";
  DateToken2["Hour_wAMPM"] = "a";
  DateToken2["Hour_woAMPM"] = "aaaaaa";
  DateToken2["Minute_numeric"] = "m";
  DateToken2["Minute_2Digit"] = "mm";
  DateToken2["Second_numeric"] = "s";
  DateToken2["Second_2Digit"] = "ss";
  DateToken2["MiliSecond_3"] = "SSS";
  DateToken2["DayOfMonth_numeric"] = "d";
  DateToken2["DayOfMonth_2Digit"] = "dd";
  DateToken2["DayOfMonth_withOrdinal"] = "do";
  DateToken2["DayOfWeek_narrow"] = "eeeee";
  DateToken2["DayOfWeek_long"] = "eeee";
  DateToken2["DayOfWeek_short"] = "eee";
})(DateToken || (DateToken = {}));
function getWeekStartsOnFromIntl(locales) {
  if (!locales) {
    return DayOfWeek.Sunday;
  }
  const locale2 = new Intl.Locale(locales);
  const weekInfo = locale2.weekInfo ?? locale2.getWeekInfo?.();
  return (weekInfo?.firstDay ?? 0) % 7;
}
const defaultLocaleSettings = {
  locale: "en",
  dictionary: {
    Ok: "Ok",
    Cancel: "Cancel",
    Date: {
      Start: "Start",
      End: "End",
      Empty: "Empty",
      Day: "Day",
      DayTime: "Day Time",
      Time: "Time",
      Hour: "Hour",
      Minute: "Minute",
      Second: "Second",
      Millisecond: "Millisecond",
      Week: "Week",
      BiWeek: "Bi-Week",
      Month: "Month",
      Quarter: "Quarter",
      CalendarYear: "Calendar Year",
      FiscalYearOct: "Fiscal Year (Oct)",
      PeriodDay: {
        Current: "Today",
        Last: "Yesterday",
        LastX: "Last {0} days"
      },
      PeriodWeek: {
        Current: "This week",
        Last: "Last week",
        LastX: "Last {0} weeks"
      },
      PeriodBiWeek: {
        Current: "This bi-week",
        Last: "Last bi-week",
        LastX: "Last {0} bi-weeks"
      },
      PeriodMonth: {
        Current: "This month",
        Last: "Last month",
        LastX: "Last {0} months"
      },
      PeriodQuarter: {
        Current: "This quarter",
        Last: "Last quarter",
        LastX: "Last {0} quarters"
      },
      PeriodQuarterSameLastyear: "Same quarter last year",
      PeriodYear: {
        Current: "This year",
        Last: "Last year",
        LastX: "Last {0} years"
      },
      PeriodFiscalYear: {
        Current: "This fiscal year",
        Last: "Last fiscal year",
        LastX: "Last {0} fiscal years"
      }
    }
  },
  formats: {
    numbers: {
      defaults: {
        currency: "USD",
        fractionDigits: 2,
        currencyDisplay: "symbol"
      }
    },
    dates: {
      baseParsing: "MM/dd/yyyy",
      weekStartsOn: DayOfWeek.Sunday,
      ordinalSuffixes: {
        one: "st",
        two: "nd",
        few: "rd",
        other: "th"
      },
      presets: {
        day: {
          short: [DateToken.DayOfMonth_numeric, DateToken.Month_numeric],
          default: [DateToken.DayOfMonth_numeric, DateToken.Month_numeric, DateToken.Year_numeric],
          long: [DateToken.DayOfMonth_numeric, DateToken.Month_short, DateToken.Year_numeric]
        },
        dayTime: {
          short: [
            DateToken.DayOfMonth_numeric,
            DateToken.Month_numeric,
            DateToken.Year_numeric,
            DateToken.Hour_numeric,
            DateToken.Minute_numeric
          ],
          default: [
            DateToken.DayOfMonth_numeric,
            DateToken.Month_numeric,
            DateToken.Year_numeric,
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit
          ],
          long: [
            DateToken.DayOfMonth_numeric,
            DateToken.Month_numeric,
            DateToken.Year_numeric,
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit,
            DateToken.Second_2Digit
          ]
        },
        timeOnly: {
          short: [DateToken.Hour_numeric, DateToken.Minute_numeric],
          default: [DateToken.Hour_2Digit, DateToken.Minute_2Digit, DateToken.Second_2Digit],
          long: [
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit,
            DateToken.Second_2Digit,
            DateToken.MiliSecond_3
          ]
        },
        hour: {
          short: [DateToken.Hour_numeric],
          default: [DateToken.Hour_numeric],
          long: [DateToken.Hour_2Digit]
        },
        minute: {
          short: [DateToken.Hour_numeric, DateToken.Minute_numeric],
          default: [DateToken.Hour_numeric, DateToken.Minute_numeric],
          long: [DateToken.Hour_2Digit, DateToken.Minute_2Digit]
        },
        second: {
          short: [DateToken.Hour_numeric, DateToken.Minute_numeric, DateToken.Second_numeric],
          default: [DateToken.Hour_numeric, DateToken.Minute_numeric, DateToken.Second_numeric],
          long: [DateToken.Hour_2Digit, DateToken.Minute_2Digit, DateToken.Second_2Digit]
        },
        millisecond: {
          short: [
            DateToken.Hour_numeric,
            DateToken.Minute_numeric,
            DateToken.Second_numeric,
            DateToken.MiliSecond_3
          ],
          default: [
            DateToken.Hour_numeric,
            DateToken.Minute_numeric,
            DateToken.Second_numeric,
            DateToken.MiliSecond_3
          ],
          long: [
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit,
            DateToken.Second_2Digit,
            DateToken.MiliSecond_3
          ]
        },
        week: {
          short: [DateToken.DayOfMonth_numeric, DateToken.Month_numeric],
          default: [DateToken.DayOfMonth_numeric, DateToken.Month_numeric, DateToken.Year_numeric],
          long: [DateToken.DayOfMonth_numeric, DateToken.Month_numeric, DateToken.Year_numeric]
        },
        month: {
          short: DateToken.Month_short,
          default: DateToken.Month_long,
          long: [DateToken.Month_long, DateToken.Year_numeric]
        },
        monthsYear: {
          short: [DateToken.Month_short, DateToken.Year_2Digit],
          default: [DateToken.Month_long, DateToken.Year_numeric],
          long: [DateToken.Month_long, DateToken.Year_numeric]
        },
        year: {
          short: DateToken.Year_2Digit,
          default: DateToken.Year_numeric,
          long: DateToken.Year_numeric
        }
      }
    }
  }
};
function createLocaleSettings(localeSettings, base = defaultLocaleSettings) {
  if (localeSettings.formats?.dates?.ordinalSuffixes) {
    localeSettings.formats.dates.ordinalSuffixes = {
      one: "",
      two: "",
      few: "",
      other: "",
      zero: "",
      many: "",
      ...localeSettings.formats.dates.ordinalSuffixes
    };
  }
  if (localeSettings.formats?.dates?.weekStartsOn === void 0) {
    localeSettings = defaultsDeep(localeSettings, {
      formats: { dates: { weekStartsOn: getWeekStartsOnFromIntl(localeSettings.locale) } }
    });
  }
  return defaultsDeep(localeSettings, base);
}
const defaultLocale$1 = createLocaleSettings({ locale: "en" });
function getPeriodTypeByCode(code) {
  const element = entries(periodTypeMappings).find((c) => c[1] === code);
  return parseInt(String(element?.[0] ?? "0"));
}
function getFiscalYear(date2 = /* @__PURE__ */ new Date(), options) {
  if (date2 === null) {
    return NaN;
  }
  const startMonth = options && options.startMonth || 10;
  const month = options?.utc ? date2.getUTCMonth() : date2.getMonth();
  const year = options?.utc ? date2.getUTCFullYear() : date2.getFullYear();
  return month >= startMonth - 1 ? year + 1 : year;
}
const biweekBaseDates = [/* @__PURE__ */ new Date("1799-12-22T00:00"), /* @__PURE__ */ new Date("1799-12-15T00:00")];
const utcBiweekBaseDates = [new Date(Date.UTC(1799, 11, 22)), new Date(Date.UTC(1799, 11, 15))];
function startOfBiWeek(date2, week, startOfWeek2, options) {
  const dayInterval = options?.utc ? "utcDay" : "day";
  const weekBaseDate = (options?.utc ? utcBiweekBaseDates : biweekBaseDates)[week - 1];
  const baseDate = intervalOffset(dayInterval, weekBaseDate, startOfWeek2);
  const periodsSince = Math.floor(intervalDifference(dayInterval, baseDate, date2) / 14);
  return intervalOffset(dayInterval, baseDate, periodsSince * 14);
}
function endOfBiWeek(date2, week, startOfWeek2, options) {
  return intervalOffset(options?.utc ? "utcDay" : "day", startOfBiWeek(date2, week, startOfWeek2, options), 13);
}
function weekInterval(weekStartsOn, utc = false) {
  switch (weekStartsOn) {
    case DayOfWeek.Sunday:
      return utc ? utcSunday : timeSunday;
    case DayOfWeek.Monday:
      return utc ? utcMonday : timeMonday;
    case DayOfWeek.Tuesday:
      return utc ? utcTuesday : timeTuesday;
    case DayOfWeek.Wednesday:
      return utc ? utcWednesday : timeWednesday;
    case DayOfWeek.Thursday:
      return utc ? utcThursday : timeThursday;
    case DayOfWeek.Friday:
      return utc ? utcFriday : timeFriday;
    case DayOfWeek.Saturday:
      return utc ? utcSaturday : timeSaturday;
  }
}
function startOfWeek(date2, weekStartsOn, options) {
  return startOfInterval(weekInterval(weekStartsOn, options?.utc), date2);
}
function endOfWeek(date2, weekStartsOn, options) {
  return endOfInterval(weekInterval(weekStartsOn, options?.utc), date2);
}
function formatIntl(settings, dt, tokens_or_intlOptions, options) {
  const { locale: locale2, formats: { dates: { ordinalSuffixes: suffixes } } } = settings;
  const timeZone = options?.utc ? "UTC" : void 0;
  function formatIntlOrdinal(formatter2, with_ordinal = false) {
    if (with_ordinal) {
      const rules = new Intl.PluralRules(locale2, { type: "ordinal" });
      const splited = formatter2.formatToParts(dt);
      return splited.map((c) => {
        if (c.type === "day") {
          const ordinal2 = rules.select(parseInt(c.value, 10));
          const suffix = suffixes[ordinal2];
          return `${c.value}${suffix}`;
        }
        return c.value;
      }).join("");
    }
    return formatter2.format(dt);
  }
  if (typeof tokens_or_intlOptions !== "string" && !Array.isArray(tokens_or_intlOptions)) {
    return formatIntlOrdinal(new Intl.DateTimeFormat(locale2, {
      timeZone,
      ...tokens_or_intlOptions
    }), tokens_or_intlOptions.withOrdinal);
  }
  const tokens = Array.isArray(tokens_or_intlOptions) ? tokens_or_intlOptions.join("") : tokens_or_intlOptions;
  const formatter = new Intl.DateTimeFormat(locale2, {
    timeZone,
    year: tokens.includes(DateToken.Year_numeric) ? "numeric" : tokens.includes(DateToken.Year_2Digit) ? "2-digit" : void 0,
    month: tokens.includes(DateToken.Month_long) ? "long" : tokens.includes(DateToken.Month_short) ? "short" : tokens.includes(DateToken.Month_2Digit) ? "2-digit" : tokens.includes(DateToken.Month_numeric) ? "numeric" : void 0,
    day: tokens.includes(DateToken.DayOfMonth_2Digit) ? "2-digit" : tokens.includes(DateToken.DayOfMonth_numeric) ? "numeric" : void 0,
    hour: tokens.includes(DateToken.Hour_2Digit) ? "2-digit" : tokens.includes(DateToken.Hour_numeric) ? "numeric" : void 0,
    hour12: tokens.includes(DateToken.Hour_woAMPM) ? false : tokens.includes(DateToken.Hour_wAMPM) ? true : void 0,
    minute: tokens.includes(DateToken.Minute_2Digit) ? "2-digit" : tokens.includes(DateToken.Minute_numeric) ? "numeric" : void 0,
    second: tokens.includes(DateToken.Second_2Digit) ? "2-digit" : tokens.includes(DateToken.Second_numeric) ? "numeric" : void 0,
    fractionalSecondDigits: tokens.includes(DateToken.MiliSecond_3) ? 3 : void 0,
    weekday: tokens.includes(DateToken.DayOfWeek_narrow) ? "narrow" : tokens.includes(DateToken.DayOfWeek_long) ? "long" : tokens.includes(DateToken.DayOfWeek_short) ? "short" : void 0
  });
  return formatIntlOrdinal(formatter, tokens.includes(DateToken.DayOfMonth_withOrdinal));
}
function range(settings, date2, weekStartsOn, formatToUse, biWeek = void 0, options) {
  const start = biWeek === void 0 ? startOfWeek(date2, weekStartsOn, options) : startOfBiWeek(date2, biWeek, weekStartsOn, options);
  const end = biWeek === void 0 ? endOfWeek(date2, weekStartsOn, options) : endOfBiWeek(date2, biWeek, weekStartsOn, options);
  return formatIntl(settings, start, formatToUse, options) + " - " + formatIntl(settings, end, formatToUse, options);
}
function updatePeriodTypeWithWeekStartsOn(weekStartsOn, periodType) {
  if (periodType === PeriodType.Week) {
    periodType = [
      PeriodType.WeekSun,
      PeriodType.WeekMon,
      PeriodType.WeekTue,
      PeriodType.WeekWed,
      PeriodType.WeekThu,
      PeriodType.WeekFri,
      PeriodType.WeekSat
    ][weekStartsOn];
  } else if (periodType === PeriodType.BiWeek1) {
    periodType = [
      PeriodType.BiWeek1Sun,
      PeriodType.BiWeek1Mon,
      PeriodType.BiWeek1Tue,
      PeriodType.BiWeek1Wed,
      PeriodType.BiWeek1Thu,
      PeriodType.BiWeek1Fri,
      PeriodType.BiWeek1Sat
    ][weekStartsOn];
  } else if (periodType === PeriodType.BiWeek2) {
    periodType = [
      PeriodType.BiWeek2Sun,
      PeriodType.BiWeek2Mon,
      PeriodType.BiWeek2Tue,
      PeriodType.BiWeek2Wed,
      PeriodType.BiWeek2Thu,
      PeriodType.BiWeek2Fri,
      PeriodType.BiWeek2Sat
    ][weekStartsOn];
  }
  return periodType;
}
function formatDateWithLocale(settings, date2, periodType, options = {}) {
  if (typeof date2 === "string") {
    date2 = parseDate(date2);
  }
  if (date2 == null || isNaN(date2)) {
    return "";
  }
  const weekStartsOn = options.weekStartsOn ?? settings.formats.dates.weekStartsOn;
  const { day, dayTime, timeOnly, hour, minute, second: second2, millisecond: millisecond2, week, month, monthsYear, year } = settings.formats.dates.presets;
  periodType = typeof periodType === "string" ? getPeriodTypeByCode(periodType) : periodType ?? PeriodType.Day;
  periodType = updatePeriodTypeWithWeekStartsOn(weekStartsOn, periodType) ?? periodType;
  function rv(preset) {
    if (options.variant === "custom") {
      return options.custom ?? preset.default;
    } else if (options.custom && !options.variant) {
      return options.custom;
    }
    return preset[options.variant ?? "default"];
  }
  const dt = date2;
  const utcOptions = { utc: options.utc };
  const fmt = (value2, format2) => formatIntl(settings, value2, format2, utcOptions);
  const rng = (weekStartsOn2, format2, biWeek) => range(settings, dt, weekStartsOn2, format2, biWeek, utcOptions);
  switch (periodType) {
    case PeriodType.Custom:
      return fmt(date2, options.custom);
    case PeriodType.Day:
      return fmt(date2, rv(day));
    case PeriodType.DayTime:
      return fmt(date2, rv(dayTime));
    case PeriodType.TimeOnly:
      return fmt(date2, rv(timeOnly));
    case PeriodType.Hour:
      return fmt(date2, rv(hour));
    case PeriodType.Minute:
      return fmt(date2, rv(minute));
    case PeriodType.Second:
      return fmt(date2, rv(second2));
    case PeriodType.Millisecond:
      return fmt(date2, rv(millisecond2));
    case PeriodType.Week:
    //Should never happen, but to make types happy
    case PeriodType.WeekSun:
      return rng(0, rv(week));
    case PeriodType.WeekMon:
      return rng(1, rv(week));
    case PeriodType.WeekTue:
      return rng(2, rv(week));
    case PeriodType.WeekWed:
      return rng(3, rv(week));
    case PeriodType.WeekThu:
      return rng(4, rv(week));
    case PeriodType.WeekFri:
      return rng(5, rv(week));
    case PeriodType.WeekSat:
      return rng(6, rv(week));
    case PeriodType.Month:
      return fmt(date2, rv(month));
    case PeriodType.MonthYear:
      return fmt(date2, rv(monthsYear));
    case PeriodType.Quarter:
      return [
        fmt(startOfInterval(options.utc ? "utcQuarter" : "quarter", date2), rv(month)),
        fmt(endOfInterval(options.utc ? "utcQuarter" : "quarter", date2), rv(monthsYear))
      ].join(" - ");
    case PeriodType.CalendarYear:
      return fmt(date2, rv(year));
    case PeriodType.FiscalYearOctober:
      const fiscalYear = getFiscalYear(date2, utcOptions);
      const fDate = options.utc ? new Date(Date.UTC(fiscalYear, 0, 1)) : new Date(fiscalYear, 0, 1);
      return fmt(fDate, rv(year));
    case PeriodType.BiWeek1:
    //Should never happen, but to make types happy
    case PeriodType.BiWeek1Sun:
      return rng(0, rv(week), 1);
    case PeriodType.BiWeek1Mon:
      return rng(1, rv(week), 1);
    case PeriodType.BiWeek1Tue:
      return rng(2, rv(week), 1);
    case PeriodType.BiWeek1Wed:
      return rng(3, rv(week), 1);
    case PeriodType.BiWeek1Thu:
      return rng(4, rv(week), 1);
    case PeriodType.BiWeek1Fri:
      return rng(5, rv(week), 1);
    case PeriodType.BiWeek1Sat:
      return rng(6, rv(week), 1);
    case PeriodType.BiWeek2:
    //Should never happen, but to make types happy
    case PeriodType.BiWeek2Sun:
      return rng(0, rv(week), 2);
    case PeriodType.BiWeek2Mon:
      return rng(1, rv(week), 2);
    case PeriodType.BiWeek2Tue:
      return rng(2, rv(week), 2);
    case PeriodType.BiWeek2Wed:
      return rng(3, rv(week), 2);
    case PeriodType.BiWeek2Thu:
      return rng(4, rv(week), 2);
    case PeriodType.BiWeek2Fri:
      return rng(5, rv(week), 2);
    case PeriodType.BiWeek2Sat:
      return rng(6, rv(week), 2);
    default:
      return date2.toISOString();
  }
}
function utcToLocalDate(date2) {
  date2 = date2 instanceof Date ? date2 : typeof date2 === "string" ? new Date(date2) : /* @__PURE__ */ new Date();
  const d = new Date(date2.getUTCFullYear(), date2.getUTCMonth(), date2.getUTCDate(), date2.getUTCHours(), date2.getUTCMinutes(), date2.getUTCSeconds(), date2.getUTCMilliseconds());
  d.setFullYear(date2.getUTCFullYear());
  return d;
}
const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+|)?(Z|(-|\+)\d{2}:\d{2}?)?)?)?$/;
function isStringDate(value2) {
  return DATE_FORMAT.test(value2);
}
function isStringDateWithTime(value2) {
  return isStringDate(value2) && value2.includes("T");
}
function parseDate(dateStr, format2) {
  if (!isStringDate(dateStr))
    return /* @__PURE__ */ new Date("Invalid Date");
  if (isStringDateWithTime(dateStr)) {
    return new Date(dateStr);
  }
  const [date2, time2] = dateStr.split("T");
  const [year, month, day] = date2.split("-").map(Number);
  if (time2) {
    const [hour, minute, second2] = time2.split(":").map(Number);
    return new Date(year, month - 1, day, hour, minute, second2);
  } else {
    return new Date(year, month - 1, day);
  }
}
const timeQuarter = timeInterval$1(
  // floor
  (date2) => {
    date2.setMonth(date2.getMonth() - date2.getMonth() % 3, 1);
    date2.setHours(0, 0, 0, 0);
  },
  // offset
  (date2, step2) => date2.setMonth(date2.getMonth() + step2 * 3, 1),
  // count
  (start, end) => (end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24 * 30 * 3),
  // field
  (date2) => date2.getMonth()
  // TODO: what should this be?
);
const utcQuarter = timeInterval$1(
  // floor
  (date2) => {
    date2.setUTCMonth(date2.getUTCMonth() - date2.getUTCMonth() % 3, 1);
    date2.setUTCHours(0, 0, 0, 0);
  },
  // offset
  (date2, step2) => date2.setUTCMonth(date2.getUTCMonth() + step2 * 3, 1),
  // count
  (start, end) => (end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24 * 30 * 3),
  // field
  (date2) => date2.getUTCMonth()
  // TODO: what should this be?
);
function timeInterval(name) {
  switch (name) {
    case "millisecond":
      return millisecond;
    case "second":
      return second;
    case "minute":
      return timeMinute;
    case "hour":
      return timeHour;
    case "day":
      return timeDay;
    case "week":
      return timeSunday;
    case "month":
      return timeMonth;
    case "quarter":
      return timeQuarter;
    case "year":
      return timeYear;
    case "utcMillisecond":
      return millisecond;
    case "utcSecond":
      return second;
    case "utcMinute":
      return utcMinute;
    case "utcHour":
      return utcHour;
    case "utcDay":
      return utcDay;
    case "utcWeek":
      return utcSunday;
    case "utcMonth":
      return utcMonth;
    case "utcQuarter":
      return utcQuarter;
    case "utcYear":
      return utcYear;
  }
}
function startOfInterval(interval, date2) {
  interval = typeof interval === "string" ? timeInterval(interval) : interval;
  if (date2 === void 0) {
    return (date3) => new Date(interval.floor(date3));
  }
  return new Date(interval.floor(date2));
}
function endOfInterval(interval, date2) {
  interval = typeof interval === "string" ? timeInterval(interval) : interval;
  if (date2 === void 0) {
    return (date3) => new Date(interval.offset(interval.floor(date3), 1).getTime() - 1);
  }
  return new Date(interval.offset(interval.floor(date2), 1).getTime() - 1);
}
function intervalOffset(interval, date2, offset) {
  interval = typeof interval === "string" ? timeInterval(interval) : interval;
  return interval.offset(date2, offset);
}
function intervalDifference(interval, date1, date2) {
  interval = typeof interval === "string" ? timeInterval(interval) : interval;
  if (date1 === void 0 || date2 === void 0) {
    return (date12, date22) => interval.count(date12, date22);
  }
  return interval.count(date1, date2);
}
function localPoint(event, node) {
  if (!node) {
    node = event.currentTarget ?? event.target;
  }
  if (!node || !event)
    return { x: 0, y: 0 };
  const coords = getPointFromEvent(event);
  const svg = isSVGElement(node) ? node.ownerSVGElement : node;
  const screenCTM = isSVGGraphicsElement(svg) ? svg.getScreenCTM() : null;
  if (isSVGSVGElement(svg) && screenCTM) {
    let point2 = svg.createSVGPoint();
    point2.x = coords.x;
    point2.y = coords.y;
    point2 = point2.matrixTransform(screenCTM.inverse());
    return {
      x: point2.x,
      y: point2.y
    };
  }
  const rect = node.getBoundingClientRect();
  return {
    x: coords.x - rect.left - node.clientLeft,
    y: coords.y - rect.top - node.clientTop
  };
}
function getPointFromEvent(event) {
  if (!event)
    return { x: 0, y: 0 };
  if (isTouchEvent(event)) {
    return event.changedTouches.length > 0 ? {
      x: event.changedTouches[0].clientX,
      y: event.changedTouches[0].clientY
    } : { x: 0, y: 0 };
  }
  return {
    x: event.clientX,
    y: event.clientY
  };
}
function getFormatNumber(settings, style) {
  const { numbers: numbers2 } = settings.formats;
  const styleSettings = style && style != "none" ? numbers2[style] : {};
  return {
    ...numbers2.defaults,
    ...styleSettings
  };
}
function formatNumberWithLocale(settings, number2, style, options = {}) {
  if (number2 == null) {
    return "";
  }
  if (style === "none") {
    return `${number2}`;
  }
  if (style == null) {
    style = Number.isInteger(number2) ? "integer" : "decimal";
  }
  const defaults = getFormatNumber(settings, style);
  const formatter = Intl.NumberFormat(settings.locale, {
    // Let's always starts with all defaults
    ...defaults,
    ...style !== "default" && {
      style
    },
    // Let's shorten min / max with fractionDigits
    ...{
      minimumFractionDigits: options.fractionDigits ?? defaults.fractionDigits,
      maximumFractionDigits: options.fractionDigits ?? defaults.fractionDigits
    },
    // now we bring in user specified options
    ...omitNil(options),
    ...style === "currencyRound" && {
      style: "currency",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    },
    // Let's overwrite for style=percentRound
    ...style === "percentRound" && {
      style: "percent",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    },
    // Let's overwrite for style=metric
    ...style === "metric" && {
      style: "decimal",
      notation: "compact",
      minimumFractionDigits: 0
    },
    // Let's overwrite for style=integer
    ...style === "integer" && {
      style: "decimal",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }
  });
  const value2 = formatter.format(number2);
  let suffix = options.suffix ?? "";
  if (suffix && Math.abs(number2) >= 2 && options.suffixExtraIfMany !== "") {
    suffix += options.suffixExtraIfMany ?? "s";
  }
  return `${value2}${suffix}`;
}
function round$1(value2, decimals) {
  return Number(value2.toFixed(decimals));
}
var DurationUnits;
(function(DurationUnits2) {
  DurationUnits2[DurationUnits2["Year"] = 0] = "Year";
  DurationUnits2[DurationUnits2["Day"] = 1] = "Day";
  DurationUnits2[DurationUnits2["Hour"] = 2] = "Hour";
  DurationUnits2[DurationUnits2["Minute"] = 3] = "Minute";
  DurationUnits2[DurationUnits2["Second"] = 4] = "Second";
  DurationUnits2[DurationUnits2["Millisecond"] = 5] = "Millisecond";
})(DurationUnits || (DurationUnits = {}));
class Duration {
  #milliseconds = 0;
  #seconds = 0;
  #minutes = 0;
  #hours = 0;
  #days = 0;
  #years = 0;
  constructor(options = {}) {
    const startDate = typeof options.start === "string" ? parseDate(options.start) : options.start;
    const endDate = typeof options.end === "string" ? parseDate(options.end) : options.end;
    const differenceInMs = startDate ? Math.abs(Number(endDate || /* @__PURE__ */ new Date()) - Number(startDate)) : void 0;
    if (!Number.isFinite(differenceInMs) && options.duration == null) {
      return;
    }
    this.#milliseconds = options.duration?.milliseconds ?? differenceInMs ?? 0;
    this.#seconds = options.duration?.seconds ?? 0;
    this.#minutes = options.duration?.minutes ?? 0;
    this.#hours = options.duration?.hours ?? 0;
    this.#days = options.duration?.days ?? 0;
    this.#years = options.duration?.years ?? 0;
    if (this.#milliseconds >= 1e3) {
      const carrySeconds = (this.#milliseconds - this.#milliseconds % 1e3) / 1e3;
      this.#seconds += carrySeconds;
      this.#milliseconds = this.#milliseconds - carrySeconds * 1e3;
    }
    if (this.#seconds >= 60) {
      const carryMinutes = (this.#seconds - this.#seconds % 60) / 60;
      this.#minutes += carryMinutes;
      this.#seconds = this.#seconds - carryMinutes * 60;
    }
    if (this.#minutes >= 60) {
      const carryHours = (this.#minutes - this.#minutes % 60) / 60;
      this.#hours += carryHours;
      this.#minutes = this.#minutes - carryHours * 60;
    }
    if (this.#hours >= 24) {
      const carryDays = (this.#hours - this.#hours % 24) / 24;
      this.#days += carryDays;
      this.#hours = this.#hours - carryDays * 24;
    }
    if (this.#days >= 365) {
      const carryYears = (this.#days - this.#days % 365) / 365;
      this.#years += carryYears;
      this.#days = this.#days - carryYears * 365;
    }
  }
  get years() {
    return this.#years;
  }
  get days() {
    return this.#days;
  }
  get hours() {
    return this.#hours;
  }
  get minutes() {
    return this.#minutes;
  }
  get seconds() {
    return this.#seconds;
  }
  get milliseconds() {
    return this.#milliseconds;
  }
  valueOf() {
    return this.#milliseconds + this.#seconds * 1e3 + this.#minutes * 60 * 1e3 + this.#hours * 60 * 60 * 1e3 + this.#days * 24 * 60 * 60 * 1e3 + this.#years * 365 * 24 * 60 * 60 * 1e3;
  }
  toJSON() {
    return {
      years: this.#years,
      days: this.#days,
      hours: this.#hours,
      minutes: this.#minutes,
      seconds: this.#seconds,
      milliseconds: this.#milliseconds
    };
  }
  format(options = {}) {
    const { minUnits = 99, totalUnits = 99, fractional = false, variant = "short" } = options;
    let sentenceArr = [];
    const unitNames = variant === "short" ? ["y", "d", "h", "m", "s", "ms"] : ["years", "days", "hours", "minutes", "seconds", "milliseconds"];
    const unitValues = [
      this.years,
      this.days,
      this.hours,
      this.minutes,
      this.seconds,
      this.milliseconds
    ];
    const filteredUnitValues = unitValues.filter((x2, i) => i <= minUnits);
    for (let [i, unitValue] of filteredUnitValues.entries()) {
      if (sentenceArr.length >= totalUnits) {
        break;
      }
      let unitName = unitNames[i];
      const isLastUnit = i === filteredUnitValues.length - 1 || unitValue !== 0 && sentenceArr.length + 1 >= totalUnits;
      if (fractional && isLastUnit) {
        switch (i) {
          case DurationUnits.Millisecond:
            break;
          case DurationUnits.Second:
            unitValue += round$1(this.milliseconds / 1e3, 2);
            break;
          case DurationUnits.Minute:
            unitValue += round$1(this.seconds / 60, 2);
            break;
          case DurationUnits.Hour:
            unitValue += round$1(this.minutes / 60, 2);
            break;
          case DurationUnits.Day:
            unitValue += round$1(this.hours / 24, 2);
            break;
          case DurationUnits.Year:
            unitValue += round$1(this.days / 365, 2);
            break;
        }
      }
      if (unitValue !== 0 || sentenceArr.length === 0 && isLastUnit) {
        switch (variant) {
          case "short":
            sentenceArr.push(unitValue + unitName);
            break;
          case "long":
            if (unitValue === 1) {
              unitName = unitName.slice(0, -1);
            }
            sentenceArr.push(unitValue + " " + unitName);
            break;
        }
      }
    }
    const sentence = sentenceArr.join(variant === "long" ? " and " : " ");
    return sentence;
  }
  toString() {
    return this.format();
  }
  /**
   * Returns the ISO 8601 duration string representation of the duration.
   * @returns ISO 8601 duration string (e.g. "P3Y6M4DT12H30M5S")
   * @see https://en.wikipedia.org/wiki/ISO_8601#Durations
   */
  toISOString() {
    let str = "P";
    if (this.#years)
      str += this.#years + "Y";
    if (this.#days)
      str += this.#days + "D";
    if (this.#hours || this.#minutes || this.#seconds || this.#milliseconds)
      str += "T";
    if (this.#hours)
      str += this.#hours + "H";
    if (this.#minutes)
      str += this.#minutes + "M";
    if (this.#seconds || this.#milliseconds) {
      str += this.#seconds;
      if (this.#milliseconds)
        str += "." + this.#milliseconds;
      str += "S";
    }
    if (str === "P")
      str = "PT0S";
    return str;
  }
}
function format$1(value2, formatOrConfig, options) {
  if (typeof formatOrConfig === "object") {
    const locale2 = formatOrConfig.locale ? createLocaleSettings({ locale: formatOrConfig.locale }) : defaultLocale$1;
    return formatWithLocale(locale2, value2, formatOrConfig.type, formatOrConfig.options);
  }
  return formatWithLocale(defaultLocale$1, value2, formatOrConfig, options);
}
function formatWithLocale(settings, value2, formatOrConfig, options) {
  const format2 = formatOrConfig && typeof formatOrConfig === "object" && "type" in formatOrConfig ? formatOrConfig.type : formatOrConfig;
  const formatOptions = formatOrConfig && typeof formatOrConfig === "object" && "type" in formatOrConfig && "options" in formatOrConfig ? formatOrConfig.options : options;
  if (typeof format2 === "function") {
    return format2(value2);
  } else if (value2 instanceof Date || isStringDate(value2) || format2 && (format2 in PeriodType || Object.values(periodTypeMappings).includes(format2))) {
    return formatDateWithLocale(settings, value2, format2, formatOptions);
  } else if (typeof value2 === "number") {
    return formatNumberWithLocale(settings, value2, format2, formatOptions);
  } else if (typeof value2 === "string") {
    return value2;
  } else if (value2 == null) {
    return "";
  } else {
    return `${value2}`;
  }
}
function sortFunc(value2, direction = "asc") {
  const sortDirection = direction === "asc" ? 1 : -1;
  return (a, b) => {
    const valueFn = propAccessor(value2);
    const aValue = valueFn(a);
    const bValue = valueFn(b);
    if (aValue == null || bValue == null) {
      if (aValue == null && bValue != null) {
        return -sortDirection;
      } else if (aValue != null && bValue == null) {
        return sortDirection;
      } else {
        return 0;
      }
    }
    return aValue < bValue ? -sortDirection : aValue > bValue ? sortDirection : 0;
  };
}
function define(constructor, factory, prototype) {
  constructor.prototype = factory.prototype = prototype;
  prototype.constructor = constructor;
}
function extend$1(parent, definition) {
  var prototype = Object.create(parent.prototype);
  for (var key in definition) prototype[key] = definition[key];
  return prototype;
}
function Color() {
}
var darker = 0.7;
var brighter = 1 / darker;
var reI = "\\s*([+-]?\\d+)\\s*", reN = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", reP = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", reHex = /^#([0-9a-f]{3,8})$/, reRgbInteger = new RegExp(`^rgb\\(${reI},${reI},${reI}\\)$`), reRgbPercent = new RegExp(`^rgb\\(${reP},${reP},${reP}\\)$`), reRgbaInteger = new RegExp(`^rgba\\(${reI},${reI},${reI},${reN}\\)$`), reRgbaPercent = new RegExp(`^rgba\\(${reP},${reP},${reP},${reN}\\)$`), reHslPercent = new RegExp(`^hsl\\(${reN},${reP},${reP}\\)$`), reHslaPercent = new RegExp(`^hsla\\(${reN},${reP},${reP},${reN}\\)$`);
var named = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
define(Color, color, {
  copy(channels) {
    return Object.assign(new this.constructor(), this, channels);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: color_formatHex,
  // Deprecated! Use color.formatHex.
  formatHex: color_formatHex,
  formatHex8: color_formatHex8,
  formatHsl: color_formatHsl,
  formatRgb: color_formatRgb,
  toString: color_formatRgb
});
function color_formatHex() {
  return this.rgb().formatHex();
}
function color_formatHex8() {
  return this.rgb().formatHex8();
}
function color_formatHsl() {
  return hslConvert(this).formatHsl();
}
function color_formatRgb() {
  return this.rgb().formatRgb();
}
function color(format2) {
  var m, l;
  format2 = (format2 + "").trim().toLowerCase();
  return (m = reHex.exec(format2)) ? (l = m[1].length, m = parseInt(m[1], 16), l === 6 ? rgbn(m) : l === 3 ? new Rgb(m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, (m & 15) << 4 | m & 15, 1) : l === 8 ? rgba(m >> 24 & 255, m >> 16 & 255, m >> 8 & 255, (m & 255) / 255) : l === 4 ? rgba(m >> 12 & 15 | m >> 8 & 240, m >> 8 & 15 | m >> 4 & 240, m >> 4 & 15 | m & 240, ((m & 15) << 4 | m & 15) / 255) : null) : (m = reRgbInteger.exec(format2)) ? new Rgb(m[1], m[2], m[3], 1) : (m = reRgbPercent.exec(format2)) ? new Rgb(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, 1) : (m = reRgbaInteger.exec(format2)) ? rgba(m[1], m[2], m[3], m[4]) : (m = reRgbaPercent.exec(format2)) ? rgba(m[1] * 255 / 100, m[2] * 255 / 100, m[3] * 255 / 100, m[4]) : (m = reHslPercent.exec(format2)) ? hsla(m[1], m[2] / 100, m[3] / 100, 1) : (m = reHslaPercent.exec(format2)) ? hsla(m[1], m[2] / 100, m[3] / 100, m[4]) : named.hasOwnProperty(format2) ? rgbn(named[format2]) : format2 === "transparent" ? new Rgb(NaN, NaN, NaN, 0) : null;
}
function rgbn(n) {
  return new Rgb(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function rgba(r, g, b, a) {
  if (a <= 0) r = g = b = NaN;
  return new Rgb(r, g, b, a);
}
function rgbConvert(o) {
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Rgb();
  o = o.rgb();
  return new Rgb(o.r, o.g, o.b, o.opacity);
}
function rgb$1(r, g, b, opacity) {
  return arguments.length === 1 ? rgbConvert(r) : new Rgb(r, g, b, opacity == null ? 1 : opacity);
}
function Rgb(r, g, b, opacity) {
  this.r = +r;
  this.g = +g;
  this.b = +b;
  this.opacity = +opacity;
}
define(Rgb, rgb$1, extend$1(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Rgb(this.r * k, this.g * k, this.b * k, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Rgb(clampi(this.r), clampi(this.g), clampi(this.b), clampa(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && (-0.5 <= this.g && this.g < 255.5) && (-0.5 <= this.b && this.b < 255.5) && (0 <= this.opacity && this.opacity <= 1);
  },
  hex: rgb_formatHex,
  // Deprecated! Use color.formatHex.
  formatHex: rgb_formatHex,
  formatHex8: rgb_formatHex8,
  formatRgb: rgb_formatRgb,
  toString: rgb_formatRgb
}));
function rgb_formatHex() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}`;
}
function rgb_formatHex8() {
  return `#${hex(this.r)}${hex(this.g)}${hex(this.b)}${hex((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function rgb_formatRgb() {
  const a = clampa(this.opacity);
  return `${a === 1 ? "rgb(" : "rgba("}${clampi(this.r)}, ${clampi(this.g)}, ${clampi(this.b)}${a === 1 ? ")" : `, ${a})`}`;
}
function clampa(opacity) {
  return isNaN(opacity) ? 1 : Math.max(0, Math.min(1, opacity));
}
function clampi(value2) {
  return Math.max(0, Math.min(255, Math.round(value2) || 0));
}
function hex(value2) {
  value2 = clampi(value2);
  return (value2 < 16 ? "0" : "") + value2.toString(16);
}
function hsla(h, s, l, a) {
  if (a <= 0) h = s = l = NaN;
  else if (l <= 0 || l >= 1) h = s = NaN;
  else if (s <= 0) h = NaN;
  return new Hsl(h, s, l, a);
}
function hslConvert(o) {
  if (o instanceof Hsl) return new Hsl(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Color)) o = color(o);
  if (!o) return new Hsl();
  if (o instanceof Hsl) return o;
  o = o.rgb();
  var r = o.r / 255, g = o.g / 255, b = o.b / 255, min2 = Math.min(r, g, b), max2 = Math.max(r, g, b), h = NaN, s = max2 - min2, l = (max2 + min2) / 2;
  if (s) {
    if (r === max2) h = (g - b) / s + (g < b) * 6;
    else if (g === max2) h = (b - r) / s + 2;
    else h = (r - g) / s + 4;
    s /= l < 0.5 ? max2 + min2 : 2 - max2 - min2;
    h *= 60;
  } else {
    s = l > 0 && l < 1 ? 0 : h;
  }
  return new Hsl(h, s, l, o.opacity);
}
function hsl(h, s, l, opacity) {
  return arguments.length === 1 ? hslConvert(h) : new Hsl(h, s, l, opacity == null ? 1 : opacity);
}
function Hsl(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}
define(Hsl, hsl, extend$1(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Hsl(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = this.h % 360 + (this.h < 0) * 360, s = isNaN(h) || isNaN(this.s) ? 0 : this.s, l = this.l, m2 = l + (l < 0.5 ? l : 1 - l) * s, m1 = 2 * l - m2;
    return new Rgb(
      hsl2rgb(h >= 240 ? h - 240 : h + 120, m1, m2),
      hsl2rgb(h, m1, m2),
      hsl2rgb(h < 120 ? h + 240 : h - 120, m1, m2),
      this.opacity
    );
  },
  clamp() {
    return new Hsl(clamph(this.h), clampt(this.s), clampt(this.l), clampa(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && (0 <= this.l && this.l <= 1) && (0 <= this.opacity && this.opacity <= 1);
  },
  formatHsl() {
    const a = clampa(this.opacity);
    return `${a === 1 ? "hsl(" : "hsla("}${clamph(this.h)}, ${clampt(this.s) * 100}%, ${clampt(this.l) * 100}%${a === 1 ? ")" : `, ${a})`}`;
  }
}));
function clamph(value2) {
  value2 = (value2 || 0) % 360;
  return value2 < 0 ? value2 + 360 : value2;
}
function clampt(value2) {
  return Math.max(0, Math.min(1, value2 || 0));
}
function hsl2rgb(h, m1, m2) {
  return (h < 60 ? m1 + (m2 - m1) * h / 60 : h < 180 ? m2 : h < 240 ? m1 + (m2 - m1) * (240 - h) / 60 : m1) * 255;
}
const radians = Math.PI / 180;
const degrees = 180 / Math.PI;
const K = 18, Xn = 0.96422, Yn = 1, Zn = 0.82521, t0 = 4 / 29, t1 = 6 / 29, t2 = 3 * t1 * t1, t3 = t1 * t1 * t1;
function labConvert(o) {
  if (o instanceof Lab) return new Lab(o.l, o.a, o.b, o.opacity);
  if (o instanceof Hcl) return hcl2lab(o);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = rgb2lrgb(o.r), g = rgb2lrgb(o.g), b = rgb2lrgb(o.b), y2 = xyz2lab((0.2225045 * r + 0.7168786 * g + 0.0606169 * b) / Yn), x2, z;
  if (r === g && g === b) x2 = z = y2;
  else {
    x2 = xyz2lab((0.4360747 * r + 0.3850649 * g + 0.1430804 * b) / Xn);
    z = xyz2lab((0.0139322 * r + 0.0971045 * g + 0.7141733 * b) / Zn);
  }
  return new Lab(116 * y2 - 16, 500 * (x2 - y2), 200 * (y2 - z), o.opacity);
}
function lab(l, a, b, opacity) {
  return arguments.length === 1 ? labConvert(l) : new Lab(l, a, b, opacity == null ? 1 : opacity);
}
function Lab(l, a, b, opacity) {
  this.l = +l;
  this.a = +a;
  this.b = +b;
  this.opacity = +opacity;
}
define(Lab, lab, extend$1(Color, {
  brighter(k) {
    return new Lab(this.l + K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  darker(k) {
    return new Lab(this.l - K * (k == null ? 1 : k), this.a, this.b, this.opacity);
  },
  rgb() {
    var y2 = (this.l + 16) / 116, x2 = isNaN(this.a) ? y2 : y2 + this.a / 500, z = isNaN(this.b) ? y2 : y2 - this.b / 200;
    x2 = Xn * lab2xyz(x2);
    y2 = Yn * lab2xyz(y2);
    z = Zn * lab2xyz(z);
    return new Rgb(
      lrgb2rgb(3.1338561 * x2 - 1.6168667 * y2 - 0.4906146 * z),
      lrgb2rgb(-0.9787684 * x2 + 1.9161415 * y2 + 0.033454 * z),
      lrgb2rgb(0.0719453 * x2 - 0.2289914 * y2 + 1.4052427 * z),
      this.opacity
    );
  }
}));
function xyz2lab(t) {
  return t > t3 ? Math.pow(t, 1 / 3) : t / t2 + t0;
}
function lab2xyz(t) {
  return t > t1 ? t * t * t : t2 * (t - t0);
}
function lrgb2rgb(x2) {
  return 255 * (x2 <= 31308e-7 ? 12.92 * x2 : 1.055 * Math.pow(x2, 1 / 2.4) - 0.055);
}
function rgb2lrgb(x2) {
  return (x2 /= 255) <= 0.04045 ? x2 / 12.92 : Math.pow((x2 + 0.055) / 1.055, 2.4);
}
function hclConvert(o) {
  if (o instanceof Hcl) return new Hcl(o.h, o.c, o.l, o.opacity);
  if (!(o instanceof Lab)) o = labConvert(o);
  if (o.a === 0 && o.b === 0) return new Hcl(NaN, 0 < o.l && o.l < 100 ? 0 : NaN, o.l, o.opacity);
  var h = Math.atan2(o.b, o.a) * degrees;
  return new Hcl(h < 0 ? h + 360 : h, Math.sqrt(o.a * o.a + o.b * o.b), o.l, o.opacity);
}
function hcl(h, c, l, opacity) {
  return arguments.length === 1 ? hclConvert(h) : new Hcl(h, c, l, opacity == null ? 1 : opacity);
}
function Hcl(h, c, l, opacity) {
  this.h = +h;
  this.c = +c;
  this.l = +l;
  this.opacity = +opacity;
}
function hcl2lab(o) {
  if (isNaN(o.h)) return new Lab(o.l, 0, 0, o.opacity);
  var h = o.h * radians;
  return new Lab(o.l, Math.cos(h) * o.c, Math.sin(h) * o.c, o.opacity);
}
define(Hcl, hcl, extend$1(Color, {
  brighter(k) {
    return new Hcl(this.h, this.c, this.l + K * (k == null ? 1 : k), this.opacity);
  },
  darker(k) {
    return new Hcl(this.h, this.c, this.l - K * (k == null ? 1 : k), this.opacity);
  },
  rgb() {
    return hcl2lab(this).rgb();
  }
}));
var A = -0.14861, B = 1.78277, C = -0.29227, D = -0.90649, E = 1.97294, ED = E * D, EB = E * B, BC_DA = B * C - D * A;
function cubehelixConvert(o) {
  if (o instanceof Cubehelix) return new Cubehelix(o.h, o.s, o.l, o.opacity);
  if (!(o instanceof Rgb)) o = rgbConvert(o);
  var r = o.r / 255, g = o.g / 255, b = o.b / 255, l = (BC_DA * b + ED * r - EB * g) / (BC_DA + ED - EB), bl = b - l, k = (E * (g - l) - C * bl) / D, s = Math.sqrt(k * k + bl * bl) / (E * l * (1 - l)), h = s ? Math.atan2(k, bl) * degrees - 120 : NaN;
  return new Cubehelix(h < 0 ? h + 360 : h, s, l, o.opacity);
}
function cubehelix$1(h, s, l, opacity) {
  return arguments.length === 1 ? cubehelixConvert(h) : new Cubehelix(h, s, l, opacity == null ? 1 : opacity);
}
function Cubehelix(h, s, l, opacity) {
  this.h = +h;
  this.s = +s;
  this.l = +l;
  this.opacity = +opacity;
}
define(Cubehelix, cubehelix$1, extend$1(Color, {
  brighter(k) {
    k = k == null ? brighter : Math.pow(brighter, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  darker(k) {
    k = k == null ? darker : Math.pow(darker, k);
    return new Cubehelix(this.h, this.s, this.l * k, this.opacity);
  },
  rgb() {
    var h = isNaN(this.h) ? 0 : (this.h + 120) * radians, l = +this.l, a = isNaN(this.s) ? 0 : this.s * l * (1 - l), cosh2 = Math.cos(h), sinh2 = Math.sin(h);
    return new Rgb(
      255 * (l + a * (A * cosh2 + B * sinh2)),
      255 * (l + a * (C * cosh2 + D * sinh2)),
      255 * (l + a * (E * cosh2)),
      this.opacity
    );
  }
}));
var constant$1 = (x2) => () => x2;
function linear$1(a, d) {
  return function(t) {
    return a + t * d;
  };
}
function exponential(a, b, y2) {
  return a = Math.pow(a, y2), b = Math.pow(b, y2) - a, y2 = 1 / y2, function(t) {
    return Math.pow(a + t * b, y2);
  };
}
function hue$1(a, b) {
  var d = b - a;
  return d ? linear$1(a, d > 180 || d < -180 ? d - 360 * Math.round(d / 360) : d) : constant$1(isNaN(a) ? b : a);
}
function gamma(y2) {
  return (y2 = +y2) === 1 ? nogamma : function(a, b) {
    return b - a ? exponential(a, b, y2) : constant$1(isNaN(a) ? b : a);
  };
}
function nogamma(a, b) {
  var d = b - a;
  return d ? linear$1(a, d) : constant$1(isNaN(a) ? b : a);
}
var rgb = (function rgbGamma(y2) {
  var color2 = gamma(y2);
  function rgb2(start, end) {
    var r = color2((start = rgb$1(start)).r, (end = rgb$1(end)).r), g = color2(start.g, end.g), b = color2(start.b, end.b), opacity = nogamma(start.opacity, end.opacity);
    return function(t) {
      start.r = r(t);
      start.g = g(t);
      start.b = b(t);
      start.opacity = opacity(t);
      return start + "";
    };
  }
  rgb2.gamma = rgbGamma;
  return rgb2;
})(1);
function numberArray(a, b) {
  if (!b) b = [];
  var n = a ? Math.min(b.length, a.length) : 0, c = b.slice(), i;
  return function(t) {
    for (i = 0; i < n; ++i) c[i] = a[i] * (1 - t) + b[i] * t;
    return c;
  };
}
function isNumberArray(x2) {
  return ArrayBuffer.isView(x2) && !(x2 instanceof DataView);
}
function genericArray(a, b) {
  var nb = b ? b.length : 0, na = a ? Math.min(nb, a.length) : 0, x2 = new Array(na), c = new Array(nb), i;
  for (i = 0; i < na; ++i) x2[i] = value(a[i], b[i]);
  for (; i < nb; ++i) c[i] = b[i];
  return function(t) {
    for (i = 0; i < na; ++i) c[i] = x2[i](t);
    return c;
  };
}
function date$1(a, b) {
  var d = /* @__PURE__ */ new Date();
  return a = +a, b = +b, function(t) {
    return d.setTime(a * (1 - t) + b * t), d;
  };
}
function number$2(a, b) {
  return a = +a, b = +b, function(t) {
    return a * (1 - t) + b * t;
  };
}
function object(a, b) {
  var i = {}, c = {}, k;
  if (a === null || typeof a !== "object") a = {};
  if (b === null || typeof b !== "object") b = {};
  for (k in b) {
    if (k in a) {
      i[k] = value(a[k], b[k]);
    } else {
      c[k] = b[k];
    }
  }
  return function(t) {
    for (k in i) c[k] = i[k](t);
    return c;
  };
}
var reA = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, reB = new RegExp(reA.source, "g");
function zero(b) {
  return function() {
    return b;
  };
}
function one(b) {
  return function(t) {
    return b(t) + "";
  };
}
function string(a, b) {
  var bi = reA.lastIndex = reB.lastIndex = 0, am, bm, bs, i = -1, s = [], q = [];
  a = a + "", b = b + "";
  while ((am = reA.exec(a)) && (bm = reB.exec(b))) {
    if ((bs = bm.index) > bi) {
      bs = b.slice(bi, bs);
      if (s[i]) s[i] += bs;
      else s[++i] = bs;
    }
    if ((am = am[0]) === (bm = bm[0])) {
      if (s[i]) s[i] += bm;
      else s[++i] = bm;
    } else {
      s[++i] = null;
      q.push({ i, x: number$2(am, bm) });
    }
    bi = reB.lastIndex;
  }
  if (bi < b.length) {
    bs = b.slice(bi);
    if (s[i]) s[i] += bs;
    else s[++i] = bs;
  }
  return s.length < 2 ? q[0] ? one(q[0].x) : zero(b) : (b = q.length, function(t) {
    for (var i2 = 0, o; i2 < b; ++i2) s[(o = q[i2]).i] = o.x(t);
    return s.join("");
  });
}
function value(a, b) {
  var t = typeof b, c;
  return b == null || t === "boolean" ? constant$1(b) : (t === "number" ? number$2 : t === "string" ? (c = color(b)) ? (b = c, rgb) : string : b instanceof color ? rgb : b instanceof Date ? date$1 : isNumberArray(b) ? numberArray : Array.isArray(b) ? genericArray : typeof b.valueOf !== "function" && typeof b.toString !== "function" || isNaN(b) ? object : number$2)(a, b);
}
function round(a, b) {
  return a = +a, b = +b, function(t) {
    return Math.round(a * (1 - t) + b * t);
  };
}
var epsilon2 = 1e-12;
function cosh(x2) {
  return ((x2 = Math.exp(x2)) + 1 / x2) / 2;
}
function sinh(x2) {
  return ((x2 = Math.exp(x2)) - 1 / x2) / 2;
}
function tanh(x2) {
  return ((x2 = Math.exp(2 * x2)) - 1) / (x2 + 1);
}
(function zoomRho(rho, rho2, rho4) {
  function zoom(p0, p1) {
    var ux0 = p0[0], uy0 = p0[1], w0 = p0[2], ux1 = p1[0], uy1 = p1[1], w1 = p1[2], dx = ux1 - ux0, dy = uy1 - uy0, d2 = dx * dx + dy * dy, i, S;
    if (d2 < epsilon2) {
      S = Math.log(w1 / w0) / rho;
      i = function(t) {
        return [
          ux0 + t * dx,
          uy0 + t * dy,
          w0 * Math.exp(rho * t * S)
        ];
      };
    } else {
      var d1 = Math.sqrt(d2), b0 = (w1 * w1 - w0 * w0 + rho4 * d2) / (2 * w0 * rho2 * d1), b1 = (w1 * w1 - w0 * w0 - rho4 * d2) / (2 * w1 * rho2 * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
      S = (r1 - r0) / rho;
      i = function(t) {
        var s = t * S, coshr0 = cosh(r0), u = w0 / (rho2 * d1) * (coshr0 * tanh(rho * s + r0) - sinh(r0));
        return [
          ux0 + u * dx,
          uy0 + u * dy,
          w0 * coshr0 / cosh(rho * s + r0)
        ];
      };
    }
    i.duration = Math.abs(S) * 1e3 * rho / Math.SQRT2;
    return i;
  }
  zoom.rho = function(_) {
    var _1 = Math.max(1e-3, +_), _2 = _1 * _1, _4 = _2 * _2;
    return zoomRho(_1, _2, _4);
  };
  return zoom;
})(Math.SQRT2, 2, 4);
function cubehelix(hue) {
  return (function cubehelixGamma(y2) {
    y2 = +y2;
    function cubehelix2(start, end) {
      var h = hue((start = cubehelix$1(start)).h, (end = cubehelix$1(end)).h), s = nogamma(start.s, end.s), l = nogamma(start.l, end.l), opacity = nogamma(start.opacity, end.opacity);
      return function(t) {
        start.h = h(t);
        start.s = s(t);
        start.l = l(Math.pow(t, y2));
        start.opacity = opacity(t);
        return start + "";
      };
    }
    cubehelix2.gamma = cubehelixGamma;
    return cubehelix2;
  })(1);
}
cubehelix(hue$1);
cubehelix(nogamma);
function quantize(interpolator, n) {
  var samples = new Array(n);
  for (var i = 0; i < n; ++i) samples[i] = interpolator(i / (n - 1));
  return samples;
}
function formatDecimal(x2) {
  return Math.abs(x2 = Math.round(x2)) >= 1e21 ? x2.toLocaleString("en").replace(/,/g, "") : x2.toString(10);
}
function formatDecimalParts(x2, p) {
  if (!isFinite(x2) || x2 === 0) return null;
  var i = (x2 = p ? x2.toExponential(p - 1) : x2.toExponential()).indexOf("e"), coefficient = x2.slice(0, i);
  return [
    coefficient.length > 1 ? coefficient[0] + coefficient.slice(2) : coefficient,
    +x2.slice(i + 1)
  ];
}
function exponent(x2) {
  return x2 = formatDecimalParts(Math.abs(x2)), x2 ? x2[1] : NaN;
}
function formatGroup(grouping, thousands) {
  return function(value2, width) {
    var i = value2.length, t = [], j = 0, g = grouping[0], length = 0;
    while (i > 0 && g > 0) {
      if (length + g + 1 > width) g = Math.max(1, width - length);
      t.push(value2.substring(i -= g, i + g));
      if ((length += g + 1) > width) break;
      g = grouping[j = (j + 1) % grouping.length];
    }
    return t.reverse().join(thousands);
  };
}
function formatNumerals(numerals) {
  return function(value2) {
    return value2.replace(/[0-9]/g, function(i) {
      return numerals[+i];
    });
  };
}
var re = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function formatSpecifier(specifier) {
  if (!(match = re.exec(specifier))) throw new Error("invalid format: " + specifier);
  var match;
  return new FormatSpecifier({
    fill: match[1],
    align: match[2],
    sign: match[3],
    symbol: match[4],
    zero: match[5],
    width: match[6],
    comma: match[7],
    precision: match[8] && match[8].slice(1),
    trim: match[9],
    type: match[10]
  });
}
formatSpecifier.prototype = FormatSpecifier.prototype;
function FormatSpecifier(specifier) {
  this.fill = specifier.fill === void 0 ? " " : specifier.fill + "";
  this.align = specifier.align === void 0 ? ">" : specifier.align + "";
  this.sign = specifier.sign === void 0 ? "-" : specifier.sign + "";
  this.symbol = specifier.symbol === void 0 ? "" : specifier.symbol + "";
  this.zero = !!specifier.zero;
  this.width = specifier.width === void 0 ? void 0 : +specifier.width;
  this.comma = !!specifier.comma;
  this.precision = specifier.precision === void 0 ? void 0 : +specifier.precision;
  this.trim = !!specifier.trim;
  this.type = specifier.type === void 0 ? "" : specifier.type + "";
}
FormatSpecifier.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function formatTrim(s) {
  out: for (var n = s.length, i = 1, i0 = -1, i1; i < n; ++i) {
    switch (s[i]) {
      case ".":
        i0 = i1 = i;
        break;
      case "0":
        if (i0 === 0) i0 = i;
        i1 = i;
        break;
      default:
        if (!+s[i]) break out;
        if (i0 > 0) i0 = 0;
        break;
    }
  }
  return i0 > 0 ? s.slice(0, i0) + s.slice(i1 + 1) : s;
}
var prefixExponent;
function formatPrefixAuto(x2, p) {
  var d = formatDecimalParts(x2, p);
  if (!d) return prefixExponent = void 0, x2.toPrecision(p);
  var coefficient = d[0], exponent2 = d[1], i = exponent2 - (prefixExponent = Math.max(-8, Math.min(8, Math.floor(exponent2 / 3))) * 3) + 1, n = coefficient.length;
  return i === n ? coefficient : i > n ? coefficient + new Array(i - n + 1).join("0") : i > 0 ? coefficient.slice(0, i) + "." + coefficient.slice(i) : "0." + new Array(1 - i).join("0") + formatDecimalParts(x2, Math.max(0, p + i - 1))[0];
}
function formatRounded(x2, p) {
  var d = formatDecimalParts(x2, p);
  if (!d) return x2 + "";
  var coefficient = d[0], exponent2 = d[1];
  return exponent2 < 0 ? "0." + new Array(-exponent2).join("0") + coefficient : coefficient.length > exponent2 + 1 ? coefficient.slice(0, exponent2 + 1) + "." + coefficient.slice(exponent2 + 1) : coefficient + new Array(exponent2 - coefficient.length + 2).join("0");
}
var formatTypes = {
  "%": (x2, p) => (x2 * 100).toFixed(p),
  "b": (x2) => Math.round(x2).toString(2),
  "c": (x2) => x2 + "",
  "d": formatDecimal,
  "e": (x2, p) => x2.toExponential(p),
  "f": (x2, p) => x2.toFixed(p),
  "g": (x2, p) => x2.toPrecision(p),
  "o": (x2) => Math.round(x2).toString(8),
  "p": (x2, p) => formatRounded(x2 * 100, p),
  "r": formatRounded,
  "s": formatPrefixAuto,
  "X": (x2) => Math.round(x2).toString(16).toUpperCase(),
  "x": (x2) => Math.round(x2).toString(16)
};
function identity$2(x2) {
  return x2;
}
var map = Array.prototype.map, prefixes = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function formatLocale(locale2) {
  var group2 = locale2.grouping === void 0 || locale2.thousands === void 0 ? identity$2 : formatGroup(map.call(locale2.grouping, Number), locale2.thousands + ""), currencyPrefix = locale2.currency === void 0 ? "" : locale2.currency[0] + "", currencySuffix = locale2.currency === void 0 ? "" : locale2.currency[1] + "", decimal = locale2.decimal === void 0 ? "." : locale2.decimal + "", numerals = locale2.numerals === void 0 ? identity$2 : formatNumerals(map.call(locale2.numerals, String)), percent = locale2.percent === void 0 ? "%" : locale2.percent + "", minus = locale2.minus === void 0 ? "−" : locale2.minus + "", nan = locale2.nan === void 0 ? "NaN" : locale2.nan + "";
  function newFormat(specifier, options) {
    specifier = formatSpecifier(specifier);
    var fill = specifier.fill, align = specifier.align, sign2 = specifier.sign, symbol = specifier.symbol, zero2 = specifier.zero, width = specifier.width, comma = specifier.comma, precision = specifier.precision, trim = specifier.trim, type = specifier.type;
    if (type === "n") comma = true, type = "g";
    else if (!formatTypes[type]) precision === void 0 && (precision = 12), trim = true, type = "g";
    if (zero2 || fill === "0" && align === "=") zero2 = true, fill = "0", align = "=";
    var prefix = (options && options.prefix !== void 0 ? options.prefix : "") + (symbol === "$" ? currencyPrefix : symbol === "#" && /[boxX]/.test(type) ? "0" + type.toLowerCase() : ""), suffix = (symbol === "$" ? currencySuffix : /[%p]/.test(type) ? percent : "") + (options && options.suffix !== void 0 ? options.suffix : "");
    var formatType = formatTypes[type], maybeSuffix = /[defgprs%]/.test(type);
    precision = precision === void 0 ? 6 : /[gprs]/.test(type) ? Math.max(1, Math.min(21, precision)) : Math.max(0, Math.min(20, precision));
    function format2(value2) {
      var valuePrefix = prefix, valueSuffix = suffix, i, n, c;
      if (type === "c") {
        valueSuffix = formatType(value2) + valueSuffix;
        value2 = "";
      } else {
        value2 = +value2;
        var valueNegative = value2 < 0 || 1 / value2 < 0;
        value2 = isNaN(value2) ? nan : formatType(Math.abs(value2), precision);
        if (trim) value2 = formatTrim(value2);
        if (valueNegative && +value2 === 0 && sign2 !== "+") valueNegative = false;
        valuePrefix = (valueNegative ? sign2 === "(" ? sign2 : minus : sign2 === "-" || sign2 === "(" ? "" : sign2) + valuePrefix;
        valueSuffix = (type === "s" && !isNaN(value2) && prefixExponent !== void 0 ? prefixes[8 + prefixExponent / 3] : "") + valueSuffix + (valueNegative && sign2 === "(" ? ")" : "");
        if (maybeSuffix) {
          i = -1, n = value2.length;
          while (++i < n) {
            if (c = value2.charCodeAt(i), 48 > c || c > 57) {
              valueSuffix = (c === 46 ? decimal + value2.slice(i + 1) : value2.slice(i)) + valueSuffix;
              value2 = value2.slice(0, i);
              break;
            }
          }
        }
      }
      if (comma && !zero2) value2 = group2(value2, Infinity);
      var length = valuePrefix.length + value2.length + valueSuffix.length, padding = length < width ? new Array(width - length + 1).join(fill) : "";
      if (comma && zero2) value2 = group2(padding + value2, padding.length ? width - valueSuffix.length : Infinity), padding = "";
      switch (align) {
        case "<":
          value2 = valuePrefix + value2 + valueSuffix + padding;
          break;
        case "=":
          value2 = valuePrefix + padding + value2 + valueSuffix;
          break;
        case "^":
          value2 = padding.slice(0, length = padding.length >> 1) + valuePrefix + value2 + valueSuffix + padding.slice(length);
          break;
        default:
          value2 = padding + valuePrefix + value2 + valueSuffix;
          break;
      }
      return numerals(value2);
    }
    format2.toString = function() {
      return specifier + "";
    };
    return format2;
  }
  function formatPrefix2(specifier, value2) {
    var e = Math.max(-8, Math.min(8, Math.floor(exponent(value2) / 3))) * 3, k = Math.pow(10, -e), f2 = newFormat((specifier = formatSpecifier(specifier), specifier.type = "f", specifier), { suffix: prefixes[8 + e / 3] });
    return function(value3) {
      return f2(k * value3);
    };
  }
  return {
    format: newFormat,
    formatPrefix: formatPrefix2
  };
}
var locale;
var format;
var formatPrefix;
defaultLocale({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function defaultLocale(definition) {
  locale = formatLocale(definition);
  format = locale.format;
  formatPrefix = locale.formatPrefix;
  return locale;
}
function precisionFixed(step2) {
  return Math.max(0, -exponent(Math.abs(step2)));
}
function precisionPrefix(step2, value2) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(exponent(value2) / 3))) * 3 - exponent(Math.abs(step2)));
}
function precisionRound(step2, max2) {
  step2 = Math.abs(step2), max2 = Math.abs(max2) - step2;
  return Math.max(0, exponent(max2) - exponent(step2)) + 1;
}
function initRange(domain, range2) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(domain);
      break;
    default:
      this.range(range2).domain(domain);
      break;
  }
  return this;
}
const implicit = /* @__PURE__ */ Symbol("implicit");
function ordinal() {
  var index = new InternMap(), domain = [], range2 = [], unknown = implicit;
  function scale(d) {
    let i = index.get(d);
    if (i === void 0) {
      if (unknown !== implicit) return unknown;
      index.set(d, i = domain.push(d) - 1);
    }
    return range2[i % range2.length];
  }
  scale.domain = function(_) {
    if (!arguments.length) return domain.slice();
    domain = [], index = new InternMap();
    for (const value2 of _) {
      if (index.has(value2)) continue;
      index.set(value2, domain.push(value2) - 1);
    }
    return scale;
  };
  scale.range = function(_) {
    return arguments.length ? (range2 = Array.from(_), scale) : range2.slice();
  };
  scale.unknown = function(_) {
    return arguments.length ? (unknown = _, scale) : unknown;
  };
  scale.copy = function() {
    return ordinal(domain, range2).unknown(unknown);
  };
  initRange.apply(scale, arguments);
  return scale;
}
function band() {
  var scale = ordinal().unknown(void 0), domain = scale.domain, ordinalRange = scale.range, r0 = 0, r1 = 1, step2, bandwidth, round2 = false, paddingInner = 0, paddingOuter = 0, align = 0.5;
  delete scale.unknown;
  function rescale() {
    var n = domain().length, reverse = r1 < r0, start = reverse ? r1 : r0, stop = reverse ? r0 : r1;
    step2 = (stop - start) / Math.max(1, n - paddingInner + paddingOuter * 2);
    if (round2) step2 = Math.floor(step2);
    start += (stop - start - step2 * (n - paddingInner)) * align;
    bandwidth = step2 * (1 - paddingInner);
    if (round2) start = Math.round(start), bandwidth = Math.round(bandwidth);
    var values = range$1(n).map(function(i) {
      return start + step2 * i;
    });
    return ordinalRange(reverse ? values.reverse() : values);
  }
  scale.domain = function(_) {
    return arguments.length ? (domain(_), rescale()) : domain();
  };
  scale.range = function(_) {
    return arguments.length ? ([r0, r1] = _, r0 = +r0, r1 = +r1, rescale()) : [r0, r1];
  };
  scale.rangeRound = function(_) {
    return [r0, r1] = _, r0 = +r0, r1 = +r1, round2 = true, rescale();
  };
  scale.bandwidth = function() {
    return bandwidth;
  };
  scale.step = function() {
    return step2;
  };
  scale.round = function(_) {
    return arguments.length ? (round2 = !!_, rescale()) : round2;
  };
  scale.padding = function(_) {
    return arguments.length ? (paddingInner = Math.min(1, paddingOuter = +_), rescale()) : paddingInner;
  };
  scale.paddingInner = function(_) {
    return arguments.length ? (paddingInner = Math.min(1, _), rescale()) : paddingInner;
  };
  scale.paddingOuter = function(_) {
    return arguments.length ? (paddingOuter = +_, rescale()) : paddingOuter;
  };
  scale.align = function(_) {
    return arguments.length ? (align = Math.max(0, Math.min(1, _)), rescale()) : align;
  };
  scale.copy = function() {
    return band(domain(), [r0, r1]).round(round2).paddingInner(paddingInner).paddingOuter(paddingOuter).align(align);
  };
  return initRange.apply(rescale(), arguments);
}
function constants(x2) {
  return function() {
    return x2;
  };
}
function number$1(x2) {
  return +x2;
}
var unit = [0, 1];
function identity$1(x2) {
  return x2;
}
function normalize(a, b) {
  return (b -= a = +a) ? function(x2) {
    return (x2 - a) / b;
  } : constants(isNaN(b) ? NaN : 0.5);
}
function clamper(a, b) {
  var t;
  if (a > b) t = a, a = b, b = t;
  return function(x2) {
    return Math.max(a, Math.min(b, x2));
  };
}
function bimap(domain, range2, interpolate) {
  var d0 = domain[0], d1 = domain[1], r0 = range2[0], r1 = range2[1];
  if (d1 < d0) d0 = normalize(d1, d0), r0 = interpolate(r1, r0);
  else d0 = normalize(d0, d1), r0 = interpolate(r0, r1);
  return function(x2) {
    return r0(d0(x2));
  };
}
function polymap(domain, range2, interpolate) {
  var j = Math.min(domain.length, range2.length) - 1, d = new Array(j), r = new Array(j), i = -1;
  if (domain[j] < domain[0]) {
    domain = domain.slice().reverse();
    range2 = range2.slice().reverse();
  }
  while (++i < j) {
    d[i] = normalize(domain[i], domain[i + 1]);
    r[i] = interpolate(range2[i], range2[i + 1]);
  }
  return function(x2) {
    var i2 = bisectRight(domain, x2, 1, j) - 1;
    return r[i2](d[i2](x2));
  };
}
function copy$1(source, target) {
  return target.domain(source.domain()).range(source.range()).interpolate(source.interpolate()).clamp(source.clamp()).unknown(source.unknown());
}
function transformer$2() {
  var domain = unit, range2 = unit, interpolate$1 = value, transform, untransform, unknown, clamp2 = identity$1, piecewise, output, input;
  function rescale() {
    var n = Math.min(domain.length, range2.length);
    if (clamp2 !== identity$1) clamp2 = clamper(domain[0], domain[n - 1]);
    piecewise = n > 2 ? polymap : bimap;
    output = input = null;
    return scale;
  }
  function scale(x2) {
    return x2 == null || isNaN(x2 = +x2) ? unknown : (output || (output = piecewise(domain.map(transform), range2, interpolate$1)))(transform(clamp2(x2)));
  }
  scale.invert = function(y2) {
    return clamp2(untransform((input || (input = piecewise(range2, domain.map(transform), number$2)))(y2)));
  };
  scale.domain = function(_) {
    return arguments.length ? (domain = Array.from(_, number$1), rescale()) : domain.slice();
  };
  scale.range = function(_) {
    return arguments.length ? (range2 = Array.from(_), rescale()) : range2.slice();
  };
  scale.rangeRound = function(_) {
    return range2 = Array.from(_), interpolate$1 = round, rescale();
  };
  scale.clamp = function(_) {
    return arguments.length ? (clamp2 = _ ? true : identity$1, rescale()) : clamp2 !== identity$1;
  };
  scale.interpolate = function(_) {
    return arguments.length ? (interpolate$1 = _, rescale()) : interpolate$1;
  };
  scale.unknown = function(_) {
    return arguments.length ? (unknown = _, scale) : unknown;
  };
  return function(t, u) {
    transform = t, untransform = u;
    return rescale();
  };
}
function continuous() {
  return transformer$2()(identity$1, identity$1);
}
function tickFormat(start, stop, count, specifier) {
  var step2 = tickStep(start, stop, count), precision;
  specifier = formatSpecifier(specifier == null ? ",f" : specifier);
  switch (specifier.type) {
    case "s": {
      var value2 = Math.max(Math.abs(start), Math.abs(stop));
      if (specifier.precision == null && !isNaN(precision = precisionPrefix(step2, value2))) specifier.precision = precision;
      return formatPrefix(specifier, value2);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      if (specifier.precision == null && !isNaN(precision = precisionRound(step2, Math.max(Math.abs(start), Math.abs(stop))))) specifier.precision = precision - (specifier.type === "e");
      break;
    }
    case "f":
    case "%": {
      if (specifier.precision == null && !isNaN(precision = precisionFixed(step2))) specifier.precision = precision - (specifier.type === "%") * 2;
      break;
    }
  }
  return format(specifier);
}
function linearish(scale) {
  var domain = scale.domain;
  scale.ticks = function(count) {
    var d = domain();
    return ticks(d[0], d[d.length - 1], count == null ? 10 : count);
  };
  scale.tickFormat = function(count, specifier) {
    var d = domain();
    return tickFormat(d[0], d[d.length - 1], count == null ? 10 : count, specifier);
  };
  scale.nice = function(count) {
    if (count == null) count = 10;
    var d = domain();
    var i0 = 0;
    var i1 = d.length - 1;
    var start = d[i0];
    var stop = d[i1];
    var prestep;
    var step2;
    var maxIter = 10;
    if (stop < start) {
      step2 = start, start = stop, stop = step2;
      step2 = i0, i0 = i1, i1 = step2;
    }
    while (maxIter-- > 0) {
      step2 = tickIncrement(start, stop, count);
      if (step2 === prestep) {
        d[i0] = start;
        d[i1] = stop;
        return domain(d);
      } else if (step2 > 0) {
        start = Math.floor(start / step2) * step2;
        stop = Math.ceil(stop / step2) * step2;
      } else if (step2 < 0) {
        start = Math.ceil(start * step2) / step2;
        stop = Math.floor(stop * step2) / step2;
      } else {
        break;
      }
      prestep = step2;
    }
    return scale;
  };
  return scale;
}
function linear() {
  var scale = continuous();
  scale.copy = function() {
    return copy$1(scale, linear());
  };
  initRange.apply(scale, arguments);
  return linearish(scale);
}
function nice(domain, interval) {
  domain = domain.slice();
  var i0 = 0, i1 = domain.length - 1, x0 = domain[i0], x1 = domain[i1], t;
  if (x1 < x0) {
    t = i0, i0 = i1, i1 = t;
    t = x0, x0 = x1, x1 = t;
  }
  domain[i0] = interval.floor(x0);
  domain[i1] = interval.ceil(x1);
  return domain;
}
function transformPow(exponent2) {
  return function(x2) {
    return x2 < 0 ? -Math.pow(-x2, exponent2) : Math.pow(x2, exponent2);
  };
}
function transformSqrt(x2) {
  return x2 < 0 ? -Math.sqrt(-x2) : Math.sqrt(x2);
}
function transformSquare(x2) {
  return x2 < 0 ? -x2 * x2 : x2 * x2;
}
function powish(transform) {
  var scale = transform(identity$1, identity$1), exponent2 = 1;
  function rescale() {
    return exponent2 === 1 ? transform(identity$1, identity$1) : exponent2 === 0.5 ? transform(transformSqrt, transformSquare) : transform(transformPow(exponent2), transformPow(1 / exponent2));
  }
  scale.exponent = function(_) {
    return arguments.length ? (exponent2 = +_, rescale()) : exponent2;
  };
  return linearish(scale);
}
function pow$1() {
  var scale = powish(transformer$2());
  scale.copy = function() {
    return copy$1(scale, pow$1()).exponent(scale.exponent());
  };
  initRange.apply(scale, arguments);
  return scale;
}
function sqrt$1() {
  return pow$1.apply(null, arguments).exponent(0.5);
}
function date(t) {
  return new Date(t);
}
function number(t) {
  return t instanceof Date ? +t : Math.round(t);
}
function calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2) {
  var scale = continuous(), invert = scale.invert, domain = scale.domain;
  var formatMillisecond = format2(".%L"), formatSecond = format2(":%S"), formatMinute = format2("%I:%M"), formatHour = format2("%I %p"), formatDay = format2("%a %d"), formatWeek = format2("%b %d"), formatMonth = format2("%B"), formatYear2 = format2("%Y");
  function tickFormat2(date2) {
    return (second2(date2) < date2 ? formatMillisecond : minute(date2) < date2 ? formatSecond : hour(date2) < date2 ? formatMinute : day(date2) < date2 ? formatHour : month(date2) < date2 ? week(date2) < date2 ? formatDay : formatWeek : year(date2) < date2 ? formatMonth : formatYear2)(date2);
  }
  scale.invert = function(y2) {
    return new Date(Math.round(invert(y2)));
  };
  scale.domain = function(_) {
    return arguments.length ? domain(Array.from(_, number)) : domain().map(date);
  };
  scale.ticks = function(interval) {
    var d = domain();
    return ticks2(d[0], d[d.length - 1], interval == null ? 10 : interval);
  };
  scale.tickFormat = function(count, specifier) {
    return specifier == null ? tickFormat2 : format2(specifier);
  };
  scale.nice = function(interval) {
    var d = domain();
    if (!interval || typeof interval.range !== "function") interval = tickInterval(d[0], d[d.length - 1], interval == null ? 10 : interval);
    return interval ? domain(nice(d, interval)) : scale;
  };
  scale.copy = function() {
    return copy$1(scale, calendar(ticks2, tickInterval, year, month, week, day, hour, minute, second2, format2));
  };
  return scale;
}
function time() {
  return initRange.apply(calendar(timeTicks, timeTickInterval, timeYear, timeMonth, timeSunday, timeDay, timeHour, timeMinute, second, timeFormat).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
const SvelteSet = globalThis.Set;
class MediaQuery {
  current;
  /**
   * @param {string} query
   * @param {boolean} [matches]
   */
  constructor(query, matches = false) {
    this.current = matches;
  }
}
const now = () => Date.now();
const raf = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (_) => {
      return noop$1();
    }
  ),
  now: () => now(),
  tasks: /* @__PURE__ */ new Set()
};
function loop(callback) {
  let task;
  if (raf.tasks.size === 0) ;
  return {
    promise: new Promise((fulfill) => {
      raf.tasks.add(task = { c: callback, f: fulfill });
    }),
    abort() {
      raf.tasks.delete(task);
    }
  };
}
function is_date(obj) {
  return Object.prototype.toString.call(obj) === "[object Date]";
}
function tick_spring(ctx, last_value, current_value, target_value) {
  if (typeof current_value === "number" || is_date(current_value)) {
    const delta = target_value - current_value;
    const velocity = (current_value - last_value) / (ctx.dt || 1 / 60);
    const spring = ctx.opts.stiffness * delta;
    const damper = ctx.opts.damping * velocity;
    const acceleration = (spring - damper) * ctx.inv_mass;
    const d = (velocity + acceleration) * ctx.dt;
    if (Math.abs(d) < ctx.opts.precision && Math.abs(delta) < ctx.opts.precision) {
      return target_value;
    } else {
      ctx.settled = false;
      return is_date(current_value) ? new Date(current_value.getTime() + d) : current_value + d;
    }
  } else if (Array.isArray(current_value)) {
    return current_value.map(
      (_, i) => (
        // @ts-ignore
        tick_spring(ctx, last_value[i], current_value[i], target_value[i])
      )
    );
  } else if (typeof current_value === "object") {
    const next_value = {};
    for (const k in current_value) {
      next_value[k] = tick_spring(ctx, last_value[k], current_value[k], target_value[k]);
    }
    return next_value;
  } else {
    throw new Error(`Cannot spring ${typeof current_value} values`);
  }
}
class Spring {
  #stiffness = state(0.15);
  #damping = state(0.8);
  #precision = state(0.01);
  #current;
  #target;
  #last_value = (
    /** @type {T} */
    void 0
  );
  #last_time = 0;
  #inverse_mass = 1;
  #momentum = 0;
  /** @type {import('../internal/client/types').Task | null} */
  #task = null;
  /** @type {ReturnType<typeof deferred> | null} */
  #deferred = null;
  /**
   * @param {T} value
   * @param {SpringOptions} [options]
   */
  constructor(value2, options = {}) {
    this.#current = state(value2);
    this.#target = state(value2);
    if (typeof options.stiffness === "number") this.#stiffness.v = clamp(options.stiffness, 0, 1);
    if (typeof options.damping === "number") this.#damping.v = clamp(options.damping, 0, 1);
    if (typeof options.precision === "number") this.#precision.v = options.precision;
  }
  /**
   * Create a spring whose value is bound to the return value of `fn`. This must be called
   * inside an effect root (for example, during component initialisation).
   *
   * ```svelte
   * <script>
   * 	import { Spring } from 'svelte/motion';
   *
   * 	let { number } = $props();
   *
   * 	const spring = Spring.of(() => number);
   * <\/script>
   * ```
   * @template U
   * @param {() => U} fn
   * @param {SpringOptions} [options]
   */
  static of(fn, options) {
    const spring = new Spring(fn(), options);
    render_effect(() => {
      spring.set(fn());
    });
    return spring;
  }
  /** @param {T} value */
  #update(value2) {
    set(this.#target, value2);
    this.#current.v ??= value2;
    this.#last_value ??= this.#current.v;
    if (!this.#task) {
      this.#last_time = raf.now();
      var inv_mass_recovery_rate = 1e3 / (this.#momentum * 60);
      this.#task ??= loop((now2) => {
        this.#inverse_mass = Math.min(this.#inverse_mass + inv_mass_recovery_rate, 1);
        const elapsed = Math.min(now2 - this.#last_time, 1e3 / 30);
        const ctx = {
          inv_mass: this.#inverse_mass,
          opts: {
            stiffness: this.#stiffness.v,
            damping: this.#damping.v,
            precision: this.#precision.v
          },
          settled: true,
          dt: elapsed * 60 / 1e3
        };
        var next = tick_spring(ctx, this.#last_value, this.#current.v, this.#target.v);
        this.#last_value = this.#current.v;
        this.#last_time = now2;
        set(this.#current, next);
        if (ctx.settled) {
          this.#task = null;
        }
        return !ctx.settled;
      });
    }
    return this.#task.promise;
  }
  /**
   * Sets `spring.target` to `value` and returns a `Promise` that resolves if and when `spring.current` catches up to it.
   *
   * If `options.instant` is `true`, `spring.current` immediately matches `spring.target`.
   *
   * If `options.preserveMomentum` is provided, the spring will continue on its current trajectory for
   * the specified number of milliseconds. This is useful for things like 'fling' gestures.
   *
   * @param {T} value
   * @param {SpringUpdateOptions} [options]
   */
  set(value2, options) {
    this.#deferred?.reject(new Error("Aborted"));
    if (options?.instant || this.#current.v === void 0) {
      this.#task?.abort();
      this.#task = null;
      set(this.#current, set(this.#target, value2));
      this.#last_value = value2;
      return Promise.resolve();
    }
    if (options?.preserveMomentum) {
      this.#inverse_mass = 0;
      this.#momentum = options.preserveMomentum;
    }
    var d = this.#deferred = deferred();
    d.promise.catch(noop$1);
    this.#update(value2).then(() => {
      if (d !== this.#deferred) return;
      d.resolve(void 0);
    });
    return d.promise;
  }
  get current() {
    return get$1(this.#current);
  }
  get damping() {
    return get$1(this.#damping);
  }
  set damping(v) {
    set(this.#damping, clamp(v, 0, 1));
  }
  get precision() {
    return get$1(this.#precision);
  }
  set precision(v) {
    set(this.#precision, v);
  }
  get stiffness() {
    return get$1(this.#stiffness);
  }
  set stiffness(v) {
    set(this.#stiffness, clamp(v, 0, 1));
  }
  get target() {
    return get$1(this.#target);
  }
  set target(v) {
    this.set(v);
  }
}
function clamp(n, min2, max2) {
  return Math.max(min2, Math.min(max2, n));
}
function get_interpolator(a, b) {
  if (a === b || a !== a) return () => a;
  const type = typeof a;
  if (type !== typeof b || Array.isArray(a) !== Array.isArray(b)) {
    throw new Error("Cannot interpolate values of different type");
  }
  if (Array.isArray(a)) {
    const arr = (
      /** @type {Array<any>} */
      b.map((bi, i) => {
        return get_interpolator(
          /** @type {Array<any>} */
          a[i],
          bi
        );
      })
    );
    return (t) => arr.map((fn) => fn(t));
  }
  if (type === "object") {
    if (!a || !b) {
      throw new Error("Object cannot be null");
    }
    if (is_date(a) && is_date(b)) {
      const an = a.getTime();
      const bn = b.getTime();
      const delta = bn - an;
      return (t) => new Date(an + t * delta);
    }
    const keys2 = Object.keys(b);
    const interpolators = {};
    keys2.forEach((key) => {
      interpolators[key] = get_interpolator(a[key], b[key]);
    });
    return (t) => {
      const result = {};
      keys2.forEach((key) => {
        result[key] = interpolators[key](t);
      });
      return result;
    };
  }
  if (type === "number") {
    const delta = (
      /** @type {number} */
      b - /** @type {number} */
      a
    );
    return (t) => a + t * delta;
  }
  return () => b;
}
class Tween {
  #current;
  #target;
  /** @type {TweenOptions<T>} */
  #defaults;
  /** @type {import('../internal/client/types').Task | null} */
  #task = null;
  /**
   * @param {T} value
   * @param {TweenOptions<T>} options
   */
  constructor(value2, options = {}) {
    this.#current = state(value2);
    this.#target = state(value2);
    this.#defaults = options;
  }
  /**
   * Create a tween whose value is bound to the return value of `fn`. This must be called
   * inside an effect root (for example, during component initialisation).
   *
   * ```svelte
   * <script>
   * 	import { Tween } from 'svelte/motion';
   *
   * 	let { number } = $props();
   *
   * 	const tween = Tween.of(() => number);
   * <\/script>
   * ```
   * @template U
   * @param {() => U} fn
   * @param {TweenOptions<U>} [options]
   */
  static of(fn, options) {
    const tween = new Tween(fn(), options);
    render_effect(() => {
      tween.set(fn());
    });
    return tween;
  }
  /**
   * Sets `tween.target` to `value` and returns a `Promise` that resolves if and when `tween.current` catches up to it.
   *
   * If `options` are provided, they will override the tween's defaults.
   * @param {T} value
   * @param {TweenOptions<T>} [options]
   * @returns
   */
  set(value2, options) {
    set(this.#target, value2);
    let {
      delay = 0,
      duration = 400,
      easing = linear$2,
      interpolate = get_interpolator
    } = { ...this.#defaults, ...options };
    if (duration === 0) {
      this.#task?.abort();
      set(this.#current, value2);
      return Promise.resolve();
    }
    const start = raf.now() + delay;
    let fn;
    let started = false;
    let previous_task = this.#task;
    this.#task = loop((now2) => {
      if (now2 < start) {
        return true;
      }
      if (!started) {
        started = true;
        const prev = this.#current.v;
        fn = interpolate(prev, value2);
        if (typeof duration === "function") {
          duration = duration(prev, value2);
        }
        previous_task?.abort();
        previous_task = null;
      }
      const elapsed = now2 - start;
      if (elapsed > /** @type {number} */
      duration) {
        set(this.#current, value2);
        return false;
      }
      set(this.#current, fn(easing(elapsed / /** @type {number} */
      duration)));
      return true;
    });
    return this.#task.promise;
  }
  get current() {
    return get$1(this.#current);
  }
  get target() {
    return get$1(this.#target);
  }
  set target(v) {
    this.set(v);
  }
}
class MotionSpring extends Spring {
  type = "spring";
  constructor(value2, options) {
    super(value2, options);
  }
}
class MotionTween extends Tween {
  type = "tween";
  constructor(value2, options) {
    super(value2, options);
  }
}
class MotionNone {
  type = "none";
  #current = null;
  #target = null;
  constructor(value2, _options = {}) {
    this.#current = value2;
    this.#target = value2;
  }
  /**
   * Updates the value immediately and returns a resolved promise
   * to maintain API compatibility with animated motion classes
   */
  set(value2, _options = {}) {
    this.#current = value2;
    this.#target = value2;
    return Promise.resolve();
  }
  get current() {
    return this.#current;
  }
  get target() {
    return this.#target;
  }
  set target(v) {
    this.set(v);
  }
}
function setupTracking(motion, getValue, options) {
  if (options.controlled) return;
  if (typeof window === "undefined") {
    try {
      const value2 = getValue();
      if (value2 != null) {
        motion.set(value2, { instant: true });
      }
    } catch {
    }
    return;
  }
}
function createMotion(initialValue, getValue, motionProp, options = {}) {
  if (motionProp === void 0) {
    return {
      type: "none",
      get current() {
        return getValue();
      },
      get target() {
        return getValue();
      },
      set target(v) {
      },
      set(_value, _options) {
        return Promise.resolve();
      }
    };
  }
  const motion = parseMotionProp(motionProp);
  const motionState = motion.type === "spring" ? new MotionSpring(initialValue, motion.options) : motion.type === "tween" ? new MotionTween(initialValue, motion.options) : new MotionNone(initialValue);
  setupTracking(motionState, getValue, options);
  return motionState;
}
function createControlledMotion(initialValue, motionProp) {
  return createMotion(initialValue, () => initialValue, motionProp, { controlled: true });
}
function createDataMotionMap(motionProp) {
  if (motionProp === void 0) return null;
  const config = parseMotionProp(motionProp);
  if (config.type === "none") return null;
  const map2 = /* @__PURE__ */ new Map();
  function create(value2) {
    return config.type === "spring" ? new MotionSpring(value2, config.options) : new MotionTween(value2, config.options);
  }
  return {
    /** Update motion targets for an item. Creates states on first call per key/prop. */
    update(key, values) {
      let itemMap = map2.get(key);
      if (!itemMap) {
        itemMap = /* @__PURE__ */ new Map();
        map2.set(key, itemMap);
      }
      for (const [prop, value2] of Object.entries(values)) {
        let state2 = itemMap.get(prop);
        if (!state2) {
          state2 = create(value2);
          itemMap.set(prop, state2);
        } else {
          state2.set(value2);
        }
      }
    },
    /** Get current animated values for an item, or null if not tracked yet. */
    get(key) {
      const itemMap = map2.get(key);
      if (!itemMap) return null;
      const result = {};
      for (const [prop, state2] of itemMap) {
        result[prop] = state2.current;
      }
      return result;
    },
    /** Remove items no longer in the active set. */
    cleanup(activeKeys) {
      for (const key of map2.keys()) {
        if (!activeKeys.has(key)) map2.delete(key);
      }
    }
  };
}
function createPathMotionMap(motionProp, interpolate) {
  const tween = extractTweenConfig(motionProp);
  if (!tween) return null;
  const map2 = /* @__PURE__ */ new Map();
  return {
    /**
     * Point `key`'s path at `d`, creating its tween on first sight.
     *
     * `getInitial` supplies the value a newly seen group starts from — the flattened baseline,
     * so a group that appears grows in rather than popping. It is a thunk because building that
     * path is only worth doing on the update that actually creates the tween.  `instant` jumps
     * there rather than easing.
     */
    update(key, d, getInitial, instant = false) {
      let state2 = map2.get(key);
      if (!state2) {
        state2 = new MotionTween(getInitial?.() ?? d, { interpolate, ...tween.options });
        map2.set(key, state2);
      }
      state2.set(d, instant ? { duration: 0 } : void 0);
    },
    /** Current animated `d` for `key`, or `null` until its first `update` */
    get(key) {
      return map2.get(key)?.current ?? null;
    },
    /** Drop groups that are no longer in the data */
    cleanup(activeKeys) {
      for (const key of map2.keys()) {
        if (!activeKeys.has(key)) map2.delete(key);
      }
    }
  };
}
function extractTweenConfig(prop) {
  const resolved = parseMotionProp(prop);
  if (resolved.type === "tween") return resolved;
}
function parseMotionProp(config, accessor2) {
  if (typeof config === "object" && "type" in config && "options" in config) {
    if (typeof config.options === "object") return config;
    return { type: config.type, options: {} };
  }
  if (config === void 0) return { type: "none", options: {} };
  if (typeof config === "string") {
    if (config === "spring") {
      return { type: "spring", options: {} };
    } else if (config === "tween") {
      return { type: "tween", options: {} };
    }
    return { type: "none", options: {} };
  }
  if (typeof config === "object" && "type" in config) {
    if (config.type === "spring") {
      const { type, ...options } = config;
      return { type: "spring", options };
    } else if (config.type === "tween") {
      const { type, ...options } = config;
      return { type: "tween", options };
    } else {
      return { type: "none", options: {} };
    }
  }
  if (accessor2) {
    const propConfig = config[accessor2];
    if (propConfig !== void 0) {
      return parseMotionProp(propConfig);
    }
  }
  return { type: "none", options: {} };
}
function accessor(prop) {
  if (Array.isArray(prop)) {
    return (d) => prop.map((p) => accessor(p)(d));
  } else if (typeof prop === "function") {
    return prop;
  } else if (typeof prop === "string" || typeof prop === "number") {
    if (typeof prop === "number" || !prop.includes(".") && !prop.includes("[")) {
      return (d) => d == null ? void 0 : d[prop];
    }
    return (d) => get(d, prop);
  } else {
    return (d) => d;
  }
}
function chartDataArray(data) {
  if (data == null) {
    return [];
  } else if (Array.isArray(data)) {
    return data;
  } else if ("nodes" in data) {
    return data.nodes;
  } else if ("descendants" in data) {
    return data.descendants();
  }
  return [];
}
function defaultChartPadding(options = {}) {
  const { axis = true, legend = false, top, left, bottom, right } = options;
  if (axis === false) {
    return void 0;
  }
  return {
    top: top ?? (axis === true || axis === "y" ? 4 : 0),
    left: left ?? (axis === true || axis === "y" ? 20 : 0),
    bottom: (bottom ?? (axis === true || axis === "x" ? 20 : 0)) + (legend ? 32 : 0),
    right: right ?? (axis === true || axis === "x" ? 4 : 0)
  };
}
function isEqualValue(a, b) {
  return a?.valueOf() === b?.valueOf();
}
function findRelatedData(data, original, accessor2, within) {
  if (data.includes(original)) {
    return original;
  }
  const value2 = accessor2(original);
  return data.find((d) => isEqualValue(accessor2(d), value2) && (!within || within(d)));
}
function getObjectOrNull(value2) {
  if (typeof value2 === "object")
    return value2;
  if (value2 === void 0)
    return void 0;
  return null;
}
function resolveMaybeFn(value2, ...args) {
  return typeof value2 === "function" ? value2(...args) : value2;
}
function isAnyScale(scale) {
  return typeof scale === "function" && typeof scale.range === "function";
}
function isScaleBand(scale) {
  return typeof scale.bandwidth === "function";
}
function isScaleTime(scale) {
  const domain = scale.domain();
  return domain[0] instanceof Date || domain[1] instanceof Date;
}
function isScaleUtc(scale) {
  if (!isScaleTime(scale)) return false;
  if (typeof scale.ticks !== "function" || typeof scale.copy !== "function") return false;
  const probe = scale.copy().domain([
    new Date(Date.UTC(2024, 0, 1)),
    new Date(Date.UTC(2024, 0, 4))
  ]);
  const ticks2 = probe.ticks(3);
  return ticks2.length > 0 && ticks2.every((tick) => tick.getUTCHours() === 0 && tick.getUTCMinutes() === 0 && tick.getUTCSeconds() === 0);
}
function isScaleNumeric(scale) {
  const domain = scale.domain();
  return typeof domain[0] === "number" || typeof domain[1] === "number";
}
function getRange(scale) {
  if (isAnyScale(scale)) {
    return scale.range();
  }
  console.error("[LayerChart] Your scale doesn't have a `.range` method?");
  return [];
}
function scaleBandInvert(scale) {
  const domain = scale.domain();
  const eachBand = scale.step();
  const rangeStart = scale.range()[0];
  const paddingOuter = scale.paddingOuter?.() ?? scale.padding();
  return function(value2) {
    const index = Math.floor((value2 - rangeStart) / eachBand - paddingOuter);
    return domain[Math.max(0, Math.min(index, domain.length - 1))];
  };
}
function scaleInvert(scale, value2) {
  if (isScaleBand(scale)) {
    return scaleBandInvert(scale)(value2);
  } else {
    return scale.invert?.(value2);
  }
}
function createScale(scale, domain, range2, context) {
  const scaleCopy = scale.copy();
  if (domain) {
    scaleCopy.domain(domain);
  }
  if (range2 != null) {
    if (typeof range2 === "function") {
      scaleCopy.range(range2(context));
    } else {
      scaleCopy.range(range2);
    }
  }
  return scaleCopy;
}
function autoScale(domain, data, propAccessor2) {
  let values = null;
  if (domain && domain.length > 0 && domain.some((d) => d != null)) {
    values = domain.filter((d) => d != null);
  } else if (data && data.length > 0 && propAccessor2) {
    const value2 = accessor(propAccessor2)(data[0]);
    if (Array.isArray(value2)) {
      values = value2;
    } else {
      values = [value2];
    }
  }
  if (values) {
    if (values.some((v) => v instanceof Date)) {
      return time();
    } else if (values.some((v) => typeof v === "number")) {
      return linear();
    } else if (values.some((v) => typeof v === "string")) {
      return band();
    }
  }
  return linear();
}
function canBeZero(val) {
  if (val === 0) return true;
  return val;
}
function makeAccessor(acc) {
  if (!canBeZero(acc)) return null;
  if (Array.isArray(acc)) {
    return (d) => acc.map((k) => {
      return typeof k !== "function" ? d[k] : k(d);
    });
  } else if (typeof acc !== "function") {
    return (d) => d[acc];
  }
  return acc;
}
const [_getChartContext, _setChartContext, _hasChartContext] = createContext();
const fallbackContext = {
  id: /* @__PURE__ */ Symbol("FallbackChart"),
  registerMark: () => () => {
  },
  registerComponent: (_options) => ({
    id: /* @__PURE__ */ Symbol("noop"),
    kind: "mark",
    name: "noop",
    parent: null,
    children: [],
    insideCompositeMark: false
  }),
  series: {
    series: [],
    visibleSeries: [],
    highlightKey: null,
    isVisible: () => true,
    isHighlighted: () => false,
    isDefaultSeries: true,
    allSeriesData: [],
    allSeriesColors: [],
    selectedKeys: { isEmpty: () => true, isSelected: () => false }
  },
  tooltip: {
    x: 0,
    y: 0,
    data: null,
    series: [],
    config: {},
    isHoveringTooltipArea: false,
    isHoveringTooltipContent: false,
    mode: "manual",
    source: null,
    suppressed: false,
    show: () => {
    },
    hide: () => {
    }
  }
};
function getChartContext() {
  return _hasChartContext() ? _getChartContext() : fallbackContext;
}
function setChartContext(context) {
  return _setChartContext(context);
}
const [_getGeo, _setGeo, _hasGeo] = createContext();
function getGeoContext() {
  return _hasGeo() ? _getGeo() : { projection: void 0 };
}
function setGeoContext(geo) {
  return _setGeo(geo);
}
const [_getFacetPanel, _setFacetPanel, _hasFacetPanel] = createContext();
function getFacetPanel() {
  return _hasFacetPanel() ? _getFacetPanel() : void 0;
}
function setFacetPanel(getPanel) {
  return _setFacetPanel(getPanel);
}
function getMarkData() {
  const ctx = getChartContext();
  const panel = getFacetPanel();
  return (own, series) => {
    if (own != null)
      return chartDataArray(own);
    const p = panel?.();
    if (series != null)
      return p ? series.filter((d) => p.has(d)) : series;
    return chartDataArray(p?.data ?? ctx.data);
  };
}
function FacetPanel_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { facet, children, Group: Group2 } = $$props;
    setFacetPanel(() => facet);
    if (Group2) {
      $$renderer2.push("<!--[-->");
      Group2($$renderer2, {
        x: facet.x,
        y: facet.y,
        children: ($$renderer3) => {
          children?.($$renderer3, { facet });
          $$renderer3.push(`<!---->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
const [_getLayer, _setLayer, _hasLayer] = createContext();
function getLayerContext() {
  return _hasLayer() ? _getLayer() : void 0;
}
function setLayerContext(context) {
  return _setLayer(context);
}
function isDataProp(value2) {
  return typeof value2 === "string" || typeof value2 === "function";
}
function hasAnyDataProp(...values) {
  return values.some((v) => v !== void 0 && isDataProp(v));
}
function resolveDataProp(value2, d, scale, defaultValue = 0) {
  if (value2 === void 0 || value2 === null)
    return defaultValue;
  if (typeof value2 === "number")
    return value2;
  let rawValue;
  if (typeof value2 === "string") {
    rawValue = get(d, value2);
  } else if (typeof value2 === "function") {
    rawValue = value2(d);
  } else {
    return defaultValue;
  }
  if (scale) {
    const result = scale(rawValue);
    return typeof result === "number" && isFinite(result) ? result : defaultValue;
  }
  return typeof rawValue === "number" ? rawValue : defaultValue;
}
function extractRawDataValue(value2, d) {
  if (value2 === void 0 || value2 === null)
    return void 0;
  if (typeof value2 === "number")
    return value2;
  if (typeof value2 === "string")
    return get(d, value2);
  if (typeof value2 === "function")
    return value2(d);
  return void 0;
}
function resolveGeoDataPair(xProp, yProp, d, projection, defaults = [0, 0]) {
  const rawX = extractRawDataValue(xProp, d);
  const rawY = extractRawDataValue(yProp, d);
  if (rawX == null || rawY == null)
    return defaults;
  const result = projection([rawX, rawY]);
  return result ?? defaults;
}
function isCSSColor(value2) {
  return value2.startsWith("#") || value2.includes("(");
}
function colorPropDataKey(value2, d) {
  if (typeof value2 !== "string" || isCSSColor(value2))
    return void 0;
  return d != null && get(d, value2) !== void 0 ? value2 : void 0;
}
function colorPropGroupKey(value2, d) {
  const key = colorPropDataKey(value2, d);
  if (key == null)
    return void 0;
  const first = get(d, key);
  return typeof first === "string" || typeof first === "boolean" ? key : void 0;
}
function resolveColorProp(value2, d, cScale, ...args) {
  if (value2 === void 0 || value2 === null)
    return void 0;
  if (typeof value2 === "function") {
    const rawValue = value2(d, ...args);
    if (rawValue === void 0 || rawValue === null)
      return void 0;
    if (typeof rawValue === "string" && isCSSColor(rawValue))
      return rawValue;
    return scaled(rawValue, cScale);
  }
  if (typeof value2 === "string") {
    if (isCSSColor(value2))
      return value2;
    const dataValue = get(d, value2);
    if (dataValue !== void 0) {
      return scaled(dataValue, cScale);
    }
    return value2;
  }
  if (typeof value2 === "object")
    return value2;
  return void 0;
}
function scaled(value2, cScale) {
  const result = cScale ? cScale(value2) : void 0;
  return result != null ? String(result) : String(value2);
}
function resolveStyleProp(value2, d, ...args) {
  if (value2 === void 0)
    return void 0;
  if (typeof value2 === "function")
    return value2(d, ...args);
  return value2;
}
const [_getLayerIsometric, _setLayerIsometric, _hasLayerIsometric] = createContext();
function getLayerIsometric() {
  return _hasLayerIsometric() ? _getLayerIsometric() : () => null;
}
function setLayerIsometric(getMatrix) {
  return _setLayerIsometric(getMatrix);
}
function roundedRectPath(x2, y2, width, height, [tl, tr, br, bl]) {
  const topEdge = width - tl - tr;
  const rightEdge = height - tr - br;
  const bottomEdge = width - br - bl;
  const leftEdge = height - bl - tl;
  return [
    `M${x2 + tl},${y2}`,
    `h${topEdge}`,
    tr > 0 ? `a${tr},${tr} 0 0 1 ${tr},${tr}` : "",
    `v${rightEdge}`,
    br > 0 ? `a${br},${br} 0 0 1 ${-br},${br}` : "",
    `h${-bottomEdge}`,
    bl > 0 ? `a${bl},${bl} 0 0 1 ${-bl},${-bl}` : "",
    `v${-leftEdge}`,
    tl > 0 ? `a${tl},${tl} 0 0 1 ${tl},${-tl}` : "",
    "z"
  ].filter(Boolean).join(" ");
}
function parseDashArray(value2) {
  if (value2 == null || value2 === "" || value2 === "none")
    return null;
  let arr;
  if (typeof value2 === "number") {
    arr = [value2, value2];
  } else if (Array.isArray(value2)) {
    arr = value2.filter((n) => Number.isFinite(n));
  } else {
    arr = value2.split(/[\s,]+/).filter((s) => s.length > 0).map((s) => Number(s.replace("px", ""))).filter((n) => Number.isFinite(n));
  }
  if (arr.length === 0 || arr.every((n) => n === 0))
    return null;
  if (arr.length % 2 === 1)
    arr = [...arr, ...arr];
  return arr;
}
function dashArrayToGradient(dashArray, color2, direction = "to right") {
  const stops = [];
  let offset = 0;
  for (let i = 0; i < dashArray.length; i++) {
    const length = dashArray[i];
    const isDash = i % 2 === 0;
    const c = isDash ? color2 : "transparent";
    stops.push(`${c} ${offset}px ${offset + length}px`);
    offset += length;
  }
  return `repeating-linear-gradient(${direction}, ${stops.join(", ")})`;
}
function flattenPathData(pathData, yOverride = 0) {
  let result = pathData;
  result = result.replace(/([MLTQCSAZ])(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (match, command, x2, y2) => {
    return `${command}${x2},${yOverride}`;
  });
  result = result.replace(/([v])(-?\d*\.?\d+)/g, (match, command, l) => {
    return `${command}${0}`;
  });
  result = result.replace(/a(-?\d*\.?\d+),(-?\d*\.?\d+) (\d+) (\d+) (\d+) (-?\d*\.?\d+),(-?\d*\.?\d+)/g, (match, rx, ry, rot, large, sweep, dx, dy) => {
    return `a${rx},0 ${rot} ${large} ${sweep} ${dx},0`;
  });
  return result;
}
const ISOMETRIC_TILT = Math.acos(Math.tan(Math.PI / 6)) * 180 / Math.PI;
function applyMatrix(m, point2) {
  return {
    x: m.a * point2.x + m.c * point2.y + m.e,
    y: m.b * point2.x + m.d * point2.y + m.f
  };
}
function invertMatrix(m) {
  const det = m.a * m.d - m.b * m.c;
  if (det === 0)
    return null;
  return {
    a: m.d / det,
    b: -m.b / det,
    c: -m.c / det,
    d: m.a / det,
    e: (m.c * m.f - m.d * m.e) / det,
    f: (m.b * m.e - m.a * m.f) / det
  };
}
function multiplyMatrix(m, n) {
  return {
    a: m.a * n.a + m.c * n.b,
    b: m.b * n.a + m.d * n.b,
    c: m.a * n.c + m.c * n.d,
    d: m.b * n.c + m.d * n.d,
    e: m.a * n.e + m.c * n.f + m.e,
    f: m.b * n.e + m.d * n.f + m.f
  };
}
function matrixToString(m) {
  return `matrix(${m.a},${m.b},${m.c},${m.d},${m.e},${m.f})`;
}
function viewportMatrix(m) {
  return m ? invertMatrix({ ...m, e: 0, f: 0 }) : null;
}
function markLift(ctx, layerMatrix, z, dataMode, inherit = true) {
  const raised = dataMode ? z != null || inherit && ctx.props.z != null : typeof z === "number";
  if (!raised || !layerMatrix())
    return null;
  const lift = ctx.isometricLift;
  return lift && (lift.x !== 0 || lift.y !== 0) ? lift : null;
}
function raiseItems(items, [kx, ky], m, lift, height) {
  const depth = new Map(items.map((item) => [item, m.b * item[kx] + m.d * item[ky]]));
  for (const item of items) {
    const z = height(item);
    item[kx] += lift.x * z;
    item[ky] += lift.y * z;
  }
  return items.sort((a, b) => depth.get(a) - depth.get(b));
}
const defaultKey$4 = (_, i) => i;
class GroupState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  chartCtx = getChartContext();
  markData = getMarkData();
  geo = getGeoContext();
  #layerIsometric = getLayerIsometric();
  #dataMode = derived(() => hasAnyDataProp(this.#props().x, this.#props().y));
  get dataMode() {
    return this.#dataMode();
  }
  set dataMode($$value) {
    return this.#dataMode($$value);
  }
  #resolvedData = derived(() => this.dataMode ? this.markData(this.#props().data) : []);
  #lift = derived(() => markLift(this.chartCtx, this.#layerIsometric, this.#props().z, this.dataMode, false));
  #resolvedItems = derived(() => {
    if (!this.dataMode) return [];
    const props = this.#props();
    const keyFn = props.key ?? defaultKey$4;
    const items = this.#resolvedData().map((d, i) => {
      const key = keyFn(d, i);
      const resolved = this.#resolveGroup(d);
      const animated = this.#dataMotionMap?.get(key);
      return {
        d,
        key,
        x: animated?.x ?? resolved.x,
        y: animated?.y ?? resolved.y
      };
    });
    const m = this.#layerIsometric();
    const lift = this.#lift();
    if (!m || !lift) return items;
    return raiseItems(items, ["x", "y"], m, lift, (item) => this.chartCtx.heightOf(item.d, props.z)[1]);
  });
  get resolvedItems() {
    return this.#resolvedItems();
  }
  set resolvedItems($$value) {
    return this.#resolvedItems($$value);
  }
  #resolveGroup(d) {
    const props = this.#props();
    if (this.geo.projection) {
      const [projX, projY] = resolveGeoDataPair(props.x, props.y, d, this.geo.projection);
      return { x: projX, y: projY };
    }
    return {
      x: resolveDataProp(props.x, d, this.chartCtx.xScale, 0),
      y: resolveDataProp(props.y, d, this.chartCtx.yScale, 0)
    };
  }
  #trueX = derived(
    // Pixel-mode position (with center support)
    () => {
      const props = this.#props();
      if (typeof props.x === "number") return props.x;
      if (props.x == null && (props.center === "x" || props.center === true)) return this.chartCtx.width / 2;
      return 0;
    }
  );
  get trueX() {
    return this.#trueX();
  }
  set trueX($$value) {
    return this.#trueX($$value);
  }
  #trueY = derived(() => {
    const props = this.#props();
    if (typeof props.y === "number") return props.y;
    if (props.y == null && (props.center === "y" || props.center === true)) return this.chartCtx.height / 2;
    return 0;
  });
  get trueY() {
    return this.#trueY();
  }
  set trueY($$value) {
    return this.#trueY($$value);
  }
  #series = derived(() => {
    const seriesKey = this.#props().seriesKey;
    if (seriesKey == null) return void 0;
    return this.chartCtx.series.series.find((s) => s.key === seriesKey);
  });
  get series() {
    return this.#series();
  }
  set series($$value) {
    return this.#series($$value);
  }
  #hidden = derived(() => this.series != null && !this.chartCtx.series.isVisible(this.series.key));
  get hidden() {
    return this.#hidden();
  }
  set hidden($$value) {
    return this.#hidden($$value);
  }
  #seriesOpacity = derived(() => {
    if (this.series?.key == null || this.chartCtx.series.visibleSeries.length <= 1 || this.chartCtx.series.isHighlighted(this.series.key, true)) {
      return 1;
    }
    return 0.1;
  });
  get seriesOpacity() {
    return this.#seriesOpacity();
  }
  set seriesOpacity($$value) {
    return this.#seriesOpacity($$value);
  }
  #opacity = derived(() => {
    const opacity = this.#props().opacity;
    if (this.seriesOpacity === 1) return opacity;
    return (opacity ?? 1) * this.seriesOpacity;
  });
  get opacity() {
    return this.#opacity();
  }
  set opacity($$value) {
    return this.#opacity($$value);
  }
  #dataMotionMap = null;
  #motionX;
  #motionY;
  #raise(position, axis) {
    const z = this.#props().z;
    if (!this.#lift() || typeof z !== "number") return position;
    return (position ?? 0) + this.#lift()[axis] * z;
  }
  get motionX() {
    return this.#raise(this.#motionX.current, "x");
  }
  get motionY() {
    return this.#raise(this.#motionY.current, "y");
  }
  #transform = derived(
    // Transform string for SVG/HTML pixel mode
    () => {
      const props = this.#props();
      if (props.center || props.x != null || props.y != null || this.#lift()) {
        return `translate(${this.motionX}px, ${this.motionY}px)`;
      }
      return void 0;
    }
  );
  get transform() {
    return this.#transform();
  }
  set transform($$value) {
    return this.#transform($$value);
  }
  #defaultTransitionIn = derived(() => extractTweenConfig(this.#props().motion)?.options ? fade : () => ({}));
  get defaultTransitionIn() {
    return this.#defaultTransitionIn();
  }
  set defaultTransitionIn($$value) {
    return this.#defaultTransitionIn($$value);
  }
  defaultTransitionInParams = { easing: cubicIn };
  constructor(getProps) {
    this.#getProps = getProps;
    const initial = getProps();
    const initialX = initial.initialX ?? (typeof initial.x === "number" ? initial.x : void 0);
    const initialY = initial.initialY ?? (typeof initial.y === "number" ? initial.y : void 0);
    this.#motionX = createMotion(initialX, () => this.trueX, initial.motion);
    this.#motionY = createMotion(initialY, () => this.trueY, initial.motion);
    this.#dataMotionMap = createDataMotionMap(initial.motion);
    if (this.#dataMotionMap) {
      this.#dataMotionMap;
    }
  }
}
function Group_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      preventTouchMove = false,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      class: className,
      children,
      ref: refProp = void 0,
      // Pull out props that collide with `<g>` SVG attribute names so the
      // `{...rest}` spread doesn't mistakenly set `x="someAccessor"` etc.
      x: x2,
      y: y2,
      initialX,
      initialY,
      z,
      data,
      key,
      center,
      motion,
      seriesKey,
      opacity,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new GroupState(() => ({
      preventTouchMove,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      class: className,
      children,
      x: x2,
      y: y2,
      initialX,
      initialY,
      z,
      data,
      key,
      center,
      motion,
      seriesKey,
      opacity,
      ...rest
    }));
    if (c.hidden) {
      $$renderer2.push("<!--[0-->");
    } else if (c.dataMode) {
      $$renderer2.push(`<!--[1--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<g${attributes(
          {
            class: clsx(["lc-group-g", className]),
            ...rest,
            opacity: c.opacity
          },
          void 0,
          void 0,
          {
            transform: `translate(${stringify(item.x)}px, ${stringify(item.y)}px)`
          },
          3
        )}>`);
        children?.($$renderer2);
        $$renderer2.push(`<!----></g>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><g${attributes(
        {
          class: clsx(["lc-group-g", className]),
          ...rest,
          opacity: c.opacity
        },
        void 0,
        void 0,
        { transform: c.transform },
        3
      )}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></g>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Group_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, $$slots, $$events, ...rest } = $$props;
    const c = new GroupState(() => ({ children, ...rest }));
    c.chartCtx.registerComponent({
      name: "Group",
      kind: "group",
      canvasRender: {
        render: (ctx) => {
          ctx.translate(c.motionX ?? 0, c.motionY ?? 0);
          if (c.opacity != null) {
            ctx.globalAlpha *= c.opacity;
          }
        },
        events: {
          click: rest.onclick,
          dblclick: rest.ondblclick,
          pointerenter: rest.onpointerenter,
          pointermove: rest.onpointermove,
          pointerleave: rest.onpointerleave,
          pointerdown: rest.onpointerdown
        },
        deps: () => [c.motionX, c.motionY, c.opacity]
      }
    });
    if (!c.hidden) {
      $$renderer2.push("<!--[0-->");
      children?.($$renderer2);
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Group_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      preventTouchMove = false,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      class: className,
      children,
      ref: refProp = void 0,
      // Internal-only: pulled out so `{...rest}` doesn't pollute DOM attrs.
      x: x2,
      y: y2,
      initialX,
      initialY,
      z,
      data,
      key,
      center,
      motion,
      seriesKey,
      opacity,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new GroupState(() => ({
      preventTouchMove,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      class: className,
      children,
      x: x2,
      y: y2,
      initialX,
      initialY,
      z,
      data,
      key,
      center,
      motion,
      seriesKey,
      opacity,
      ...rest
    }));
    if (c.hidden) {
      $$renderer2.push("<!--[0-->");
    } else if (c.dataMode) {
      $$renderer2.push(`<!--[1--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        $$renderer2.push(`<div${attributes({ ...rest, class: clsx(["lc-group-div", className]) }, "svelte-17jnd1w", void 0, {
          transform: `translate(${stringify(item.x)}px, ${stringify(item.y)}px)`,
          opacity: c.opacity
        })}>`);
        children?.($$renderer2);
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><div${attributes({ ...rest, class: clsx(["lc-group-div", className]) }, "svelte-17jnd1w", void 0, { transform: c.transform, opacity: c.opacity })}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Group($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { ref = void 0, $$slots, $$events, ...rest } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (layerCtx === "svg") {
        $$renderer3.push("<!--[0-->");
        Group_svg($$renderer3, spread_props([
          rest,
          {
            get ref() {
              return ref;
            },
            set ref($$value) {
              ref = $$value;
              $$settled = false;
            }
          }
        ]));
      } else if (layerCtx === "canvas") {
        $$renderer3.push("<!--[1-->");
        Group_canvas($$renderer3, spread_props([rest]));
      } else if (layerCtx === "html") {
        $$renderer3.push("<!--[2-->");
        Group_html($$renderer3, spread_props([
          rest,
          {
            get ref() {
              return ref;
            },
            set ref($$value) {
              ref = $$value;
              $$settled = false;
            }
          }
        ]));
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref });
  });
}
function FacetPanel($$renderer, $$props) {
  let { facet, children } = $$props;
  FacetPanel_base($$renderer, { facet, children, Group });
}
function Facet($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children } = $$props;
    const ctx = getChartContext();
    if (ctx.facet.enabled) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(ctx.facet.panels);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let facet = each_array[$$index];
        FacetPanel($$renderer2, { facet, children });
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      children?.($$renderer2, { facet: ctx.facet.panels[0] });
      $$renderer2.push(`<!---->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function resolveView(view) {
  if (view == null)
    return null;
  return typeof view === "function" ? view() : view;
}
let warned = false;
function missingRenderer(layer) {
  if (warned)
    return;
  warned = true;
  console.warn(`LayerChart: this chart's \`isometric\` can't draw height in a ${layer} layer, so it lies flat. Import \`isometric\` from 'layerchart' or 'layerchart/${layer}'.`);
}
function Svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      innerRef: innerRefProp = void 0,
      zIndex = 0,
      pointerEvents,
      viewBox,
      ignoreTransform = false,
      center = false,
      clip,
      class: className,
      title,
      defs,
      children: childrenProp,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const ctx = getChartContext();
    const matrix = derived(() => ctx.layerMatrix({ ignoreTransform, center }));
    setLayerContext("svg");
    setLayerIsometric(() => ignoreTransform ? null : ctx.isometricMatrix);
    const clipped = derived(() => clip ?? (ctx.props.transform?.mode ?? "none") !== "none");
    $$renderer2.push(`<svg${attributes(
      {
        viewBox,
        width: ctx.containerWidth,
        height: ctx.containerHeight,
        class: clsx(["lc-layout-svg", className]),
        role: "figure",
        ...restProps
      },
      "svelte-1ly8ljj",
      {
        disablePointerEvents: pointerEvents === false,
        clip: clipped()
      },
      { "z-index": zIndex },
      3
    )}>`);
    if (typeof title === "function") {
      $$renderer2.push("<!--[0-->");
      title($$renderer2);
      $$renderer2.push(`<!---->`);
    } else if (title) {
      $$renderer2.push(`<!--[1--><title class="lc-layout-svg-title">${escape_html(title)}</title>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--><defs>`);
    defs?.($$renderer2);
    $$renderer2.push(`<!----></defs><g class="lc-layout-svg-g"${attr("transform", `translate(${stringify(ctx.padding.left)}, ${stringify(ctx.padding.top)})`)}><g${attr("transform", matrix() ? matrixToString(matrix()) : void 0)} class="lc-layout-svg-g-transform">`);
    {
      let children = function($$renderer3, { facet }) {
        childrenProp?.($$renderer3, { ref, facet });
        $$renderer3.push(`<!---->`);
      };
      Facet($$renderer2, { children });
    }
    $$renderer2.push(`<!----></g></g></svg>`);
    bind_props($$props, { ref: refProp, innerRef: innerRefProp });
  });
}
function isObjectWithClass(val) {
  return typeof val === "object" && val !== null && typeof val !== "function";
}
function extractLayerProps(props, className, ...extraClasses) {
  if (isObjectWithClass(props)) {
    return {
      ...props,
      class: clsx$1(className, ...extraClasses, props.class)
    };
  }
  return {
    class: clsx$1(className, ...extraClasses)
  };
}
function ChartClipPath_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      RectClipPath,
      full = false,
      disabled = false,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    if (RectClipPath) {
      $$renderer2.push("<!--[-->");
      RectClipPath($$renderer2, spread_props([
        {
          x: full && ctx.padding.left ? -ctx.padding.left : 0,
          y: full && ctx.padding.top ? -ctx.padding.top : 0,
          disabled,
          height: ctx.height + (full ? (ctx.padding?.top ?? 0) + (ctx.padding?.bottom ?? 0) : 0),
          width: ctx.width + (full ? (ctx.padding?.left ?? 0) + (ctx.padding?.right ?? 0) : 0)
        },
        extractLayerProps(restProps, "lc-chart-clip-path")
      ]));
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
function createId(prefix, uid) {
  return `${prefix}-${uid}`;
}
function RectClipPath_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      ClipPath,
      id = createId("clipPath-", uid),
      x: x2 = 0,
      y: y2 = 0,
      initialX,
      initialY,
      width,
      height,
      initialWidth,
      initialHeight,
      disabled = false,
      invert = false,
      motion,
      children: childrenProp
    } = $$props;
    const motionX = createMotion(initialX ?? x2, () => x2, motion && parseMotionProp(motion, "x"));
    const motionY = createMotion(initialY ?? y2, () => y2, motion && parseMotionProp(motion, "y"));
    const motionWidth = createMotion(initialWidth ?? width, () => width, motion && parseMotionProp(motion, "width"));
    const motionHeight = createMotion(initialHeight ?? height, () => height, motion && parseMotionProp(motion, "height"));
    const path2 = derived(() => `M${motionX.current},${motionY.current} h${motionWidth.current} v${motionHeight.current} h${-motionWidth.current} Z`);
    {
      let children = function($$renderer3, { url }) {
        childrenProp?.($$renderer3, { id, url });
        $$renderer3.push(`<!---->`);
      };
      if (ClipPath) {
        $$renderer2.push("<!--[-->");
        ClipPath($$renderer2, {
          id,
          disabled,
          invert,
          path: path2(),
          children,
          $$slots: { default: true }
        });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    }
  });
}
class ClipPathState {
  #getProps = () => ({});
  chartCtx = getChartContext();
  #outerRect = derived(() => `M0,0 H${this.chartCtx.width} V${this.chartCtx.height} H0 Z`);
  get outerRect() {
    return this.#outerRect();
  }
  set outerRect($$value) {
    return this.#outerRect($$value);
  }
  #effectivePath = derived(() => {
    const props = this.#getProps();
    return props.invert && props.path ? `${this.outerRect} ${props.path}` : props.path;
  });
  get effectivePath() {
    return this.#effectivePath();
  }
  set effectivePath($$value) {
    return this.#effectivePath($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
  }
}
function ClipPath_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      useId,
      disabled = false,
      children,
      clip,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new ClipPathState(() => ({ id, useId, disabled, children, clip, ...rest }));
    const url = derived(() => `url(#${id})`);
    $$renderer2.push(`<defs><clipPath${attributes({ id, ...rest }, void 0, void 0, void 0, 3)}>`);
    if (clip) {
      $$renderer2.push("<!--[0-->");
      clip($$renderer2, { id });
      $$renderer2.push(`<!---->`);
    } else if (c.effectivePath) {
      $$renderer2.push(`<!--[1--><path${attr("d", c.effectivePath)}${attr("clip-rule", rest.invert ? "evenodd" : void 0)}></path>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    if (useId) {
      $$renderer2.push(`<!--[0--><use${attr("href", `#${stringify(useId)}`)}></use>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></clipPath></defs>`);
    if (children) {
      $$renderer2.push("<!--[0-->");
      if (disabled) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2, { id, url: url(), useId });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push(`<!--[-1--><g class="lc-clip-path-g"${attr_style("", { "clip-path": url() })}>`);
        children($$renderer2, { id, url: url(), useId });
        $$renderer2.push(`<!----></g>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function RectClipPath_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  RectClipPath_base($$renderer, spread_props([{ ClipPath: ClipPath_svg }, props]));
}
function ChartClipPath_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  ChartClipPath_base($$renderer, spread_props([{ RectClipPath: RectClipPath_svg }, props]));
}
function ClipPath_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      useId,
      disabled = false,
      invert = false,
      children,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new ClipPathState(() => ({ id, useId, disabled, invert, children, ...rest }));
    const url = derived(() => `url(#${id})`);
    const canvasPath = derived(() => c.effectivePath ? new Path2D(c.effectivePath) : void 0);
    c.chartCtx.registerComponent({
      name: "ClipPath",
      kind: "group",
      canvasRender: {
        render: (ctx) => {
          if (!disabled && canvasPath()) {
            ctx.clip(canvasPath(), invert ? "evenodd" : "nonzero");
          }
        },
        deps: () => [disabled, canvasPath(), invert]
      }
    });
    if (children) {
      $$renderer2.push("<!--[0-->");
      children($$renderer2, { id, url: url(), useId });
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function RectClipPath_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  RectClipPath_base($$renderer, spread_props([{ ClipPath: ClipPath_canvas }, props]));
}
function ChartClipPath_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  ChartClipPath_base($$renderer, spread_props([{ RectClipPath: RectClipPath_canvas }, props]));
}
function ClipPath_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      id = createId("clipPath-", uid),
      useId,
      disabled = false,
      invert = false,
      children,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new ClipPathState(() => ({ id, useId, disabled, invert, children, ...rest }));
    const url = derived(() => `url(#${id})`);
    if (children) {
      $$renderer2.push("<!--[0-->");
      if (disabled || !c.effectivePath) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2, { id, url: url(), useId });
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push(`<!--[-1--><div class="lc-clip-path-div"${attr_style("", {
          position: "absolute",
          inset: "0",
          "clip-path": invert ? `path(evenodd, "${c.effectivePath}")` : `path("${c.effectivePath}")`
        })}>`);
        children($$renderer2, { id, url: url(), useId });
        $$renderer2.push(`<!----></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function RectClipPath_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  RectClipPath_base($$renderer, spread_props([{ ClipPath: ClipPath_html }, props]));
}
function ChartClipPath_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  ChartClipPath_base($$renderer, spread_props([{ RectClipPath: RectClipPath_html }, props]));
}
function ChartClipPath($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      ChartClipPath_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      ChartClipPath_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      ChartClipPath_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function degreesToRadians(degrees2) {
  return degrees2 * Math.PI / 180;
}
function radiansToDegrees(radians2) {
  return radians2 * (180 / Math.PI);
}
function cartesianToPolar(x2, y2) {
  let radians2 = Math.atan2(y2, x2);
  radians2 += Math.PI / 2;
  if (radians2 < 0) {
    radians2 += 2 * Math.PI;
  }
  return {
    radius: Math.sqrt(x2 ** 2 + y2 ** 2),
    radians: radians2
  };
}
function pointsToAngleAndLength(point1, point2) {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  const radians2 = Math.atan2(dy, dx);
  const length = Math.sqrt(dx * dx + dy * dy);
  return {
    radians: radians2,
    angle: radiansToDegrees(radians2),
    length
  };
}
function parsePercent(percent) {
  if (typeof percent === "number") {
    return percent;
  } else {
    return Number(percent.replace("%", "")) / 100;
  }
}
function quadtreeRects(quadtree, showLeaves = true) {
  const rects = [];
  quadtree.visit((node, x0, y0, x1, y1) => {
    if (showLeaves || Array.isArray(node)) {
      rects.push({ x: x0, y: y0, width: x1 - x0, height: y1 - y0 });
    }
  });
  return rects;
}
function arraysEqual(arr1, arr2) {
  if (arr1.length !== arr2.length)
    return false;
  return arr1.every((k) => {
    return arr2.includes(k);
  });
}
const copyProperty = (to, from, property, ignoreNonConfigurable) => {
  if (property === "length" || property === "prototype") {
    return;
  }
  if (property === "arguments" || property === "caller") {
    return;
  }
  const toDescriptor = Object.getOwnPropertyDescriptor(to, property);
  const fromDescriptor = Object.getOwnPropertyDescriptor(from, property);
  if (!canCopyProperty(toDescriptor, fromDescriptor) && ignoreNonConfigurable) {
    return;
  }
  Object.defineProperty(to, property, fromDescriptor);
};
const canCopyProperty = function(toDescriptor, fromDescriptor) {
  return toDescriptor === void 0 || toDescriptor.configurable || toDescriptor.writable === fromDescriptor.writable && toDescriptor.enumerable === fromDescriptor.enumerable && toDescriptor.configurable === fromDescriptor.configurable && (toDescriptor.writable || toDescriptor.value === fromDescriptor.value);
};
const changePrototype = (to, from) => {
  const fromPrototype = Object.getPrototypeOf(from);
  if (fromPrototype === Object.getPrototypeOf(to)) {
    return;
  }
  Object.setPrototypeOf(to, fromPrototype);
};
const wrappedToString = (withName, fromBody) => `/* Wrapped ${withName}*/
${fromBody}`;
const toStringDescriptor = Object.getOwnPropertyDescriptor(Function.prototype, "toString");
const toStringName = Object.getOwnPropertyDescriptor(Function.prototype.toString, "name");
const changeToString = (to, from, name) => {
  const withName = name === "" ? "" : `with ${name.trim()}() `;
  const newToString = wrappedToString.bind(null, withName, from.toString());
  Object.defineProperty(newToString, "name", toStringName);
  const { writable, enumerable, configurable } = toStringDescriptor;
  Object.defineProperty(to, "toString", { value: newToString, writable, enumerable, configurable });
};
function mimicFunction(to, from, { ignoreNonConfigurable = false } = {}) {
  const { name } = to;
  for (const property of Reflect.ownKeys(from)) {
    copyProperty(to, from, property, ignoreNonConfigurable);
  }
  changePrototype(to, from);
  changeToString(to, from, name);
  return to;
}
const maxTimeoutValue = 2147483647;
const cacheStore = /* @__PURE__ */ new WeakMap();
const cacheTimerStore = /* @__PURE__ */ new WeakMap();
const cacheKeyStore = /* @__PURE__ */ new WeakMap();
function getValidCacheItem(cache, key) {
  const item = cache.get(key);
  if (!item) {
    return void 0;
  }
  if (item.maxAge <= Date.now()) {
    cache.delete(key);
    return void 0;
  }
  return item;
}
function memoize(function_, { cacheKey, cache = /* @__PURE__ */ new Map(), maxAge } = {}) {
  if (maxAge === 0) {
    return function_;
  }
  if (typeof maxAge === "number" && Number.isFinite(maxAge)) {
    if (maxAge > maxTimeoutValue) {
      throw new TypeError(`The \`maxAge\` option cannot exceed ${maxTimeoutValue}.`);
    }
    if (maxAge < 0) {
      throw new TypeError("The `maxAge` option should not be a negative number.");
    }
  }
  const memoized = function(...arguments_) {
    const key = cacheKey ? cacheKey(arguments_) : arguments_[0];
    const cacheItem = getValidCacheItem(cache, key);
    if (cacheItem) {
      return cacheItem.data;
    }
    const result = function_.apply(this, arguments_);
    const computedMaxAge = typeof maxAge === "function" ? maxAge(...arguments_) : maxAge;
    if (computedMaxAge !== void 0 && computedMaxAge !== Number.POSITIVE_INFINITY) {
      if (!Number.isFinite(computedMaxAge)) {
        throw new TypeError("The `maxAge` function must return a finite number, `0`, or `Infinity`.");
      }
      if (computedMaxAge <= 0) {
        return result;
      }
      if (computedMaxAge > maxTimeoutValue) {
        throw new TypeError(`The \`maxAge\` function result cannot exceed ${maxTimeoutValue}.`);
      }
    }
    cache.set(key, {
      data: result,
      maxAge: computedMaxAge === void 0 || computedMaxAge === Number.POSITIVE_INFINITY ? Number.POSITIVE_INFINITY : Date.now() + computedMaxAge
    });
    if (computedMaxAge !== void 0 && computedMaxAge !== Number.POSITIVE_INFINITY) {
      const timer = setTimeout(() => {
        cache.delete(key);
        cacheTimerStore.get(memoized)?.delete(timer);
      }, computedMaxAge);
      timer.unref?.();
      const timers = cacheTimerStore.get(memoized) ?? /* @__PURE__ */ new Set();
      timers.add(timer);
      cacheTimerStore.set(memoized, timers);
    }
    return result;
  };
  mimicFunction(memoized, function_, {
    ignoreNonConfigurable: true
  });
  cacheStore.set(memoized, cache);
  cacheKeyStore.set(memoized, cacheKey ?? ((arguments_) => arguments_[0]));
  return memoized;
}
const MEASUREMENT_ELEMENT_ID = "__text_measurement_id";
function _getStringWidth(str, style) {
  try {
    let textEl = document.getElementById(MEASUREMENT_ELEMENT_ID);
    if (!textEl) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.style.width = "0";
      svg.style.height = "0";
      svg.style.position = "absolute";
      svg.style.top = "-100%";
      svg.style.left = "-100%";
      textEl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      textEl.setAttribute("id", MEASUREMENT_ELEMENT_ID);
      svg.appendChild(textEl);
      document.body.appendChild(svg);
    }
    Object.assign(textEl.style, style);
    textEl.textContent = str;
    return textEl.getComputedTextLength();
  } catch (e) {
    return null;
  }
}
const getStringWidth = memoize(_getStringWidth, {
  cacheKey: ([str, style]) => `${str}_${JSON.stringify(style)}`
});
const FONT_STYLES = [
  "fontFamily",
  "fontSize",
  "fontStyle",
  "fontWeight",
  "fontStretch",
  "fontVariant",
  "letterSpacing",
  "wordSpacing",
  "textTransform"
];
const textStyleProbes = /* @__PURE__ */ new WeakMap();
function getTextStyle(container, className, fontSize, style) {
  if (!container || typeof window === "undefined")
    return void 0;
  let text = textStyleProbes.get(container);
  if (!text?.isConnected) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none";
    text = document.createElementNS("http://www.w3.org/2000/svg", "text");
    svg.appendChild(text);
    container.appendChild(svg);
    textStyleProbes.set(container, text);
  }
  text.setAttribute("class", typeof className === "string" ? className : "");
  if (typeof fontSize === "number" || typeof fontSize === "string") {
    text.setAttribute("font-size", String(fontSize));
  } else
    text.removeAttribute("font-size");
  text.style.cssText = style ?? "";
  const computed = getComputedStyle(text);
  const font = {};
  for (const key of FONT_STYLES)
    font[key] = computed[key];
  text.removeAttribute("class");
  text.removeAttribute("font-size");
  text.removeAttribute("style");
  return font;
}
function rotateRect(rect, degrees2, originX, originY) {
  if (!degrees2)
    return rect;
  const radians2 = degrees2 * Math.PI / 180;
  const cos2 = Math.cos(radians2);
  const sin2 = Math.sin(radians2);
  const corners = [
    [rect.x, rect.y],
    [rect.x + rect.width, rect.y],
    [rect.x, rect.y + rect.height],
    [rect.x + rect.width, rect.y + rect.height]
  ].map(([cx, cy]) => {
    const dx = cx - originX;
    const dy = cy - originY;
    return [originX + dx * cos2 - dy * sin2, originY + dx * sin2 + dy * cos2];
  });
  const xs = corners.map(([cx]) => cx);
  const ys = corners.map(([, cy]) => cy);
  const minX = Math.min(...xs);
  const minY = Math.min(...ys);
  return { x: minX, y: minY, width: Math.max(...xs) - minX, height: Math.max(...ys) - minY };
}
function getTextRect(text, x2, y2, options = {}) {
  const { style, textAnchor = "start", verticalAnchor = "middle", dx = 0, dy = 0, rotate = 0 } = options;
  const fontSize = Number.parseFloat(style?.fontSize ?? "") || options.fontSize || 16;
  const lineHeight = options.lineHeight ?? fontSize;
  const font = style ?? { fontSize: `${fontSize}px` };
  const lines = Array.isArray(text) ? text : [text];
  const width = lines.reduce((widest, line2) => {
    const lineWidth = getStringWidth(line2, font) ?? line2.length * fontSize * 0.6;
    return Math.max(widest, lineWidth);
  }, 0);
  const height = lines.length > 1 ? lineHeight * lines.length : fontSize;
  const ax = x2 + dx;
  const ay = y2 + dy;
  const rect = {
    x: textAnchor === "end" ? ax - width : textAnchor === "middle" ? ax - width / 2 : ax,
    y: verticalAnchor === "end" ? ay - height : verticalAnchor === "middle" ? ay - height / 2 : ay,
    width,
    height
  };
  return rotateRect(rect, rotate, x2, y2);
}
function toTitleCase(str) {
  return str.replace(/^\w/, (d) => d.toUpperCase());
}
const DEFAULT_ELLIPSIS = "…";
function truncateText(text, { position = "end", ellipsis = DEFAULT_ELLIPSIS, maxWidth, style, maxChars }) {
  if (!text)
    return "";
  if (maxWidth === void 0 && maxChars === void 0)
    return text;
  let workingText = text;
  if (maxChars !== void 0 && text.length > maxChars) {
    if (position === "start") {
      workingText = ellipsis + text.slice(-maxChars);
    } else if (position === "middle") {
      const half = Math.floor(maxChars / 2);
      workingText = text.slice(0, half) + ellipsis + text.slice(-half);
    } else {
      workingText = text.slice(0, maxChars) + ellipsis;
    }
  }
  if (maxWidth !== void 0) {
    const fullWidth = getStringWidth(workingText, style);
    if (fullWidth === null || fullWidth <= maxWidth)
      return workingText;
    const ellipsisWidth = getStringWidth(ellipsis, style) ?? 0;
    let availableWidth = maxWidth - ellipsisWidth;
    if (position === "start") {
      let truncated = workingText.slice(ellipsis.length);
      let truncatedWidth = getStringWidth(truncated, style);
      while (truncatedWidth !== null && truncatedWidth > availableWidth && truncated.length > 0) {
        truncated = truncated.slice(1);
        truncatedWidth = getStringWidth(truncated, style);
      }
      return ellipsis + truncated;
    } else if (position === "middle") {
      const halfWidth = availableWidth / 2;
      let left = "";
      let right = "";
      let bestLeft = "";
      let bestRight = "";
      for (let i = 0, j = workingText.length - 1; i < workingText.length && j >= 0; i++, j--) {
        const leftTest = workingText.slice(0, i + 1);
        const rightTest = workingText.slice(j);
        const leftWidth = getStringWidth(leftTest, style);
        const rightWidth = getStringWidth(rightTest, style);
        if (leftWidth !== null && leftWidth <= halfWidth)
          left = leftTest;
        if (rightWidth !== null && rightWidth <= halfWidth)
          right = rightTest;
        const combinedWidth = getStringWidth(left + ellipsis + right, style);
        if (combinedWidth !== null && combinedWidth <= maxWidth) {
          bestLeft = left;
          bestRight = right;
        } else {
          break;
        }
      }
      return bestLeft + ellipsis + bestRight;
    } else {
      let truncated = workingText.slice(0, -ellipsis.length);
      let truncatedWidth = getStringWidth(truncated + ellipsis, style);
      while (truncatedWidth !== null && truncatedWidth > maxWidth && truncated.length > 0) {
        truncated = truncated.slice(0, -1);
        truncatedWidth = getStringWidth(truncated + ellipsis, style);
      }
      return truncated + ellipsis;
    }
  }
  return workingText;
}
function calcDomain(s, extents, domain) {
  return extents ? partialDomain(extents[s], domain) : domain;
}
function partialDomain(domain = [], directive) {
  if (Array.isArray(directive) === true) {
    return directive.map((d, i) => {
      if (d === null) {
        return domain[i];
      }
      return d;
    });
  }
  return domain;
}
function createChartScale(axis, { domain, scale, padding, nice: nice2, reverse, width, height, range: range2, percentRange }) {
  const defaultRange = getDefaultRange(axis, width, height, reverse, range2, percentRange);
  const trueScale = scale.copy();
  trueScale.domain(domain);
  if (!trueScale.interpolator || typeof trueScale.interpolator === "function" && trueScale.interpolator().name.startsWith("identity")) {
    trueScale.range(defaultRange);
  }
  if (padding) {
    trueScale.domain(padScale(trueScale, padding));
  }
  if (nice2 === true || typeof nice2 === "number") {
    if (typeof trueScale.nice === "function") {
      trueScale.nice(typeof nice2 === "number" ? nice2 : void 0);
    } else {
      console.error(`[Layer Chart] You set \`${axis}Nice: true\` but the ${axis}Scale does not have a \`.nice\` method. Ignoring...`);
    }
  }
  if (typeof trueScale.domain === "function" && typeof trueScale.invert === "function") {
    const [dMin, dMax] = trueScale.domain();
    if (typeof dMin === "number" && typeof dMax === "number" && dMin === dMax) {
      trueScale.domain([dMin, dMin + 1]);
    }
  }
  return trueScale;
}
const unpaddable = ["scaleThreshold", "scaleQuantile", "scaleQuantize", "scaleSequentialQuantile"];
function padScale(scale, padding) {
  if (typeof scale.range !== "function") {
    throw new Error("Scale method `range` must be a function");
  }
  if (typeof scale.domain !== "function") {
    throw new Error("Scale method `domain` must be a function");
  }
  if (!Array.isArray(padding) || unpaddable.includes(findScaleName(scale))) {
    return scale.domain();
  }
  if (isOrdinalDomain(scale) === true)
    return scale.domain();
  const { lift, ground } = getPadFunctions(scale);
  const d0 = scale.domain()[0];
  const isTime = Object.prototype.toString.call(d0) === "[object Date]";
  const [d1, d2] = scale.domain().map((d) => {
    return isTime ? lift(d.getTime()) : lift(d);
  });
  const [r1, r2] = scale.range();
  const paddingLeft = padding[0] || 0;
  const paddingRight = padding[1] || 0;
  const step2 = (d2 - d1) / (Math.abs(r2 - r1) - paddingLeft - paddingRight);
  return [d1 - paddingLeft * step2, paddingRight * step2 + d2].map((d) => {
    return isTime ? ground(new Date(d).getTime()) : ground(d);
  });
}
function f(name, modifier = "") {
  return `scale${toTitleCase(modifier)}${toTitleCase(name)}`;
}
function findScaleName(scale) {
  if (typeof scale.bandwidth === "function") {
    if (typeof scale.paddingInner === "function") {
      return f("band");
    }
    return f("point");
  }
  if (arraysEqual(Object.keys(scale), ["domain", "range", "unknown", "copy"])) {
    return f("ordinal");
  }
  let modifier = "";
  if (scale.interpolator) {
    if (scale.domain().length === 3) {
      modifier = "diverging";
    } else {
      modifier = "sequential";
    }
  }
  if (scale.quantiles) {
    return f("quantile", modifier);
  }
  if (scale.thresholds) {
    return f("quantize", modifier);
  }
  if (scale.constant) {
    return f("symlog", modifier);
  }
  if (scale.base) {
    return f("log", modifier);
  }
  if (scale.exponent) {
    if (scale.exponent() === 0.5) {
      return f("sqrt", modifier);
    }
    return f("pow", modifier);
  }
  if (arraysEqual(Object.keys(scale), ["domain", "range", "invertExtent", "unknown", "copy"])) {
    return f("threshold");
  }
  if (arraysEqual(Object.keys(scale), [
    "invert",
    "range",
    "domain",
    "unknown",
    "copy",
    "ticks",
    "tickFormat",
    "nice"
  ])) {
    return f("identity");
  }
  if (arraysEqual(Object.keys(scale), [
    "invert",
    "domain",
    "range",
    "rangeRound",
    "round",
    "clamp",
    "unknown",
    "copy",
    "ticks",
    "tickFormat",
    "nice"
  ])) {
    return f("radial");
  }
  if (modifier) {
    return f(modifier);
  }
  if (scale.domain()[0] instanceof Date) {
    const d = /* @__PURE__ */ new Date();
    let s = "";
    d.getDay = () => s = "time";
    d.getUTCDay = () => s = "utc";
    scale.tickFormat(0, "%a")(d);
    return f(s);
  }
  return f("linear");
}
function isOrdinalDomain(scale) {
  if (typeof scale.bandwidth === "function")
    return true;
  if (arraysEqual(Object.keys(scale), ["domain", "range", "unknown", "copy"])) {
    return true;
  }
  return false;
}
function calcScaleExtents(flatData, getters, activeScales) {
  const scaleGroups = Object.entries(activeScales).reduce((groups, [key, scaleInfo]) => {
    const domainType = isOrdinalDomain(scaleInfo.scale) === true ? "ordinal" : "other";
    if (!groups[domainType]) {
      groups[domainType] = {};
    }
    groups[domainType][key] = getters[key];
    return groups;
  }, { ordinal: false, other: false });
  let extents = {};
  if (scaleGroups.ordinal) {
    const sortOptions = Object.fromEntries(Object.entries(activeScales).map(([key, scaleInfo]) => [key, scaleInfo.sort]));
    extents = calcUniques(flatData, scaleGroups.ordinal, sortOptions);
  }
  if (scaleGroups.other) {
    const otherExtents = calcExtents(flatData, scaleGroups.other);
    extents = { ...extents, ...otherExtents };
  }
  return extents;
}
function calcUniques(data, fields, sortOptions = {}) {
  if (!Array.isArray(data)) {
    throw new TypeError(`The first argument of calcUniques() must be an array. You passed in a ${typeof data}. If you got this error using the <Chart> component, consider passing a flat array to the \`flatData\` prop`);
  }
  if (Array.isArray(fields) || fields === void 0 || fields === null) {
    throw new TypeError("The second argument of calcUniques() must be an object with field names as keys and accessor functions as values.");
  }
  const uniques = {};
  const keys2 = Object.keys(fields);
  for (const key of keys2) {
    const set2 = new InternSet();
    const accessor2 = fields[key];
    if (!accessor2)
      continue;
    for (const item of data) {
      const value2 = accessor2(item);
      if (Array.isArray(value2)) {
        for (const val of value2) {
          set2.add(val);
        }
      } else {
        set2.add(value2);
      }
    }
    const results = Array.from(set2);
    if (sortOptions.sort === true || sortOptions[key] === true) {
      results.sort((a, b) => {
        if (typeof a === "number" && typeof b === "number") {
          return a - b;
        }
        return String(a).localeCompare(String(b));
      });
    }
    uniques[key] = results;
  }
  return uniques;
}
function calcBaseRange(s, width, height, reverse, percentRange) {
  let min2;
  let max2;
  if (percentRange === true) {
    min2 = 0;
    max2 = 100;
  } else {
    min2 = s === "r" ? 1 : 0;
    max2 = s === "y" ? height : s === "r" ? 25 : s === "z" ? Math.min(width, height) / 2 : width;
  }
  return reverse === true ? [max2, min2] : [min2, max2];
}
function getDefaultRange(s, width, height, reverse, range2, percentRange = false) {
  return !range2 ? calcBaseRange(s, width, height, reverse, percentRange) : typeof range2 === "function" ? range2({ width, height }) : range2;
}
function identity(d) {
  return d;
}
function findScaleType(scale) {
  if (scale.constant) {
    return "symlog";
  }
  if (scale.base) {
    return "log";
  }
  if (typeof scale.exponent === "function") {
    const expValue = scale.exponent();
    if (expValue === 0.5) {
      return "sqrt";
    }
    return "pow";
  }
  return "other";
}
function log(sign2) {
  return (x2) => Math.log(sign2 * x2);
}
function exp(sign2) {
  return (x2) => sign2 * Math.exp(x2);
}
function symlog(c) {
  return (x2) => Math.sign(x2) * Math.log1p(Math.abs(x2 / c));
}
function symexp(c) {
  return (x2) => Math.sign(x2) * Math.expm1(Math.abs(x2)) * c;
}
function pow(exponent2) {
  return function powFn(x2) {
    return x2 < 0 ? -Math.pow(-x2, exponent2) : Math.pow(x2, exponent2);
  };
}
function getPadFunctions(scale) {
  const scaleType = findScaleType(scale);
  switch (scaleType) {
    case "log": {
      const domain = scale.domain();
      const sign2 = Math.sign(domain[0]);
      return { lift: log(sign2), ground: exp(sign2), scaleType };
    }
    case "pow": {
      const exponent2 = 1;
      return {
        lift: pow(exponent2),
        ground: pow(1 / exponent2),
        scaleType
      };
    }
    case "sqrt": {
      const exponent2 = 0.5;
      return {
        lift: pow(exponent2),
        ground: pow(1 / exponent2),
        scaleType
      };
    }
    case "symlog": {
      const constant2 = 1;
      return {
        lift: symlog(constant2),
        ground: symexp(constant2),
        scaleType
      };
    }
    default:
      return {
        lift: identity,
        ground: identity,
        scaleType
      };
  }
}
function createGetter(accessor2, scale) {
  return (d) => {
    if (!accessor2 || !scale)
      return void 0;
    const val = accessor2(d);
    if (Array.isArray(val)) {
      return val.map((v) => scale(v));
    }
    return scale(val);
  };
}
function calcExtents(data, fields) {
  if (!Array.isArray(data)) {
    throw new TypeError(`The first argument of calcExtents() must be an array. You passed in a ${typeof data}. If you got this error using the <Chart> component, consider passing a flat array to the \`flatData\` prop.`);
  }
  if (Array.isArray(fields) || fields === void 0 || fields === null) {
    throw new TypeError("The second argument of calcExtents() must be an object with field names as keys as accessor functions as values.");
  }
  const extents = {};
  const keys2 = Object.keys(fields);
  const kl = keys2.length;
  let i;
  let j;
  let k;
  let s;
  let min2;
  let max2;
  let acc;
  let val;
  const dl = data.length;
  for (i = 0; i < kl; i += 1) {
    s = keys2[i];
    acc = fields[s];
    min2 = null;
    max2 = null;
    if (!acc)
      continue;
    for (j = 0; j < dl; j += 1) {
      val = acc(data[j]);
      if (Array.isArray(val)) {
        const vl = val.length;
        for (k = 0; k < vl; k += 1) {
          if (val[k] !== void 0 && val[k] !== null && (typeof val[k] === "string" || Number.isNaN(val[k]) === false)) {
            if (min2 === null || val[k] < min2) {
              min2 = val[k];
            }
            if (max2 === null || val[k] > max2) {
              max2 = val[k];
            }
          }
        }
      } else if (val !== void 0 && val !== null && (typeof val === "string" || Number.isNaN(val) === false)) {
        if (min2 === null || val < min2) {
          min2 = val;
        }
        if (max2 === null || val > max2) {
          max2 = val;
        }
      }
    }
    extents[s] = [min2, max2];
  }
  return extents;
}
function raise(node) {
  if (node.nextSibling) {
    node.parentNode?.appendChild(node);
  }
}
class TooltipState {
  x = 0;
  y = 0;
  /**
   * `$state.raw` — the data point is always replaced wholesale, and deep proxying would wrap
   * consumers' data, breaking identity checks against the source array (ex. `flatData.indexOf`).
   */
  data = null;
  series = [];
  isHoveringTooltipArea = false;
  isHoveringTooltipContent = false;
  /**
   * Identity of whatever drove the current tooltip — this chart's own `id` when it came from
   * its own pointer, otherwise the id of the chart (or group) that drove it.
   *
   * Compare against the chart's `id` to tell the two apart:
   * `context.tooltip.source === context.id`.
   */
  source = null;
  /**
   * Whether the `Tooltip` content is suppressed while the data is still set.  Used for a shared
   * highlight without tooltips — `Highlight` still renders, `Tooltip` does not.
   */
  suppressed = false;
  /**
   * The kind of pointer that drove the current tooltip (`'mouse'`, `'pen'`, or `'touch'`), or
   * `null` when it was shown some other way (keyboard, a chart group, `show({ ... })`).
   *
   * `Tooltip` reads this to sit above a finger or pen rather than underneath it.
   */
  pointerType = null;
  mode;
  /**
   * Show the tooltip, either for a pointer event or for an explicit position, domain value,
   * and/or data point.
   *
   * ```ts
   * tooltip.show(e);                              // pointer event (resolves via `mode`)
   * tooltip.show(e, datum);                       // data point at the pointer (ex. annotations)
   * tooltip.show({ value: { x: someDate } });     // nearest data point to a domain value
   * tooltip.show({ data: datum });                // known data point
   * tooltip.show({ point: { x: 10, y: 20 } });    // container-relative pixel position
   * ```
   */
  show;
  /** Hide the tooltip (after `hideDelay`) */
  hide;
  /**
   * Called whenever the tooltip is shown or cleared, whatever drove it.  Check `source` to tell
   * this chart's own input (`source === chart.id`) from a group or other caller.
   *
   * This is a notification rather than something to derive from state, because chart groups need
   * to know *when* an interaction happened, not just what the state is: while a pointer moves
   * from one chart to another both briefly hold locally-shown data (the first chart's `hide()` is
   * async), so state alone cannot say which chart the pointer actually moved to.
   *
   * Note this is a single handler, not a subscriber list — assigning to it replaces whatever was
   * there, including a chart group's.
   */
  onChange;
  constructor(mode, show, hide) {
    this.mode = mode;
    this.show = show;
    this.hide = hide;
  }
}
function isSinglePointMode(mode) {
  return mode === "quadtree" || mode === "voronoi";
}
function bisectValue(accessor2, d) {
  const value2 = accessor2(d);
  return Array.isArray(value2) ? value2[0] : value2;
}
function pickNearest(previousValue, currentValue, value2, accessor2, find = "closest") {
  switch (find) {
    case "closest":
      if (currentValue === void 0) {
        return previousValue;
      } else if (previousValue === void 0) {
        return currentValue;
      } else {
        return Number(value2) - Number(accessor2(previousValue)) > Number(accessor2(currentValue)) - Number(value2) ? currentValue : previousValue;
      }
    case "left":
      return previousValue;
    case "right":
    default:
      return currentValue;
  }
}
function bisectData(data, accessor2, value2, find = "closest") {
  const index = bisector((d) => bisectValue(accessor2, d)).left(data, value2, 1);
  return pickNearest(data[index - 1], data[index], value2, accessor2, find);
}
function bisectAxis(mode, value2) {
  switch (mode) {
    case "bisect-band":
      return "band";
    case "bisect-x":
    case "quadtree-x":
      return "x";
    case "bisect-y":
    case "quadtree-y":
      return "y";
    default:
      return value2.x != null ? "x" : "y";
  }
}
function findDatumByValue(ctx, value2, options = {}) {
  const find = options.findTooltipData ?? "closest";
  switch (bisectAxis(options.mode, value2)) {
    case "x":
      return bisectData(ctx.flatData, ctx.x, value2.x, find);
    case "y":
      return bisectData(ctx.flatData, ctx.y, value2.y, find);
    case "band": {
      if (isScaleBand(ctx.xScale)) {
        const bandData = ctx.flatData.filter((d) => ctx.x(d) === value2.x).sort(sortFunc(ctx.y));
        return bisectData(bandData, ctx.y, value2.y, find);
      } else if (isScaleBand(ctx.yScale)) {
        const bandData = ctx.flatData.filter((d) => ctx.y(d) === value2.y).sort(sortFunc(ctx.x));
        return bisectData(bandData, ctx.x, value2.x, find);
      } else {
        return void 0;
      }
    }
  }
}
function bandCenterOffset(scale) {
  return isScaleBand(scale) ? scale.step() / 2 - scale.padding() * scale.step() / 2 : 0;
}
function coordCenter(value2) {
  return Array.isArray(value2) ? (value2[0] + value2[value2.length - 1]) / 2 : value2;
}
function axisCenter(scale, interval, scaled2, value2) {
  if (isScaleBand(scale))
    return coordCenter(scaled2) + bandCenterOffset(scale);
  if (Array.isArray(scaled2))
    return coordCenter(scaled2);
  if (interval && value2 != null) {
    const start = interval.floor(value2);
    return (scale(start) + scale(interval.offset(start))) / 2;
  }
  return coordCenter(scaled2);
}
function dataCoords(ctx, data) {
  const panel = ctx.facet?.enabled ? ctx.facet.panels.find((p) => p.has(data)) : void 0;
  const plotPoint = {
    x: axisCenter(ctx.xScale, ctx.xInterval, ctx.xGet(data), ctx.x?.(data)) + (panel?.x ?? 0),
    y: axisCenter(ctx.yScale, ctx.yInterval, ctx.yGet(data), ctx.y?.(data)) + (panel?.y ?? 0)
  };
  const lift = ctx.config?.z != null ? ctx.isometricLift : null;
  if (lift && ctx.heightOf) {
    const height = ctx.heightOf(data)[1];
    plotPoint.x += lift.x * height;
    plotPoint.y += lift.y * height;
  }
  const matrix = ctx.layerMatrix?.();
  const { x: x2, y: y2 } = matrix ? applyMatrix(matrix, plotPoint) : plotPoint;
  return { x: x2 + ctx.padding.left, y: y2 + ctx.padding.top };
}
function panelDatum(ctx, panel, data) {
  if (data == null)
    return void 0;
  const accessor2 = ctx.valueAxis === "x" ? ctx.y : ctx.x;
  if (!accessor2)
    return void 0;
  const value2 = accessor2(data);
  return panel.data.find((d) => isEqualValue(accessor2(d), value2));
}
class Settings {
  layer;
  debug;
  view;
  constructor(options = {}) {
    this.layer = options.layer ?? "svg";
    this.debug = options.debug ?? false;
    this.view = options.view ?? null;
  }
}
const defaultSettings = new Settings();
const [_getSettings, _setSettings, _hasSettings] = createContext();
function getSettings() {
  return _hasSettings() ? _getSettings() : defaultSettings;
}
function asAny(x2) {
  return x2;
}
function TooltipContext($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const ctx = getChartContext();
    getGeoContext();
    const settings = getSettings();
    let {
      ref: refProp = void 0,
      debug: debugProp,
      findTooltipData = "closest",
      hideDelay = 0,
      locked = false,
      touchEvents = "pan-y",
      mode = "manual",
      onclick = () => {
      },
      radius = Infinity,
      raiseTarget = false,
      state: stateProp = void 0,
      x: xProp,
      y: yProp,
      children
    } = $$props;
    let ref = void 0;
    const tooltipState = new TooltipState(mode, showTooltip, hideTooltip);
    stateProp = tooltipState;
    const isBandMode = mode === "band" || mode === "facet";
    const debug = derived(() => debugProp ?? settings.debug);
    let hideTimeoutId;
    function resolveTooltipSeriesKey(series, seriesTooltipData) {
      if (mode === "manual" && ctx.series.isDefaultSeries && series.key === "default" && series.data == null && series.value != null && seriesTooltipData != null) {
        const dataKey = ctx.c?.(seriesTooltipData);
        if (typeof dataKey === "string" || typeof dataKey === "number") {
          return `${dataKey}`;
        }
      }
      return series.key;
    }
    function canShow() {
      if (isTransforming()) {
        hideTooltip();
        return false;
      }
      if (hideTimeoutId) {
        clearTimeout(hideTimeoutId);
      }
      return !locked;
    }
    function isOutsidePlotArea(point2) {
      return ref !== void 0;
    }
    function panelData(panel) {
      return ctx.facet.enabled && panel ? panel.data : ctx.flatData;
    }
    function resolvePanel(point2) {
      let x2 = point2.x - ctx.padding.left;
      let y2 = point2.y - ctx.padding.top;
      const matrix = ctx.layerMatrix();
      const inverse = matrix ? invertMatrix(matrix) : null;
      if (inverse) {
        const p = applyMatrix(inverse, { x: x2, y: y2 });
        x2 = Math.round(p.x * 1e6) / 1e6;
        y2 = Math.round(p.y * 1e6) / 1e6;
      }
      const panel = ctx.facet.panelAt(x2, y2);
      return panel ? { panel, x: x2 - panel.x, y: y2 - panel.y } : void 0;
    }
    function findNearestDrawn(point2) {
      let x2 = point2.x - ctx.padding.left;
      let y2 = point2.y - ctx.padding.top;
      if (ctx.transform.mode === "canvas") {
        x2 = (x2 - ctx.transform.translate.x) / ctx.transform.scale;
        y2 = (y2 - ctx.transform.translate.y) / ctx.transform.scale;
      }
      const at = inTree({ x: x2, y: y2 }, radius);
      ({ x: x2, y: y2 } = at);
      let nearest;
      let nearestDistance = Infinity;
      for (const tree of quadtrees.values()) {
        const found = tree.find(x2, y2, at.r);
        if (found === void 0) continue;
        const distance = Math.hypot(tree.x()(found) - x2, tree.y()(found) - y2);
        if (distance < nearestDistance) {
          nearest = found;
          nearestDistance = distance;
        }
      }
      return nearest;
    }
    function findDataAtPoint(point2) {
      if (mode === "quadtree" && ctx.isometricMatrix && ctx.props.z != null) {
        return findNearestDrawn(point2);
      }
      const hit = resolvePanel(point2);
      if (!hit) return void 0;
      const { panel } = hit;
      const dataCtx = {
        flatData: panelData(panel),
        x: ctx.x,
        y: ctx.y,
        xScale: ctx.xScale,
        yScale: ctx.yScale
      };
      switch (mode) {
        case "bisect-x": {
          let xValueAtPoint;
          if (ctx.radial) {
            const { radians: radians2 } = cartesianToPolar(hit.x - ctx.width / 2, hit.y - ctx.height / 2);
            xValueAtPoint = scaleInvert(ctx.xScale, radians2);
          } else {
            xValueAtPoint = scaleInvert(ctx.xScale, hit.x);
          }
          return findDatumByValue(dataCtx, { x: xValueAtPoint }, { mode, findTooltipData });
        }
        case "bisect-y": {
          const yValueAtPoint = scaleInvert(ctx.yScale, hit.y);
          return findDatumByValue(dataCtx, { y: yValueAtPoint }, { mode, findTooltipData });
        }
        case "bisect-band": {
          const xValueAtPoint = scaleInvert(ctx.xScale, hit.x);
          const yValueAtPoint = scaleInvert(ctx.yScale, hit.y);
          return findDatumByValue(dataCtx, { x: xValueAtPoint, y: yValueAtPoint }, { mode, findTooltipData });
        }
        case "quadtree-x":
        case "quadtree-y":
        case "quadtree": {
          const isometric = mode === "quadtree" ? ctx.isometricMatrix : null;
          const q = isometric ? applyMatrix(isometric, { x: hit.x + panel.x, y: hit.y + panel.y }) : hit;
          const at = isometric ? { ...q, r: radius } : inTree(q, radius);
          return quadtrees.get(panel.key)?.find(at.x, at.y, at.r);
        }
        default:
          return void 0;
      }
    }
    function resolveSeries(tooltipData) {
      const isSinglePointMode2 = mode === "quadtree" || mode === "voronoi";
      const panel = ctx.facet.enabled ? ctx.facet.panels.find((p) => p.has(tooltipData)) : void 0;
      return ctx.series.series.map((s) => {
        const seriesTooltipData = s.data ? isSinglePointMode2 ? tooltipData?.seriesKey != null ? s.key === tooltipData.seriesKey ? tooltipData : void 0 : s.data.includes(tooltipData) ? tooltipData : void 0 : findRelatedData(s.data, tooltipData, ctx.x, panel?.has) : tooltipData;
        const valueAcc = accessor(s.value ?? (s.data ? ctx.props.y ?? ctx.props.x ?? asAny(ctx.y) ?? asAny(ctx.x) : s.key));
        const value2 = seriesTooltipData ? valueAcc(seriesTooltipData) : void 0;
        const seriesKey = resolveTooltipSeriesKey(s, seriesTooltipData);
        const scaleColor = ctx.cScale?.(ctx.c(tooltipData));
        const color2 = ctx.props.cScale ? scaleColor ?? s.color : s.color ?? scaleColor;
        return {
          key: seriesKey,
          label: s.label ?? (seriesKey !== "default" ? seriesKey : "value"),
          value: value2,
          color: color2,
          visible: seriesKey === s.key ? ctx.series.isVisible(s.key) : ctx.series.selectedKeys.isEmpty() || ctx.series.selectedKeys.isSelected(seriesKey),
          config: s
        };
      });
    }
    function applyTooltip(point2, tooltipData, options = {}) {
      if (tooltipData == null) {
        hideTooltip();
        return;
      }
      const series = resolveSeries(tooltipData);
      tooltipState.x = point2.x;
      tooltipState.y = point2.y;
      tooltipState.data = tooltipData;
      tooltipState.source = options.source ?? ctx.id;
      tooltipState.suppressed = options.suppressed ?? false;
      tooltipState.pointerType = options.pointerType ?? null;
      tooltipState.onChange?.();
      tooltipState.series = ctx.isStacked ? [...series].reverse() : series;
    }
    function isPointerLike(value2) {
      return typeof value2?.preventDefault === "function";
    }
    function showFromEvent(e, tooltipData) {
      const containerNode = e.target.closest(".lc-root-container");
      const point2 = localPoint(e, containerNode);
      if (tooltipData == null && // mode !== 'manual' but support annotations
      isOutsidePlotArea()) {
        hideTooltip();
        return;
      }
      tooltipData ??= findDataAtPoint(point2);
      if (tooltipData && raiseTarget) {
        raise(e.target);
      }
      applyTooltip(point2, tooltipData, { pointerType: getPointerType(e) });
    }
    function getPointerType(e) {
      if ("pointerType" in e && e.pointerType) return e.pointerType;
      return "touches" in e ? "touch" : "mouse";
    }
    function showFromOptions({ point: point2, value: value2, data, source, suppressed }) {
      let tooltipData = data ?? (value2 ? findDatumByValue(ctx, value2, { mode, findTooltipData }) : void 0);
      if (tooltipData == null && point2) {
        tooltipData = findDataAtPoint(point2);
      }
      if (tooltipData == null) {
        hideTooltip();
        return;
      }
      applyTooltip(point2 ?? dataCoords(ctx, tooltipData), tooltipData, { source, suppressed });
    }
    function showTooltip(optionsOrEvent, eventData) {
      if (!canShow()) return;
      if (isPointerLike(optionsOrEvent)) {
        showFromEvent(optionsOrEvent, eventData);
      } else {
        showFromOptions(optionsOrEvent ?? {});
      }
    }
    function hideTooltip() {
      if (locked) {
        return;
      }
      tooltipState.isHoveringTooltipArea = false;
      hideTimeoutId = setTimeout(
        () => {
          if (locked) {
            return;
          }
          if (!tooltipState.isHoveringTooltipArea && !tooltipState.isHoveringTooltipContent) {
            tooltipState.data = null;
            tooltipState.source = ctx.id;
            tooltipState.suppressed = false;
            tooltipState.onChange?.();
          }
        },
        hideDelay
      );
    }
    let quadtrees = /* @__PURE__ */ new Map();
    function inTree(point2, r) {
      return { ...point2, r };
    }
    function rectsFor(rows) {
      if (ctx.facetBand && !ctx.radial) {
        if (rows.length === 0) return [];
        return [
          {
            x: min$1(ctx.xRange),
            y: min$1(ctx.yRange),
            width: max$1(ctx.xRange) - min$1(ctx.xRange),
            height: max$1(ctx.yRange) - min$1(ctx.yRange),
            data: rows[0]
          }
        ];
      }
      if (mode === "bounds" || isBandMode) {
        return rows.map((d) => {
          const xValue = ctx.xGet(d);
          const yValue = ctx.yGet(d);
          const x2 = Array.isArray(xValue) ? xValue[0] : xValue;
          const y2 = Array.isArray(yValue) ? yValue[0] : yValue;
          const xOffset = isScaleBand(ctx.xScale) ? ctx.xScale.padding() * ctx.xScale.step() / 2 : 0;
          const yOffset = isScaleBand(ctx.yScale) ? ctx.yScale.padding() * ctx.yScale.step() / 2 : 0;
          const fullWidth = max$1(ctx.xRange) - min$1(ctx.xRange);
          const fullHeight = max$1(ctx.yRange) - min$1(ctx.yRange);
          if (isBandMode) {
            if (isScaleBand(ctx.xScale)) {
              return {
                x: x2 - xOffset,
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min$1(ctx.yRange),
                width: ctx.xScale.step(),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (isScaleBand(ctx.yScale)) {
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min$1(ctx.xRange),
                y: y2 - yOffset,
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: ctx.yScale.step(),
                data: d
              };
            } else if (ctx.xInterval) {
              const xVal = ctx.x(d);
              const start = ctx.xInterval.floor(xVal);
              const end = ctx.xInterval.offset(start);
              const xStart = ctx.xScale(start);
              const xEnd = ctx.xScale(end);
              return {
                x: Math.min(xStart, xEnd),
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min$1(ctx.yRange),
                width: Math.abs(xEnd - xStart),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (ctx.yInterval) {
              const yVal = ctx.y(d);
              const start = ctx.yInterval.floor(yVal);
              const end = ctx.yInterval.offset(start);
              const yStart = ctx.yScale(start);
              const yEnd = ctx.yScale(end);
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min$1(ctx.xRange),
                y: Math.min(yStart, yEnd),
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: Math.abs(yEnd - yStart),
                data: d
              };
            } else if (Array.isArray(xValue)) {
              return {
                x: Math.min(xValue[0], xValue[1]) - xOffset,
                y: Array.isArray(yValue) ? Math.min(yValue[0], yValue[1]) - yOffset : min$1(ctx.yRange),
                width: Math.abs(xValue[1] - xValue[0]),
                height: Array.isArray(yValue) ? Math.abs(yValue[1] - yValue[0]) : fullHeight,
                data: d
              };
            } else if (Array.isArray(yValue)) {
              return {
                x: min$1(ctx.xRange),
                y: Math.min(yValue[0], yValue[1]) - yOffset,
                width: fullWidth,
                height: Math.abs(yValue[1] - yValue[0]),
                data: d
              };
            } else if (isScaleTime(ctx.xScale)) {
              const index = rows.findIndex((d2) => Number(ctx.x(d2)) === Number(ctx.x(d)));
              const isLastPoint = index + 1 === rows.length;
              const nextDataPoint = isLastPoint ? max$1(ctx.xDomain) : ctx.x(rows[index + 1]);
              return {
                x: x2 - xOffset,
                y: isScaleBand(ctx.yScale) ? y2 - yOffset : min$1(ctx.yRange),
                width: (ctx.xScale(nextDataPoint) ?? 0) - (xValue ?? 0),
                height: isScaleBand(ctx.yScale) ? ctx.yScale.step() : fullHeight,
                data: d
              };
            } else if (isScaleTime(ctx.yScale)) {
              const index = rows.findIndex((d2) => Number(ctx.y(d2)) === Number(ctx.y(d)));
              const isLastPoint = index + 1 === rows.length;
              const nextDataPoint = isLastPoint ? max$1(ctx.yDomain) : ctx.y(rows[index + 1]);
              return {
                x: isScaleBand(ctx.xScale) ? x2 - xOffset : min$1(ctx.xRange),
                y: y2 - yOffset,
                width: isScaleBand(ctx.xScale) ? ctx.xScale.step() : fullWidth,
                height: (ctx.yScale(nextDataPoint) ?? 0) - (yValue ?? 0),
                data: d
              };
            } else {
              console.warn("[layerchart] TooltipContext band mode requires at least one scale to be band or time.");
              return void 0;
            }
          } else if (mode === "bounds") {
            return {
              x: isScaleBand(ctx.xScale) || Array.isArray(xValue) ? x2 - xOffset : min$1(ctx.xRange),
              // y: isScaleBand($yScale) || Array.isArray(yValue) ? y - yOffset : min($yRange),
              y: y2 - yOffset,
              width: Array.isArray(xValue) ? xValue[1] - xValue[0] : isScaleBand(ctx.xScale) ? ctx.xScale.step() : min$1(ctx.xRange) + x2,
              height: Array.isArray(yValue) ? yValue[1] - yValue[0] : isScaleBand(ctx.yScale) ? ctx.yScale.step() : max$1(ctx.yRange) - y2,
              data: d
            };
          }
        }).filter((x2) => x2 !== void 0).sort(sortFunc("x"));
      }
      return [];
    }
    const triggerPointerEvents = derived(() => [
      "bisect-x",
      "bisect-y",
      "bisect-band",
      "quadtree",
      "quadtree-x",
      "quadtree-y"
    ].includes(mode));
    const isTransforming = derived(() => ctx.transformState?.dragging === true || ctx.transformState?.pinching === true);
    $$renderer2.push(`<div${attr_class("lc-tooltip-context svelte-fyew8s", void 0, { "debug": debug() && triggerPointerEvents() })}${attr_style("", {
      top: `${stringify(ctx.padding.top)}px`,
      left: `${stringify(ctx.padding.left)}px`,
      width: `${stringify(ctx.box.width)}px`,
      height: `${stringify(ctx.box.height)}px`,
      "--touch-action": touchEvents
    })}><div class="lc-tooltip-context-container svelte-fyew8s"${attr_style("", {
      top: `-${stringify(
        // Ignore clicks without data (triggered from Legend clicks, for example)
        ctx.padding.top ?? 0
      )}px`,
      left: `-${stringify(ctx.padding.left ?? 0)}px`,
      width: `${stringify(ctx.containerWidth)}px`,
      height: `${stringify(ctx.containerHeight)}px`
    })}>`);
    children?.($$renderer2, { state: tooltipState });
    $$renderer2.push(`<!----> `);
    if (mode === "voronoi") {
      $$renderer2.push("<!--[0-->");
      await_block($$renderer2, import("./Voronoi.js"), () => {
      }, ({ default: Voronoi }) => {
        Svg($$renderer2, {
          children: ($$renderer3) => {
            if (Voronoi) {
              $$renderer3.push("<!--[-->");
              Voronoi($$renderer3, {
                x: xProp,
                y: yProp,
                r: radius,
                onpointerenter: (e, { data }) => {
                  showTooltip(e, data);
                },
                onpointermove: (e, { data }) => {
                  showTooltip(e, data);
                },
                onpointerleave: () => hideTooltip(),
                onpointerdown: (e) => {
                  if (e.target?.hasPointerCapture(e.pointerId)) {
                    e.target.releasePointerCapture(e.pointerId);
                  }
                },
                onclick: (e, { data }) => {
                  onclick(e, { data });
                },
                classes: { path: clsx$1("lc-tooltip-voronoi-path", debug() && "debug") }
              });
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          },
          $$slots: { default: true }
        });
      });
      $$renderer2.push(`<!--]-->`);
    } else if (mode === "bounds" || isBandMode) {
      $$renderer2.push("<!--[1-->");
      {
        let children2 = function($$renderer3, { facet }) {
          $$renderer3.push(`<g class="lc-tooltip-rects-g"><!--[-->`);
          const each_array = ensure_array_like(rectsFor(panelData(facet)));
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let rect = each_array[$$index];
            if (ctx.radial) {
              $$renderer3.push("<!--[0-->");
              await_block($$renderer3, Promise.resolve().then(() => Arc$1), () => {
              }, ({ default: Arc2 }) => {
                if (Arc2) {
                  $$renderer3.push("<!--[-->");
                  Arc2($$renderer3, {
                    innerRadius: rect.y,
                    outerRadius: rect.y + rect.height,
                    startAngle: rect.x,
                    endAngle: rect.x + rect.width,
                    class: clsx$1("lc-tooltip-rect", debug() && "debug"),
                    onpointerenter: (e) => showTooltip(e, rect?.data),
                    onpointermove: (e) => showTooltip(e, rect?.data),
                    onpointerleave: () => hideTooltip(),
                    onpointerdown: (e) => {
                      const target = e.target;
                      if (target?.hasPointerCapture(e.pointerId)) {
                        target.releasePointerCapture(e.pointerId);
                      }
                    },
                    onclick: (e) => {
                      onclick(e, { data: rect?.data });
                    }
                  });
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              });
              $$renderer3.push(`<!--]-->`);
            } else {
              $$renderer3.push(`<!--[-1--><rect${attr("x", rect?.x)}${attr("y", rect?.y)}${attr("width", rect?.width)}${attr("height", rect?.height)}${attr_class(clsx(clsx$1("lc-tooltip-rect", debug() && "debug")), "svelte-fyew8s")}></rect>`);
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]--></g>`);
        };
        Svg($$renderer2, { center: ctx.radial, children: children2, $$slots: { default: true } });
      }
    } else if (["quadtree", "quadtree-x", "quadtree-y"].includes(mode) && debug()) {
      $$renderer2.push("<!--[2-->");
      Svg($$renderer2, {
        pointerEvents: false,
        ignoreTransform: mode === "quadtree" && !!ctx.isometricMatrix,
        children: ($$renderer3) => {
          ChartClipPath($$renderer3, {
            children: ($$renderer4) => {
              $$renderer4.push(`<g class="lc-tooltip-quadtree-g"><!--[-->`);
              const each_array_1 = ensure_array_like(quadtrees.values());
              for (let $$index_2 = 0, $$length = each_array_1.length; $$index_2 < $$length; $$index_2++) {
                let tree = each_array_1[$$index_2];
                $$renderer4.push(`<!--[-->`);
                const each_array_2 = ensure_array_like(quadtreeRects(tree, false));
                for (let $$index_1 = 0, $$length2 = each_array_2.length; $$index_1 < $$length2; $$index_1++) {
                  let rect = each_array_2[$$index_1];
                  $$renderer4.push(`<rect${attr("x", rect.x)}${attr("y", rect.y)}${attr("width", rect.width)}${attr("height", rect.height)}${attr_class(clsx(clsx$1("lc-tooltip-quadtree-rect", debug() && "debug")), "svelte-fyew8s")}></rect>`);
                }
                $$renderer4.push(`<!--]-->`);
              }
              $$renderer4.push(`<!--]--></g>`);
            },
            $$slots: { default: true }
          });
        },
        $$slots: { default: true }
      });
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div>`);
    bind_props($$props, { ref: refProp, state: stateProp });
  });
}
function TooltipItem($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      labelRef: labelRefProp = void 0,
      valueRef: valueRefProp = void 0,
      colorRef: colorRefProp = void 0,
      seriesKey,
      label: labelProp,
      value: valueProp,
      format: format2,
      valueAlign = "left",
      color: colorProp,
      classes = { root: "", label: "", value: "", color: "" },
      props = { root: {}, label: {}, value: {}, color: {} },
      class: className,
      children,
      onpointerenter,
      onpointerleave,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const ctx = getChartContext();
    const tooltipSeries = derived(() => seriesKey == null ? void 0 : ctx.tooltip.series.find((s) => s.key === seriesKey));
    const visible = derived(() => {
      if (seriesKey == null) return true;
      if (ctx.series.series.some((s) => s.key === seriesKey)) {
        return ctx.series.isVisible(seriesKey);
      }
      return ctx.series.selectedKeys.isEmpty() || ctx.series.selectedKeys.isSelected(seriesKey);
    });
    const label = derived(() => labelProp ?? tooltipSeries()?.label ?? seriesKey);
    const value2 = derived(() => valueProp !== void 0 ? valueProp : tooltipSeries()?.value);
    const color2 = derived(() => colorProp ?? tooltipSeries()?.color);
    if (visible()) {
      $$renderer2.push(`<!--[0--><div${attributes(
        {
          ...props.root,
          class: clsx(clsx$1("lc-tooltip-item-root", classes.root, className, props.root?.class)),
          "data-highlighted": seriesKey != null ? ctx.series.isHighlighted(seriesKey, true) : void 0,
          ...restProps
        },
        "svelte-y0eguu"
      )}><div${attributes(
        {
          ...props.label,
          class: clsx(clsx$1("lc-tooltip-item-label", "label", classes.label, props.label?.class))
        },
        "svelte-y0eguu"
      )}>`);
      if (color2()) {
        $$renderer2.push(`<!--[0--><div${attributes(
          {
            ...props.color,
            class: clsx(clsx$1("lc-tooltip-item-color", "color", classes.color, props.color?.class))
          },
          "svelte-y0eguu",
          void 0,
          { "--color": color2() }
        )}></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (typeof label() === "function") {
        $$renderer2.push("<!--[0-->");
        label()($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(label())}`);
      }
      $$renderer2.push(`<!--]--></div> <div${attributes(
        {
          ...props.value,
          class: clsx(clsx$1("lc-tooltip-item-value", "value", classes.value, props.value?.class)),
          "data-align": valueAlign
        },
        "svelte-y0eguu"
      )}>`);
      if (children) {
        $$renderer2.push("<!--[0-->");
        children($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(format2 ? format$1(value2(), asAny(format2)) : value2())}`);
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, {
      ref: refProp,
      labelRef: labelRefProp,
      valueRef: valueRefProp,
      colorRef: colorRefProp
    });
  });
}
function TooltipList($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(clsx$1("lc-tooltip-list", className)),
        ...restProps
      },
      "svelte-2vfu0l"
    )}>`);
    children?.($$renderer2);
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function Tooltip($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      anchor: anchorProp,
      classes = {},
      contained = "container",
      fadeDuration = 100,
      motion = "spring",
      pointerEvents = false,
      portal: portalProp = true,
      variant = "default",
      data: dataProp,
      facetAll = false,
      x: x2 = "pointer",
      xOffset: xOffsetProp,
      y: y2 = "pointer",
      yOffset: yOffsetProp,
      children,
      rootRef: rootRefProp = void 0,
      props = { root: {}, container: {}, content: {} },
      class: className
    } = $$props;
    const ctx = getChartContext();
    const tooltipData = derived(() => dataProp ?? ctx.tooltip.data);
    let tooltipWidth = null;
    const isPortaled = derived(() => typeof portalProp === "boolean" ? portalProp : portalProp?.enabled !== false);
    const positions = derived(() => {
      if (!tooltipData() || tooltipWidth === null) {
        return { x: null, y: null };
      }
    });
    const motionX = createMotion(null, () => positions().x, motion, {});
    const motionY = createMotion(null, () => positions().y, motion, {});
    if (
      // After the motions' own effects (declared first), so they read whether it was showing before
      facetAll && ctx.facet.enabled && dataProp === void 0
    ) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(ctx.facet.panels);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let panel = each_array[$$index];
        const row = panelDatum(ctx, panel, ctx.tooltip.data);
        if (row) {
          $$renderer2.push("<!--[0-->");
          Tooltip($$renderer2, {
            data: row,
            x: x2 === "pointer" ? "data" : x2,
            y: y2 === "pointer" ? "data" : y2,
            facetAll,
            anchor: anchorProp,
            xOffset: xOffsetProp,
            yOffset: yOffsetProp,
            classes,
            contained,
            fadeDuration,
            motion,
            pointerEvents,
            portal: portalProp,
            variant,
            props,
            class: className,
            children
          });
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    } else if (tooltipData() && !ctx.tooltip.suppressed) {
      $$renderer2.push(`<!--[1--><div${attributes(
        {
          ...props.root,
          class: clsx(clsx$1("lc-tooltip-root", classes.root, props.root?.class))
        },
        "svelte-12d56sx",
        {
          disablePointerEvents: pointerEvents === false,
          portaled: isPortaled()
        },
        {
          top: `${stringify(motionY.current)}px`,
          left: `${stringify(motionX.current)}px`
        }
      )}><div${attributes(
        {
          ...props.container,
          class: clsx(clsx$1("lc-tooltip-container", classes.container, props.container?.class, className)),
          "data-variant": variant
        },
        "svelte-12d56sx"
      )}>`);
      if (children) {
        $$renderer2.push(`<!--[0--><div${attributes(
          {
            ...props.content,
            class: clsx(clsx$1("lc-tooltip-content", classes.content))
          },
          "svelte-12d56sx"
        )}>`);
        children($$renderer2, { data: tooltipData() });
        $$renderer2.push(`<!----></div>`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { rootRef: rootRefProp });
  });
}
function getColorIfDefined(data) {
  if (!data || typeof data !== "object" || Array.isArray(data))
    return;
  if ("color" in data)
    return data.color;
  if ("fill" in data)
    return data.fill;
}
function ArcChart_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Chart: Chart2,
      Arc: Arc2,
      ArcLabel: ArcLabel2,
      Group: Group2,
      data = [],
      key = "key",
      label = "label",
      value: value2 = "value",
      range: range2 = [0, 360],
      c: cProp,
      innerRadius = 0,
      outerRadius = 0,
      cornerRadius = 0,
      padAngle = 0,
      placement = "center",
      maxValue,
      center: centerProp,
      series: seriesProp,
      legend = false,
      onArcClick = () => {
      },
      // TODO: Not usable with manual tooltip / arc path.  Use `onArcClick`?
      /** Event dispatched with current tooltip data */
      onTooltipClick = () => {
      },
      props = {},
      profile = false,
      tooltipContext = true,
      marks: marksProp,
      tooltip: tooltipProp,
      arc: arc2,
      labels = false,
      ref = void 0,
      context = void 0,
      trackCornerRadius,
      trackPadAngle,
      trackStartAngle,
      trackEndAngle,
      trackInnerRadius,
      trackOuterRadius,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const center = derived(() => centerProp ?? placement === "center");
    const labelsConfig = derived(() => labels === true ? {} : labels || null);
    const c = derived(() => cProp ?? key);
    const keyAccessor = derived(() => accessor(key));
    const labelAccessor = derived(() => accessor(label));
    const valueAccessor = derived(() => accessor(value2));
    const cAccessor = derived(() => accessor(c()));
    const _series = derived(() => seriesProp === void 0 ? [{ key: "default", value: value2 }] : seriesProp);
    const isDefaultSeries = derived(() => _series().length === 1 && _series()[0].key === "default");
    const series = derived(() => {
      if (!isDefaultSeries()) return _series();
      return chartDataArray(data).map((d) => {
        return {
          key: keyAccessor()(d),
          value: valueAccessor()(d),
          label: labelAccessor()(d),
          color: getColorIfDefined(d),
          maxValue,
          data: [d]
        };
      });
    });
    const chartData = derived(() => {
      const seriesData = series().flatMap((s) => s.data ?? []);
      return seriesData.length > 0 ? seriesData : chartDataArray(data);
    });
    const visibleData = derived(() => chartData().filter((d) => {
      const dataKey = keyAccessor()(d);
      const selectedKeys = context?.series.selectedKeys;
      return !selectedKeys || selectedKeys.isEmpty() || selectedKeys.isSelected(dataKey);
    }));
    const allSeriesColors = derived(() => series().map((s) => s.color).filter((c2) => c2 != null));
    const legendTickFormat = (tick) => {
      const item = chartData().find((d) => keyAccessor()(d) === tick);
      return item ? labelAccessor()(item) ?? tick : tick;
    };
    function getGroupProps() {
      if (!context) return {};
      return {
        x: placement === "left" ? context.height / 2 : placement === "right" ? context.width - context.height / 2 : void 0,
        center: ["left", "right"].includes(placement) ? "y" : void 0,
        ...props.group
      };
    }
    function getArcProps(s, i) {
      if (!context) return {};
      const d = s.data?.[0] || chartData()[0];
      const multiSeries = chartDataArray(data).length > 1 || series().length > 1;
      return {
        value: valueAccessor()(d),
        domain: [
          0,
          s.maxValue ?? maxValue ?? sum(chartData(), valueAccessor())
        ],
        range: range2,
        innerRadius,
        outerRadius: multiSeries && (outerRadius ?? 0) < 0 ? i * (outerRadius ?? 0) : outerRadius,
        cornerRadius,
        padAngle,
        trackCornerRadius,
        trackPadAngle,
        trackStartAngle,
        trackEndAngle,
        trackInnerRadius,
        trackOuterRadius: multiSeries && (trackOuterRadius ?? 0) < 0 ? i * (trackOuterRadius ?? 0) : trackOuterRadius,
        fill: s.color ?? context.cScale?.(context.c(d)),
        track: {
          fill: s.color ?? context.cScale?.(context.c(d)),
          fillOpacity: 0.1
        },
        opacity: context?.series.isHighlighted(keyAccessor()(d), true) ?? true ? 1 : 0.1,
        tooltip: true,
        data: d,
        onclick: (e) => {
          onArcClick(e, { data: d, series: s });
          onTooltipClick(e, { data: d });
        },
        ...props.arc,
        ...s.props,
        class: clsx$1(props.arc?.class, s.props?.class)
      };
    }
    if (profile) {
      console.time("ArcChart render");
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      {
        let marks = function($$renderer4, snippetProps) {
          if (typeof marksProp === "function") {
            $$renderer4.push("<!--[0-->");
            marksProp($$renderer4, snippetProps);
            $$renderer4.push(`<!---->`);
          } else {
            $$renderer4.push("<!--[-1-->");
            if (Group2) {
              $$renderer4.push("<!--[-->");
              Group2($$renderer4, spread_props([
                getGroupProps(),
                {
                  children: ($$renderer5) => {
                    $$renderer5.push(`<!--[-->`);
                    const each_array = ensure_array_like(series());
                    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                      let s = each_array[i];
                      if (typeof arc2 === "function") {
                        $$renderer5.push("<!--[0-->");
                        arc2($$renderer5, {
                          ...snippetProps,
                          label: labelAccessor(),
                          key: keyAccessor(),
                          value: valueAccessor(),
                          visibleData: visibleData(),
                          getGroupProps,
                          getArcProps,
                          seriesIndex: i,
                          props: getArcProps(s, i)
                        });
                        $$renderer5.push(`<!---->`);
                      } else if (labelsConfig()) {
                        $$renderer5.push("<!--[1-->");
                        const arcProps = getArcProps(s, i);
                        {
                          let children = function($$renderer6, {
                            centroid,
                            startAngle,
                            endAngle,
                            innerRadius: arcInnerRadius2,
                            outerRadius: arcOuterRadius2,
                            getArcTextProps
                          }) {
                            const { value: labelValue, ...labelRest } = labelsConfig();
                            if (ArcLabel2) {
                              $$renderer6.push("<!--[-->");
                              ArcLabel2($$renderer6, spread_props([
                                {
                                  centroid,
                                  startAngle,
                                  endAngle,
                                  innerRadius: arcInnerRadius2,
                                  outerRadius: arcOuterRadius2,
                                  getArcTextProps,
                                  value: accessor(labelValue ?? value2)(s.data?.[0] || chartData()[0])
                                },
                                labelRest
                              ]));
                              $$renderer6.push("<!--]-->");
                            } else {
                              $$renderer6.push("<!--[!-->");
                              $$renderer6.push("<!--]-->");
                            }
                          };
                          if (Arc2) {
                            $$renderer5.push("<!--[-->");
                            Arc2($$renderer5, spread_props([arcProps, { children, $$slots: { default: true } }]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        }
                      } else {
                        $$renderer5.push("<!--[-1-->");
                        if (Arc2) {
                          $$renderer5.push("<!--[-->");
                          Arc2($$renderer5, spread_props([getArcProps(s, i)]));
                          $$renderer5.push("<!--]-->");
                        } else {
                          $$renderer5.push("<!--[!-->");
                          $$renderer5.push("<!--]-->");
                        }
                      }
                      $$renderer5.push(`<!--]-->`);
                    }
                    $$renderer5.push(`<!--]-->`);
                  },
                  $$slots: { default: true }
                }
              ]));
              $$renderer4.push("<!--]-->");
            } else {
              $$renderer4.push("<!--[!-->");
              $$renderer4.push("<!--]-->");
            }
          }
          $$renderer4.push(`<!--]-->`);
        }, tooltip = function($$renderer4, snippetProps) {
          if (typeof tooltipProp === "function") {
            $$renderer4.push("<!--[0-->");
            tooltipProp($$renderer4, snippetProps);
            $$renderer4.push(`<!---->`);
          } else if (tooltipContext) {
            $$renderer4.push("<!--[1-->");
            {
              let children = function($$renderer5, { data: data2 }) {
                if (TooltipList) {
                  $$renderer5.push("<!--[-->");
                  TooltipList($$renderer5, spread_props([
                    props.tooltip?.list,
                    {
                      children: ($$renderer6) => {
                        if (TooltipItem) {
                          $$renderer6.push("<!--[-->");
                          TooltipItem($$renderer6, spread_props([
                            {
                              label: labelAccessor()(data2) || keyAccessor()(data2),
                              value: valueAccessor()(data2),
                              color: snippetProps.context.cScale?.(snippetProps.context.c(data2)),
                              format: format$1,
                              onpointerenter: () => {
                                if (snippetProps.context) snippetProps.context.series.highlightKey = keyAccessor()(data2);
                              },
                              onpointerleave: () => {
                                if (snippetProps.context) snippetProps.context.series.highlightKey = null;
                              }
                            },
                            props.tooltip?.item
                          ]));
                          $$renderer6.push("<!--]-->");
                        } else {
                          $$renderer6.push("<!--[!-->");
                          $$renderer6.push("<!--]-->");
                        }
                      },
                      $$slots: { default: true }
                    }
                  ]));
                  $$renderer5.push("<!--]-->");
                } else {
                  $$renderer5.push("<!--[!-->");
                  $$renderer5.push("<!--]-->");
                }
              };
              if (Tooltip) {
                $$renderer4.push("<!--[-->");
                Tooltip($$renderer4, spread_props([
                  { context: snippetProps.context },
                  props.tooltip?.root,
                  { children, $$slots: { default: true } }
                ]));
                $$renderer4.push("<!--]-->");
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push("<!--]-->");
              }
            }
          } else {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]-->`);
        };
        if (Chart2) {
          $$renderer3.push("<!--[-->");
          Chart2($$renderer3, spread_props([
            {
              data: visibleData(),
              x: value2,
              c: c(),
              cDomain: chartData().map(keyAccessor()),
              cRange: allSeriesColors().length > 0 ? allSeriesColors() : c() !== key ? chartData().map((d) => cAccessor()(d)) : [
                "var(--color-primary, currentColor)",
                "var(--color-secondary, currentColor)",
                "var(--color-info, currentColor)",
                "var(--color-success, currentColor)",
                "var(--color-warning, currentColor)",
                "var(--color-danger, currentColor)"
              ],
              padding: {
                bottom: legend === true || getObjectOrNull(legend)?.placement?.includes("bottom") ? 32 : 0
              },
              axis: false,
              grid: false
            },
            restProps,
            {
              tooltipContext: tooltipContext === false ? false : {
                onclick: onTooltipClick,
                ...props.tooltip?.context,
                ...typeof tooltipContext === "object" ? tooltipContext : null
              },
              series: series(),
              legend: typeof legend === "function" ? legend : legend ? {
                variant: "swatches",
                placement: "bottom",
                tickFormat: legendTickFormat,
                ...typeof legend === "object" ? legend : null
              } : false,
              props: {
                ...props,
                svg: { center: center(), ...props.svg },
                canvas: { center: center(), ...props.canvas }
              },
              get ref() {
                return ref;
              },
              set ref($$value) {
                ref = $$value;
                $$settled = false;
              },
              get context() {
                return context;
              },
              set context($$value) {
                context = $$value;
                $$settled = false;
              },
              marks,
              tooltip,
              $$slots: { marks: true, tooltip: true }
            }
          ]));
          $$renderer3.push("<!--]-->");
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push("<!--]-->");
        }
      }
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref, context });
  });
}
const [_getChartGroup, _setChartGroup, _hasChartGroup] = createContext();
function getChartGroup() {
  return _hasChartGroup() ? _getChartGroup() : void 0;
}
const [_getCanvasContext, _setCanvasContext, _hasCanvasContext] = createContext();
const defaultCanvasContext = {
  register: (_) => {
    return () => {
    };
  },
  invalidate: () => {
  }
};
function getCanvasContext() {
  return _hasCanvasContext() ? _getCanvasContext() : defaultCanvasContext;
}
function setCanvasContext(context) {
  return _setCanvasContext(context);
}
function filterObject(obj, comparisonObj = {}) {
  return Object.fromEntries(Object.entries(obj).filter(([key, value2]) => {
    return value2 !== void 0 && comparisonObj[key] === void 0;
  }));
}
const CAMERA_ANGLES = { rotate: -45, tilt: 60 };
class GeoState {
  // Props getter function - set in constructor
  _propsGetter;
  _dimensionsGetter;
  #props = derived(() => this._propsGetter());
  get props() {
    return this.#props();
  }
  set props($$value) {
    return this.#props($$value);
  }
  chartWidth = 100;
  chartHeight = 100;
  transformState = null;
  transformApply = { rotation: false, scale: true, translate: true };
  #projection = derived(() => this.#build(true));
  get projection() {
    return this.#projection();
  }
  set projection($$value) {
    return this.#projection($$value);
  }
  #untransformedProjection = derived(() => this.#build(false));
  get untransformedProjection() {
    return this.#untransformedProjection();
  }
  set untransformedProjection($$value) {
    return this.#untransformedProjection($$value);
  }
  #build(transformed) {
    if (!this.props.projection) return void 0;
    const transform = transformed && this.transformState?.mode === "projection";
    const _projection = this.props.projection();
    if (this.props.fitGeojson && "fitSize" in _projection) {
      _projection.fitSize(this.fitSizeRange, this.props.fitGeojson);
    }
    if ("scale" in _projection) {
      if (this.props.scale) {
        _projection.scale(this.props.scale);
      }
      if (transform && this.transformApply.scale) {
        _projection.scale(this.transformState.scale);
      }
    }
    if ("rotate" in _projection) {
      if (this.props.rotate) {
        _projection.rotate([
          this.props.rotate.yaw,
          this.props.rotate.pitch,
          this.props.rotate.roll
        ]);
      }
      if (transform && this.transformApply.rotation) {
        _projection.rotate([
          this.transformState.translate.x,
          // yaw
          this.transformState.translate.y,
          // pitch
          // Dragging turns yaw and pitch, leaving `rotate`'s roll as it was
          this.props.rotate?.roll ?? 0
        ]);
      }
    }
    if ("translate" in _projection) {
      if (this.props.translate) {
        _projection.translate(this.props.translate);
      } else if (!this.props.fitGeojson) {
        _projection.translate([
          (this._dimensionsGetter?.().width ?? this.chartWidth) / 2,
          (this._dimensionsGetter?.().height ?? this.chartHeight) / 2
        ]);
      }
      if (transform && this.transformApply.translate) {
        _projection.translate([
          this.transformState.translate.x,
          this.transformState.translate.y
        ]);
      }
    }
    if (this.props.center && "center" in _projection) {
      _projection.center(this.props.center);
    }
    if (this.props.reflectX) {
      _projection.reflectX(this.props.reflectX);
    }
    if (this.props.reflectY) {
      _projection.reflectY(this.props.reflectY);
    }
    if (this.props.clipAngle && "clipAngle" in _projection) {
      _projection.clipAngle(this.props.clipAngle);
    }
    if (this.props.clipExtent && "clipExtent" in _projection) {
      const clipExtent = this.props.clipExtent === true ? [[0, 0], this.fitSizeRange] : this.props.clipExtent;
      _projection.clipExtent(clipExtent);
    }
    return _projection;
  }
  constructor(propsGetter, dimensionsGetter) {
    this._propsGetter = propsGetter;
    this._dimensionsGetter = dimensionsGetter;
  }
  #fitSizeRange = derived(() => this.props.fixedAspectRatio ? [100, 100 / this.props.fixedAspectRatio] : [
    this._dimensionsGetter?.().width ?? this.chartWidth,
    this._dimensionsGetter?.().height ?? this.chartHeight
  ]);
  get fitSizeRange() {
    return this.#fitSizeRange();
  }
  set fitSizeRange($$value) {
    return this.#fitSizeRange($$value);
  }
}
function facetKey(fx, fy) {
  return JSON.stringify([fx ?? null, fy ?? null]);
}
class FacetState {
  // Assigned in the constructor; the `$derived` below is lazy so it never reads it early
  #getCtx;
  #ctx = derived(() => this.#getCtx());
  constructor(getCtx) {
    this.#getCtx = getCtx;
  }
  #x = derived(() => makeAccessor(this.#ctx().props.fx));
  get x() {
    return this.#x();
  }
  set x($$value) {
    return this.#x($$value);
  }
  #y = derived(() => makeAccessor(this.#ctx().props.fy));
  get y() {
    return this.#y();
  }
  set y($$value) {
    return this.#y($$value);
  }
  #xDomain = derived(() => facetDomain(chartDataArray(this.#ctx().data), this.x, this.#ctx().props.fxDomain));
  get xDomain() {
    return this.#xDomain();
  }
  set xDomain($$value) {
    return this.#xDomain($$value);
  }
  #yDomain = derived(() => facetDomain(chartDataArray(this.#ctx().data), this.y, this.#ctx().props.fyDomain));
  get yDomain() {
    return this.#yDomain();
  }
  set yDomain($$value) {
    return this.#yDomain($$value);
  }
  #enabled = derived(() => this.xDomain.length > 0 || this.yDomain.length > 0);
  get enabled() {
    return this.#enabled();
  }
  set enabled($$value) {
    return this.#enabled($$value);
  }
  tooltipLabel(data) {
    const option = this.#ctx().props.facet?.tooltip ?? true;
    if (option === false) return void 0;
    if (typeof option === "function") return option(data) ?? void 0;
    const parts = [this.x?.(data), this.y?.(data)].filter((v) => v != null);
    if (!parts.length) return void 0;
    return parts.length === 1 ? parts[0] : parts.join(" · ");
  }
  #xScale = derived(() => facetScale(this.xDomain, this.#ctx().plot.width, this.#ctx().props.facet?.paddingX ?? this.#ctx().props.facet?.padding ?? 0.1));
  get xScale() {
    return this.#xScale();
  }
  set xScale($$value) {
    return this.#xScale($$value);
  }
  #yScale = derived(() => facetScale(this.yDomain, this.#ctx().plot.height, this.#ctx().props.facet?.paddingY ?? this.#ctx().props.facet?.padding ?? 0.1));
  get yScale() {
    return this.#yScale();
  }
  set yScale($$value) {
    return this.#yScale($$value);
  }
  #width = derived(() => this.xScale ? this.xScale.bandwidth() : this.#ctx().plot.width);
  get width() {
    return this.#width();
  }
  set width($$value) {
    return this.#width($$value);
  }
  #height = derived(() => this.yScale ? this.yScale.bandwidth() : this.#ctx().plot.height);
  get height() {
    return this.#height();
  }
  set height($$value) {
    return this.#height($$value);
  }
  #panels = derived(() => {
    const columns = this.xDomain.length ? this.xDomain : [void 0];
    const rows = this.yDomain.length ? this.yDomain : [void 0];
    const allRows = chartDataArray(this.#ctx().data);
    const byKey = /* @__PURE__ */ new Map();
    if (this.enabled) {
      for (const d of allRows) {
        const key = facetKey(this.x ? this.x(d) : void 0, this.y ? this.y(d) : void 0);
        const bucket = byKey.get(key);
        if (bucket) bucket.push(d);
        else byKey.set(key, [d]);
      }
    }
    const out = [];
    for (let column = 0; column < columns.length; column++) {
      for (let row = 0; row < rows.length; row++) {
        const fx = columns[column];
        const fy = rows[row];
        const key = facetKey(fx, fy);
        const data = this.enabled ? byKey.get(key) ?? [] : allRows;
        out.push({
          key,
          fx,
          fy,
          column,
          row,
          x: this.xScale?.(fx) ?? 0,
          y: this.yScale?.(fy) ?? 0,
          width: this.width,
          height: this.height,
          data,
          empty: data.length === 0,
          left: column === 0,
          right: column === columns.length - 1,
          top: row === 0,
          bottom: row === rows.length - 1,
          // Keyed rather than a scan of `data`, so this stays O(1) as the grid and the data grow
          has: (r) => !this.enabled || facetKey(this.x?.(r), this.y?.(r)) === key
        });
      }
    }
    return out;
  });
  get panels() {
    return this.#panels();
  }
  set panels($$value) {
    return this.#panels($$value);
  }
  panelAt(x2, y2) {
    return this.panels.find((panel) => x2 >= panel.x && x2 <= panel.x + panel.width && y2 >= panel.y && y2 <= panel.y + panel.height);
  }
}
function facetScale(domain, size, padding) {
  if (domain.length === 0) return null;
  return band().domain(domain).range([0, size]).paddingInner(domain.length > 1 ? padding : 0).paddingOuter(0);
}
function facetDomain(rows, accessor2, explicit) {
  if (explicit) return [...explicit];
  if (!accessor2) return [];
  return unique(rows.map(accessor2));
}
const pi$1 = Math.PI, tau$1 = 2 * pi$1, epsilon$1 = 1e-6, tauEpsilon = tau$1 - epsilon$1;
function append(strings) {
  this._ += strings[0];
  for (let i = 1, n = strings.length; i < n; ++i) {
    this._ += arguments[i] + strings[i];
  }
}
function appendRound(digits) {
  let d = Math.floor(digits);
  if (!(d >= 0)) throw new Error(`invalid digits: ${digits}`);
  if (d > 15) return append;
  const k = 10 ** d;
  return function(strings) {
    this._ += strings[0];
    for (let i = 1, n = strings.length; i < n; ++i) {
      this._ += Math.round(arguments[i] * k) / k + strings[i];
    }
  };
}
function equal(x0, y0, x1, y1) {
  return x0 === x1 && y0 === y1;
}
function equalRound(digits) {
  const d = Math.floor(digits);
  if (!(d <= 15)) return equal;
  const k = 10 ** d;
  const r = function(value2) {
    return Math.round(value2 * k);
  };
  return function(x0, y0, x1, y1) {
    return r(x0) === r(x1) && r(y0) === r(y1);
  };
}
class Path {
  constructor(digits) {
    this._x0 = this._y0 = // start of current subpath
    this._x1 = this._y1 = null;
    this._ = "";
    this._append = digits == null ? append : appendRound(digits);
    this._equal = digits == null ? equal : equalRound(digits);
  }
  moveTo(x2, y2) {
    this._append`M${this._x0 = this._x1 = +x2},${this._y0 = this._y1 = +y2}`;
  }
  closePath() {
    if (this._x1 !== null) {
      this._x1 = this._x0, this._y1 = this._y0;
      this._append`Z`;
    }
  }
  lineTo(x2, y2) {
    this._append`L${this._x1 = +x2},${this._y1 = +y2}`;
  }
  quadraticCurveTo(x1, y1, x2, y2) {
    this._append`Q${+x1},${+y1},${this._x1 = +x2},${this._y1 = +y2}`;
  }
  bezierCurveTo(x1, y1, x2, y2, x3, y3) {
    this._append`C${+x1},${+y1},${+x2},${+y2},${this._x1 = +x3},${this._y1 = +y3}`;
  }
  arcTo(x1, y1, x2, y2, r) {
    x1 = +x1, y1 = +y1, x2 = +x2, y2 = +y2, r = +r;
    if (r < 0) throw new Error(`negative radius: ${r}`);
    let x0 = this._x1, y0 = this._y1, x21 = x2 - x1, y21 = y2 - y1, x01 = x0 - x1, y01 = y0 - y1, l01_2 = x01 * x01 + y01 * y01;
    if (this._x1 === null) {
      this._append`M${this._x1 = x1},${this._y1 = y1}`;
    } else if (!(l01_2 > epsilon$1)) ;
    else if (!(Math.abs(y01 * x21 - y21 * x01) > epsilon$1) || !r) {
      this._append`L${this._x1 = x1},${this._y1 = y1}`;
    } else {
      let x20 = x2 - x0, y20 = y2 - y0, l21_2 = x21 * x21 + y21 * y21, l20_2 = x20 * x20 + y20 * y20, l21 = Math.sqrt(l21_2), l01 = Math.sqrt(l01_2), l = r * Math.tan((pi$1 - Math.acos((l21_2 + l01_2 - l20_2) / (2 * l21 * l01))) / 2), t01 = l / l01, t21 = l / l21;
      if (Math.abs(t01 - 1) > epsilon$1) {
        this._append`L${x1 + t01 * x01},${y1 + t01 * y01}`;
      }
      this._append`A${r},${r},0,0,${+(y01 * x20 > x01 * y20)},${this._x1 = x1 + t21 * x21},${this._y1 = y1 + t21 * y21}`;
    }
  }
  arc(x2, y2, r, a0, a1, ccw) {
    x2 = +x2, y2 = +y2, r = +r, ccw = !!ccw;
    if (r < 0) throw new Error(`negative radius: ${r}`);
    let dx = r * Math.cos(a0), dy = r * Math.sin(a0), x0 = x2 + dx, y0 = y2 + dy, cw = 1 ^ ccw, da = ccw ? a0 - a1 : a1 - a0;
    if (this._x1 === null) {
      this._append`M${x0},${y0}`;
    } else if (Math.abs(this._x1 - x0) > epsilon$1 || Math.abs(this._y1 - y0) > epsilon$1) {
      this._append`L${x0},${y0}`;
    }
    if (!r) return;
    if (da < 0) da = da % tau$1 + tau$1;
    if (da > tauEpsilon) {
      this._append`A${r},${r},0,1,${cw},${x2 - dx},${y2 - dy}A${r},${r},0,1,${cw},${this._x1 = x0},${this._y1 = y0}`;
    } else if (da > epsilon$1) {
      const x1 = x2 + r * Math.cos(a1);
      const y1 = y2 + r * Math.sin(a1);
      if (da >= pi$1 && this._equal(x0, y0, x1, y1)) {
        da /= 2;
        let a00 = a0 + da;
        this._append`A${r},${r},0,${+(da >= pi$1)},${cw},${x2 + r * Math.cos(a00)},${y2 + r * Math.sin(a00)}`;
      }
      this._append`A${r},${r},0,${+(da >= pi$1)},${cw},${this._x1 = x1},${this._y1 = y1}`;
    }
  }
  rect(x2, y2, w, h) {
    this._append`M${this._x0 = this._x1 = +x2},${this._y0 = this._y1 = +y2}h${w = +w}v${+h}h${-w}Z`;
  }
  toString() {
    return this._;
  }
}
function path() {
  return new Path();
}
path.prototype = Path.prototype;
function constant(x2) {
  return function constant2() {
    return x2;
  };
}
const abs = Math.abs;
const atan2 = Math.atan2;
const cos = Math.cos;
const max = Math.max;
const min = Math.min;
const sin = Math.sin;
const sqrt = Math.sqrt;
const epsilon = 1e-12;
const pi = Math.PI;
const halfPi = pi / 2;
const tau = 2 * pi;
function acos(x2) {
  return x2 > 1 ? 0 : x2 < -1 ? pi : Math.acos(x2);
}
function asin(x2) {
  return x2 >= 1 ? halfPi : x2 <= -1 ? -halfPi : Math.asin(x2);
}
function withPath(shape) {
  let digits = 3;
  shape.digits = function(_) {
    if (!arguments.length) return digits;
    if (_ == null) {
      digits = null;
    } else {
      const d = Math.floor(_);
      if (!(d >= 0)) throw new RangeError(`invalid digits: ${_}`);
      digits = d;
    }
    return shape;
  };
  return () => new Path(digits);
}
function arcInnerRadius(d) {
  return d.innerRadius;
}
function arcOuterRadius(d) {
  return d.outerRadius;
}
function arcStartAngle(d) {
  return d.startAngle;
}
function arcEndAngle(d) {
  return d.endAngle;
}
function arcPadAngle(d) {
  return d && d.padAngle;
}
function intersect(x0, y0, x1, y1, x2, y2, x3, y3) {
  var x10 = x1 - x0, y10 = y1 - y0, x32 = x3 - x2, y32 = y3 - y2, t = y32 * x10 - x32 * y10;
  if (t * t < epsilon) return;
  t = (x32 * (y0 - y2) - y32 * (x0 - x2)) / t;
  return [x0 + t * x10, y0 + t * y10];
}
function cornerTangents(x0, y0, x1, y1, r1, rc, cw) {
  var x01 = x0 - x1, y01 = y0 - y1, lo = (cw ? rc : -rc) / sqrt(x01 * x01 + y01 * y01), ox = lo * y01, oy = -lo * x01, x11 = x0 + ox, y11 = y0 + oy, x10 = x1 + ox, y10 = y1 + oy, x00 = (x11 + x10) / 2, y00 = (y11 + y10) / 2, dx = x10 - x11, dy = y10 - y11, d2 = dx * dx + dy * dy, r = r1 - rc, D2 = x11 * y10 - x10 * y11, d = (dy < 0 ? -1 : 1) * sqrt(max(0, r * r * d2 - D2 * D2)), cx0 = (D2 * dy - dx * d) / d2, cy0 = (-D2 * dx - dy * d) / d2, cx1 = (D2 * dy + dx * d) / d2, cy1 = (-D2 * dx + dy * d) / d2, dx0 = cx0 - x00, dy0 = cy0 - y00, dx1 = cx1 - x00, dy1 = cy1 - y00;
  if (dx0 * dx0 + dy0 * dy0 > dx1 * dx1 + dy1 * dy1) cx0 = cx1, cy0 = cy1;
  return {
    cx: cx0,
    cy: cy0,
    x01: -ox,
    y01: -oy,
    x11: cx0 * (r1 / r - 1),
    y11: cy0 * (r1 / r - 1)
  };
}
function arc() {
  var innerRadius = arcInnerRadius, outerRadius = arcOuterRadius, cornerRadius = constant(0), padRadius = null, startAngle = arcStartAngle, endAngle = arcEndAngle, padAngle = arcPadAngle, context = null, path2 = withPath(arc2);
  function arc2() {
    var buffer, r, r0 = +innerRadius.apply(this, arguments), r1 = +outerRadius.apply(this, arguments), a0 = startAngle.apply(this, arguments) - halfPi, a1 = endAngle.apply(this, arguments) - halfPi, da = abs(a1 - a0), cw = a1 > a0;
    if (!context) context = buffer = path2();
    if (r1 < r0) r = r1, r1 = r0, r0 = r;
    if (!(r1 > epsilon)) context.moveTo(0, 0);
    else if (da > tau - epsilon) {
      context.moveTo(r1 * cos(a0), r1 * sin(a0));
      context.arc(0, 0, r1, a0, a1, !cw);
      if (r0 > epsilon) {
        context.moveTo(r0 * cos(a1), r0 * sin(a1));
        context.arc(0, 0, r0, a1, a0, cw);
      }
    } else {
      var a01 = a0, a11 = a1, a00 = a0, a10 = a1, da0 = da, da1 = da, ap = padAngle.apply(this, arguments) / 2, rp = ap > epsilon && (padRadius ? +padRadius.apply(this, arguments) : sqrt(r0 * r0 + r1 * r1)), rc = min(abs(r1 - r0) / 2, +cornerRadius.apply(this, arguments)), rc0 = rc, rc1 = rc, t02, t12;
      if (rp > epsilon) {
        var p0 = asin(rp / r0 * sin(ap)), p1 = asin(rp / r1 * sin(ap));
        if ((da0 -= p0 * 2) > epsilon) p0 *= cw ? 1 : -1, a00 += p0, a10 -= p0;
        else da0 = 0, a00 = a10 = (a0 + a1) / 2;
        if ((da1 -= p1 * 2) > epsilon) p1 *= cw ? 1 : -1, a01 += p1, a11 -= p1;
        else da1 = 0, a01 = a11 = (a0 + a1) / 2;
      }
      var x01 = r1 * cos(a01), y01 = r1 * sin(a01), x10 = r0 * cos(a10), y10 = r0 * sin(a10);
      if (rc > epsilon) {
        var x11 = r1 * cos(a11), y11 = r1 * sin(a11), x00 = r0 * cos(a00), y00 = r0 * sin(a00), oc;
        if (da < pi) {
          if (oc = intersect(x01, y01, x00, y00, x11, y11, x10, y10)) {
            var ax = x01 - oc[0], ay = y01 - oc[1], bx = x11 - oc[0], by = y11 - oc[1], kc = 1 / sin(acos((ax * bx + ay * by) / (sqrt(ax * ax + ay * ay) * sqrt(bx * bx + by * by))) / 2), lc = sqrt(oc[0] * oc[0] + oc[1] * oc[1]);
            rc0 = min(rc, (r0 - lc) / (kc - 1));
            rc1 = min(rc, (r1 - lc) / (kc + 1));
          } else {
            rc0 = rc1 = 0;
          }
        }
      }
      if (!(da1 > epsilon)) context.moveTo(x01, y01);
      else if (rc1 > epsilon) {
        t02 = cornerTangents(x00, y00, x01, y01, r1, rc1, cw);
        t12 = cornerTangents(x11, y11, x10, y10, r1, rc1, cw);
        context.moveTo(t02.cx + t02.x01, t02.cy + t02.y01);
        if (rc1 < rc) context.arc(t02.cx, t02.cy, rc1, atan2(t02.y01, t02.x01), atan2(t12.y01, t12.x01), !cw);
        else {
          context.arc(t02.cx, t02.cy, rc1, atan2(t02.y01, t02.x01), atan2(t02.y11, t02.x11), !cw);
          context.arc(0, 0, r1, atan2(t02.cy + t02.y11, t02.cx + t02.x11), atan2(t12.cy + t12.y11, t12.cx + t12.x11), !cw);
          context.arc(t12.cx, t12.cy, rc1, atan2(t12.y11, t12.x11), atan2(t12.y01, t12.x01), !cw);
        }
      } else context.moveTo(x01, y01), context.arc(0, 0, r1, a01, a11, !cw);
      if (!(r0 > epsilon) || !(da0 > epsilon)) context.lineTo(x10, y10);
      else if (rc0 > epsilon) {
        t02 = cornerTangents(x10, y10, x11, y11, r0, -rc0, cw);
        t12 = cornerTangents(x01, y01, x00, y00, r0, -rc0, cw);
        context.lineTo(t02.cx + t02.x01, t02.cy + t02.y01);
        if (rc0 < rc) context.arc(t02.cx, t02.cy, rc0, atan2(t02.y01, t02.x01), atan2(t12.y01, t12.x01), !cw);
        else {
          context.arc(t02.cx, t02.cy, rc0, atan2(t02.y01, t02.x01), atan2(t02.y11, t02.x11), !cw);
          context.arc(0, 0, r0, atan2(t02.cy + t02.y11, t02.cx + t02.x11), atan2(t12.cy + t12.y11, t12.cx + t12.x11), cw);
          context.arc(t12.cx, t12.cy, rc0, atan2(t12.y11, t12.x11), atan2(t12.y01, t12.x01), !cw);
        }
      } else context.arc(0, 0, r0, a10, a00, cw);
    }
    context.closePath();
    if (buffer) return context = null, buffer + "" || null;
  }
  arc2.centroid = function() {
    var r = (+innerRadius.apply(this, arguments) + +outerRadius.apply(this, arguments)) / 2, a = (+startAngle.apply(this, arguments) + +endAngle.apply(this, arguments)) / 2 - pi / 2;
    return [cos(a) * r, sin(a) * r];
  };
  arc2.innerRadius = function(_) {
    return arguments.length ? (innerRadius = typeof _ === "function" ? _ : constant(+_), arc2) : innerRadius;
  };
  arc2.outerRadius = function(_) {
    return arguments.length ? (outerRadius = typeof _ === "function" ? _ : constant(+_), arc2) : outerRadius;
  };
  arc2.cornerRadius = function(_) {
    return arguments.length ? (cornerRadius = typeof _ === "function" ? _ : constant(+_), arc2) : cornerRadius;
  };
  arc2.padRadius = function(_) {
    return arguments.length ? (padRadius = _ == null ? null : typeof _ === "function" ? _ : constant(+_), arc2) : padRadius;
  };
  arc2.startAngle = function(_) {
    return arguments.length ? (startAngle = typeof _ === "function" ? _ : constant(+_), arc2) : startAngle;
  };
  arc2.endAngle = function(_) {
    return arguments.length ? (endAngle = typeof _ === "function" ? _ : constant(+_), arc2) : endAngle;
  };
  arc2.padAngle = function(_) {
    return arguments.length ? (padAngle = typeof _ === "function" ? _ : constant(+_), arc2) : padAngle;
  };
  arc2.context = function(_) {
    return arguments.length ? (context = _ == null ? null : _, arc2) : context;
  };
  return arc2;
}
var slice = Array.prototype.slice;
function array(x2) {
  return typeof x2 === "object" && "length" in x2 ? x2 : Array.from(x2);
}
function Linear(context) {
  this._context = context;
}
Linear.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
      // falls through
      default:
        this._context.lineTo(x2, y2);
        break;
    }
  }
};
function curveLinear(context) {
  return new Linear(context);
}
function x(p) {
  return p[0];
}
function y(p) {
  return p[1];
}
function line(x$1, y$1) {
  var defined = constant(true), context = null, curve = curveLinear, output = null, path2 = withPath(line2);
  x$1 = typeof x$1 === "function" ? x$1 : x$1 === void 0 ? x : constant(x$1);
  y$1 = typeof y$1 === "function" ? y$1 : y$1 === void 0 ? y : constant(y$1);
  function line2(data) {
    var i, n = (data = array(data)).length, d, defined0 = false, buffer;
    if (context == null) output = curve(buffer = path2());
    for (i = 0; i <= n; ++i) {
      if (!(i < n && defined(d = data[i], i, data)) === defined0) {
        if (defined0 = !defined0) output.lineStart();
        else output.lineEnd();
      }
      if (defined0) output.point(+x$1(d, i, data), +y$1(d, i, data));
    }
    if (buffer) return output = null, buffer + "" || null;
  }
  line2.x = function(_) {
    return arguments.length ? (x$1 = typeof _ === "function" ? _ : constant(+_), line2) : x$1;
  };
  line2.y = function(_) {
    return arguments.length ? (y$1 = typeof _ === "function" ? _ : constant(+_), line2) : y$1;
  };
  line2.defined = function(_) {
    return arguments.length ? (defined = typeof _ === "function" ? _ : constant(!!_), line2) : defined;
  };
  line2.curve = function(_) {
    return arguments.length ? (curve = _, context != null && (output = curve(context)), line2) : curve;
  };
  line2.context = function(_) {
    return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), line2) : context;
  };
  return line2;
}
var curveRadialLinear = curveRadial(curveLinear);
function Radial(curve) {
  this._curve = curve;
}
Radial.prototype = {
  areaStart: function() {
    this._curve.areaStart();
  },
  areaEnd: function() {
    this._curve.areaEnd();
  },
  lineStart: function() {
    this._curve.lineStart();
  },
  lineEnd: function() {
    this._curve.lineEnd();
  },
  point: function(a, r) {
    this._curve.point(r * Math.sin(a), r * -Math.cos(a));
  }
};
function curveRadial(curve) {
  function radial(context) {
    return new Radial(curve(context));
  }
  radial._curve = curve;
  return radial;
}
function lineRadial(l) {
  var c = l.curve;
  l.angle = l.x, delete l.x;
  l.radius = l.y, delete l.y;
  l.curve = function(_) {
    return arguments.length ? c(curveRadial(_)) : c()._curve;
  };
  return l;
}
function lineRadial_default() {
  return lineRadial(line().curve(curveRadialLinear));
}
function pointRadial(x2, y2) {
  return [(y2 = +y2) * Math.cos(x2 -= Math.PI / 2), y2 * Math.sin(x2)];
}
class Bump {
  constructor(context, x2) {
    this._context = context;
    this._x = x2;
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  }
  point(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0: {
        this._point = 1;
        if (this._line) this._context.lineTo(x2, y2);
        else this._context.moveTo(x2, y2);
        break;
      }
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._x) this._context.bezierCurveTo(this._x0 = (this._x0 + x2) / 2, this._y0, this._x0, y2, x2, y2);
        else this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + y2) / 2, x2, this._y0, x2, y2);
        break;
      }
    }
    this._x0 = x2, this._y0 = y2;
  }
}
class BumpRadial {
  constructor(context) {
    this._context = context;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
  }
  point(x2, y2) {
    x2 = +x2, y2 = +y2;
    if (this._point === 0) {
      this._point = 1;
    } else {
      const p0 = pointRadial(this._x0, this._y0);
      const p1 = pointRadial(this._x0, this._y0 = (this._y0 + y2) / 2);
      const p2 = pointRadial(x2, this._y0);
      const p3 = pointRadial(x2, y2);
      this._context.moveTo(...p0);
      this._context.bezierCurveTo(...p1, ...p2, ...p3);
    }
    this._x0 = x2, this._y0 = y2;
  }
}
function bumpX(context) {
  return new Bump(context, true);
}
function bumpY(context) {
  return new Bump(context, false);
}
function bumpRadial(context) {
  return new BumpRadial(context);
}
function linkSource(d) {
  return d.source;
}
function linkTarget(d) {
  return d.target;
}
function link(curve) {
  let source = linkSource, target = linkTarget, x$1 = x, y$1 = y, context = null, output = null, path2 = withPath(link2);
  function link2() {
    let buffer;
    const argv = slice.call(arguments);
    const s = source.apply(this, argv);
    const t = target.apply(this, argv);
    if (context == null) output = curve(buffer = path2());
    output.lineStart();
    argv[0] = s, output.point(+x$1.apply(this, argv), +y$1.apply(this, argv));
    argv[0] = t, output.point(+x$1.apply(this, argv), +y$1.apply(this, argv));
    output.lineEnd();
    if (buffer) return output = null, buffer + "" || null;
  }
  link2.source = function(_) {
    return arguments.length ? (source = _, link2) : source;
  };
  link2.target = function(_) {
    return arguments.length ? (target = _, link2) : target;
  };
  link2.x = function(_) {
    return arguments.length ? (x$1 = typeof _ === "function" ? _ : constant(+_), link2) : x$1;
  };
  link2.y = function(_) {
    return arguments.length ? (y$1 = typeof _ === "function" ? _ : constant(+_), link2) : y$1;
  };
  link2.context = function(_) {
    return arguments.length ? (_ == null ? context = output = null : output = curve(context = _), link2) : context;
  };
  return link2;
}
function linkRadial() {
  const l = link(bumpRadial);
  l.angle = l.x, delete l.x;
  l.radius = l.y, delete l.y;
  return l;
}
function noop() {
}
function point$3(that, x2, y2) {
  that._context.bezierCurveTo(
    (2 * that._x0 + that._x1) / 3,
    (2 * that._y0 + that._y1) / 3,
    (that._x0 + 2 * that._x1) / 3,
    (that._y0 + 2 * that._y1) / 3,
    (that._x0 + 4 * that._x1 + x2) / 6,
    (that._y0 + 4 * that._y1 + y2) / 6
  );
}
function Basis(context) {
  this._context = context;
}
Basis.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 3:
        point$3(this, this._x1, this._y1);
      // falls through
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
      // falls through
      default:
        point$3(this, x2, y2);
        break;
    }
    this._x0 = this._x1, this._x1 = x2;
    this._y0 = this._y1, this._y1 = y2;
  }
};
function Bundle(context, beta) {
  this._basis = new Basis(context);
  this._beta = beta;
}
Bundle.prototype = {
  lineStart: function() {
    this._x = [];
    this._y = [];
    this._basis.lineStart();
  },
  lineEnd: function() {
    var x2 = this._x, y2 = this._y, j = x2.length - 1;
    if (j > 0) {
      var x0 = x2[0], y0 = y2[0], dx = x2[j] - x0, dy = y2[j] - y0, i = -1, t;
      while (++i <= j) {
        t = i / j;
        this._basis.point(
          this._beta * x2[i] + (1 - this._beta) * (x0 + t * dx),
          this._beta * y2[i] + (1 - this._beta) * (y0 + t * dy)
        );
      }
    }
    this._x = this._y = null;
    this._basis.lineEnd();
  },
  point: function(x2, y2) {
    this._x.push(+x2);
    this._y.push(+y2);
  }
};
(function custom(beta) {
  function bundle(context) {
    return beta === 1 ? new Basis(context) : new Bundle(context, beta);
  }
  bundle.beta = function(beta2) {
    return custom(+beta2);
  };
  return bundle;
})(0.85);
function point$2(that, x2, y2) {
  that._context.bezierCurveTo(
    that._x1 + that._k * (that._x2 - that._x0),
    that._y1 + that._k * (that._y2 - that._y0),
    that._x2 + that._k * (that._x1 - x2),
    that._y2 + that._k * (that._y1 - y2),
    that._x2,
    that._y2
  );
}
function Cardinal(context, tension) {
  this._context = context;
  this._k = (1 - tension) / 6;
}
Cardinal.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        point$2(this, this._x1, this._y1);
        break;
    }
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
        this._x1 = x2, this._y1 = y2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        point$2(this, x2, y2);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom2(tension) {
  function cardinal(context) {
    return new Cardinal(context, tension);
  }
  cardinal.tension = function(tension2) {
    return custom2(+tension2);
  };
  return cardinal;
})(0);
function CardinalClosed(context, tension) {
  this._context = context;
  this._k = (1 - tension) / 6;
}
CardinalClosed.prototype = {
  areaStart: noop,
  areaEnd: noop,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3);
        this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3);
        this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3);
        this.point(this._x4, this._y4);
        this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._x3 = x2, this._y3 = y2;
        break;
      case 1:
        this._point = 2;
        this._context.moveTo(this._x4 = x2, this._y4 = y2);
        break;
      case 2:
        this._point = 3;
        this._x5 = x2, this._y5 = y2;
        break;
      default:
        point$2(this, x2, y2);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom3(tension) {
  function cardinal(context) {
    return new CardinalClosed(context, tension);
  }
  cardinal.tension = function(tension2) {
    return custom3(+tension2);
  };
  return cardinal;
})(0);
function CardinalOpen(context, tension) {
  this._context = context;
  this._k = (1 - tension) / 6;
}
CardinalOpen.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        point$2(this, x2, y2);
        break;
    }
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom4(tension) {
  function cardinal(context) {
    return new CardinalOpen(context, tension);
  }
  cardinal.tension = function(tension2) {
    return custom4(+tension2);
  };
  return cardinal;
})(0);
function point$1(that, x2, y2) {
  var x1 = that._x1, y1 = that._y1, x22 = that._x2, y22 = that._y2;
  if (that._l01_a > epsilon) {
    var a = 2 * that._l01_2a + 3 * that._l01_a * that._l12_a + that._l12_2a, n = 3 * that._l01_a * (that._l01_a + that._l12_a);
    x1 = (x1 * a - that._x0 * that._l12_2a + that._x2 * that._l01_2a) / n;
    y1 = (y1 * a - that._y0 * that._l12_2a + that._y2 * that._l01_2a) / n;
  }
  if (that._l23_a > epsilon) {
    var b = 2 * that._l23_2a + 3 * that._l23_a * that._l12_a + that._l12_2a, m = 3 * that._l23_a * (that._l23_a + that._l12_a);
    x22 = (x22 * b + that._x1 * that._l23_2a - x2 * that._l12_2a) / m;
    y22 = (y22 * b + that._y1 * that._l23_2a - y2 * that._l12_2a) / m;
  }
  that._context.bezierCurveTo(x1, y1, x22, y22, that._x2, that._y2);
}
function CatmullRom(context, alpha) {
  this._context = context;
  this._alpha = alpha;
}
CatmullRom.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
    this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x2, this._y2);
        break;
      case 3:
        this.point(this._x2, this._y2);
        break;
    }
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    if (this._point) {
      var x23 = this._x2 - x2, y23 = this._y2 - y2;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
      // falls through
      default:
        point$1(this, x2, y2);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a;
    this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom5(alpha) {
  function catmullRom(context) {
    return alpha ? new CatmullRom(context, alpha) : new Cardinal(context, 0);
  }
  catmullRom.alpha = function(alpha2) {
    return custom5(+alpha2);
  };
  return catmullRom;
})(0.5);
function CatmullRomClosed(context, alpha) {
  this._context = context;
  this._alpha = alpha;
}
CatmullRomClosed.prototype = {
  areaStart: noop,
  areaEnd: noop,
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN;
    this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 1: {
        this._context.moveTo(this._x3, this._y3);
        this._context.closePath();
        break;
      }
      case 2: {
        this._context.lineTo(this._x3, this._y3);
        this._context.closePath();
        break;
      }
      case 3: {
        this.point(this._x3, this._y3);
        this.point(this._x4, this._y4);
        this.point(this._x5, this._y5);
        break;
      }
    }
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    if (this._point) {
      var x23 = this._x2 - x2, y23 = this._y2 - y2;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        this._x3 = x2, this._y3 = y2;
        break;
      case 1:
        this._point = 2;
        this._context.moveTo(this._x4 = x2, this._y4 = y2);
        break;
      case 2:
        this._point = 3;
        this._x5 = x2, this._y5 = y2;
        break;
      default:
        point$1(this, x2, y2);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a;
    this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom6(alpha) {
  function catmullRom(context) {
    return alpha ? new CatmullRomClosed(context, alpha) : new CardinalClosed(context, 0);
  }
  catmullRom.alpha = function(alpha2) {
    return custom6(+alpha2);
  };
  return catmullRom;
})(0.5);
function CatmullRomOpen(context, alpha) {
  this._context = context;
  this._alpha = alpha;
}
CatmullRomOpen.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN;
    this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
  },
  lineEnd: function() {
    if (this._line || this._line !== 0 && this._point === 3) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    if (this._point) {
      var x23 = this._x2 - x2, y23 = this._y2 - y2;
      this._l23_a = Math.sqrt(this._l23_2a = Math.pow(x23 * x23 + y23 * y23, this._alpha));
    }
    switch (this._point) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
        break;
      case 3:
        this._point = 4;
      // falls through
      default:
        point$1(this, x2, y2);
        break;
    }
    this._l01_a = this._l12_a, this._l12_a = this._l23_a;
    this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a;
    this._x0 = this._x1, this._x1 = this._x2, this._x2 = x2;
    this._y0 = this._y1, this._y1 = this._y2, this._y2 = y2;
  }
};
(function custom7(alpha) {
  function catmullRom(context) {
    return alpha ? new CatmullRomOpen(context, alpha) : new CardinalOpen(context, 0);
  }
  catmullRom.alpha = function(alpha2) {
    return custom7(+alpha2);
  };
  return catmullRom;
})(0.5);
function LinearClosed(context) {
  this._context = context;
}
LinearClosed.prototype = {
  areaStart: noop,
  areaEnd: noop,
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    if (this._point) this._context.closePath();
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    if (this._point) this._context.lineTo(x2, y2);
    else this._point = 1, this._context.moveTo(x2, y2);
  }
};
function linearClosed(context) {
  return new LinearClosed(context);
}
function sign(x2) {
  return x2 < 0 ? -1 : 1;
}
function slope3(that, x2, y2) {
  var h0 = that._x1 - that._x0, h1 = x2 - that._x1, s0 = (that._y1 - that._y0) / (h0 || h1 < 0 && -0), s1 = (y2 - that._y1) / (h1 || h0 < 0 && -0), p = (s0 * h1 + s1 * h0) / (h0 + h1);
  return (sign(s0) + sign(s1)) * Math.min(Math.abs(s0), Math.abs(s1), 0.5 * Math.abs(p)) || 0;
}
function slope2(that, t) {
  var h = that._x1 - that._x0;
  return h ? (3 * (that._y1 - that._y0) / h - t) / 2 : t;
}
function point(that, t02, t12) {
  var x0 = that._x0, y0 = that._y0, x1 = that._x1, y1 = that._y1, dx = (x1 - x0) / 3;
  that._context.bezierCurveTo(x0 + dx, y0 + dx * t02, x1 - dx, y1 - dx * t12, x1, y1);
}
function MonotoneX(context) {
  this._context = context;
}
MonotoneX.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        point(this, this._t0, slope2(this, this._t0));
        break;
    }
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    var t12 = NaN;
    x2 = +x2, y2 = +y2;
    if (x2 === this._x1 && y2 === this._y1) return;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        point(this, slope2(this, t12 = slope3(this, x2, y2)), t12);
        break;
      default:
        point(this, this._t0, t12 = slope3(this, x2, y2));
        break;
    }
    this._x0 = this._x1, this._x1 = x2;
    this._y0 = this._y1, this._y1 = y2;
    this._t0 = t12;
  }
};
Object.create(MonotoneX.prototype).point = function(x2, y2) {
  MonotoneX.prototype.point.call(this, y2, x2);
};
function Step(context, t) {
  this._context = context;
  this._t = t;
}
Step.prototype = {
  areaStart: function() {
    this._line = 0;
  },
  areaEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._x = this._y = NaN;
    this._point = 0;
  },
  lineEnd: function() {
    if (0 < this._t && this._t < 1 && this._point === 2) this._context.lineTo(this._x, this._y);
    if (this._line || this._line !== 0 && this._point === 1) this._context.closePath();
    if (this._line >= 0) this._t = 1 - this._t, this._line = 1 - this._line;
  },
  point: function(x2, y2) {
    x2 = +x2, y2 = +y2;
    switch (this._point) {
      case 0:
        this._point = 1;
        this._line ? this._context.lineTo(x2, y2) : this._context.moveTo(x2, y2);
        break;
      case 1:
        this._point = 2;
      // falls through
      default: {
        if (this._t <= 0) {
          this._context.lineTo(this._x, y2);
          this._context.lineTo(x2, y2);
        } else {
          var x1 = this._x * (1 - this._t) + x2 * this._t;
          this._context.lineTo(x1, this._y);
          this._context.lineTo(x1, y2);
        }
        break;
      }
    }
    this._x = x2, this._y = y2;
  }
};
function step(context) {
  return new Step(context, 0.5);
}
function stepBefore(context) {
  return new Step(context, 0);
}
function stepAfter(context) {
  return new Step(context, 1);
}
function none$1(series, order) {
  if (!((n = series.length) > 1)) return;
  for (var i = 1, j, s0, s1 = series[order[0]], n, m = s1.length; i < n; ++i) {
    s0 = s1, s1 = series[order[i]];
    for (j = 0; j < m; ++j) {
      s1[j][1] += s1[j][0] = isNaN(s0[j][1]) ? s0[j][0] : s0[j][1];
    }
  }
}
function none(series) {
  var n = series.length, o = new Array(n);
  while (--n >= 0) o[n] = n;
  return o;
}
function stackValue(d, key) {
  return d[key];
}
function stackSeries(key) {
  const series = [];
  series.key = key;
  return series;
}
function stack() {
  var keys2 = constant([]), order = none, offset = none$1, value2 = stackValue;
  function stack2(data) {
    var sz = Array.from(keys2.apply(this, arguments), stackSeries), i, n = sz.length, j = -1, oz;
    for (const d of data) {
      for (i = 0, ++j; i < n; ++i) {
        (sz[i][j] = [0, +value2(d, sz[i].key, j, data)]).data = d;
      }
    }
    for (i = 0, oz = array(order(sz)); i < n; ++i) {
      sz[oz[i]].index = i;
    }
    offset(sz, oz);
    return sz;
  }
  stack2.keys = function(_) {
    return arguments.length ? (keys2 = typeof _ === "function" ? _ : constant(Array.from(_)), stack2) : keys2;
  };
  stack2.value = function(_) {
    return arguments.length ? (value2 = typeof _ === "function" ? _ : constant(+_), stack2) : value2;
  };
  stack2.order = function(_) {
    return arguments.length ? (order = _ == null ? none : typeof _ === "function" ? _ : constant(Array.from(_)), stack2) : order;
  };
  stack2.offset = function(_) {
    return arguments.length ? (offset = _ == null ? none$1 : _, stack2) : offset;
  };
  return stack2;
}
function expand(series, order) {
  if (!((n = series.length) > 0)) return;
  for (var i, n, j = 0, m = series[0].length, y2; j < m; ++j) {
    for (y2 = i = 0; i < n; ++i) y2 += series[i][j][1] || 0;
    if (y2) for (i = 0; i < n; ++i) series[i][j][1] /= y2;
  }
  none$1(series, order);
}
function diverging(series, order) {
  if (!((n = series.length) > 0)) return;
  for (var i, j = 0, d, dy, yp, yn, n, m = series[order[0]].length; j < m; ++j) {
    for (yp = yn = 0, i = 0; i < n; ++i) {
      if ((dy = (d = series[order[i]][j])[1] - d[0]) > 0) {
        d[0] = yp, d[1] = yp += dy;
      } else if (dy < 0) {
        d[1] = yn, d[0] = yn += dy;
      } else {
        d[0] = 0, d[1] = dy;
      }
    }
  }
}
class MediaQueryPresets {
  width(width) {
    return new MediaQuery(`(min-width: ${width}px)`);
  }
  height(height) {
    return new MediaQuery(`(min-height: ${height}px)`);
  }
  // Matches tailwind defaults (https://tailwindcss.com/docs/responsive-design)
  smScreen = this.width(640);
  mdScreen = this.width(768);
  lgScreen = this.width(1024);
  xlScreen = this.width(1280);
  xxlScreen = this.width(1536);
  screen = new MediaQuery("screen and (min-width: 0)");
  // workaround for https://github.com/sveltejs/svelte/issues/15930
  print = new MediaQuery("print and (min-width: 0)");
  // workaround for https://github.com/sveltejs/svelte/issues/15930
  dark = new MediaQuery("(prefers-color-scheme: dark)");
  light = new MediaQuery("(prefers-color-scheme: light)");
  motion = new MediaQuery("(prefers-reduced-motion: no-preference)");
  motionReduce = new MediaQuery("(prefers-reduced-motion: reduce)");
  landscape = new MediaQuery("(orientation: landscape)");
  portrait = new MediaQuery("(orientation: portrait)");
}
class UniqueState {
  #initial;
  current;
  constructor(initial) {
    this.#initial = initial ?? [];
    this.current = new SvelteSet(initial ?? []);
  }
  /** Clear all values */
  clear() {
    this.current.clear();
  }
  /** Reset to initial values */
  reset() {
    this.clear();
    this.addEach(this.#initial);
  }
  /** Add a value */
  add(value2) {
    this.current.add(value2);
  }
  /** Add multiple values */
  addEach(values) {
    for (const value2 of values) {
      this.current.add(value2);
    }
  }
  /** Remove a value */
  delete(value2) {
    this.current.delete(value2);
  }
  /** Toggle a value */
  toggle(value2) {
    if (this.current.has(value2)) {
      this.current.delete(value2);
    } else {
      this.current.add(value2);
    }
  }
}
class SelectionState {
  #initial;
  #selected;
  all;
  single;
  max;
  constructor(options = {}) {
    this.#initial = options.initial ?? [];
    this.#selected = new UniqueState(this.#initial);
    this.all = options.all ?? [];
    this.single = options.single ?? false;
    this.max = options.max;
  }
  get current() {
    return this.single ? Array.from(this.#selected.current)[0] ?? null : Array.from(this.#selected.current);
  }
  set current(values) {
    if (Array.isArray(values)) {
      if (this.max == null || values.length < this.max) {
        this.#selected.clear();
        this.#selected.addEach(values);
      } else {
        throw new Error(`Too many values selected.  Current: ${values.length}, max: ${this.max}`);
      }
    } else if (values != null) {
      this.#selected.clear();
      this.#selected.add(values);
    } else {
      this.#selected.clear();
    }
  }
  /** Check if a value is selected */
  isSelected(value2) {
    return this.#selected.current.has(value2);
  }
  /** Check if the selection is empty */
  isEmpty() {
    return this.#selected.current.size === 0;
  }
  /** Check if all values in `all` are selected */
  isAllSelected() {
    return this.all.every((v) => this.#selected.current.has(v));
  }
  /** Check if any values in `all` are selected */
  isAnySelected() {
    return this.all.some((v) => this.#selected.current.has(v));
  }
  /** Check if the selection is at the maximum */
  isMaxSelected() {
    return this.max != null ? this.#selected.current.size >= this.max : false;
  }
  /** Check if a value is disabled (max reached) */
  isDisabled(value2) {
    return !this.isSelected(value2) && this.isMaxSelected();
  }
  /** Clear all selected values */
  clear() {
    this.#selected.clear();
  }
  /** Reset to initial values */
  reset() {
    this.#selected.reset();
  }
  /** Toggle a value */
  toggle(value2) {
    if (this.#selected.current.has(value2)) {
      const prevSelected = [...this.#selected.current];
      this.#selected.clear();
      this.#selected.addEach(prevSelected.filter((v) => v != value2));
    } else if (this.single) {
      this.#selected.clear();
      this.#selected.add(value2);
    } else {
      if (this.max == null || this.#selected.current.size < this.max) {
        return this.#selected.add(value2);
      }
    }
  }
  /** Toggle all values */
  toggleAll() {
    let values;
    if (this.isAllSelected()) {
      values = [...this.#selected.current].filter((v) => !this.all.includes(v));
    } else {
      values = [...this.#selected.current, ...this.all];
    }
    this.#selected.clear();
    this.#selected.addEach(values);
  }
}
const STACK_UNGROUPED = "";
function stackOffsetExpandExact(series, order) {
  expand(series, order);
  for (const layer of series) {
    for (const point2 of layer) {
      if (Math.abs(point2[0] - 1) < 1e-9) point2[0] = 1;
      if (Math.abs(point2[1] - 1) < 1e-9) point2[1] = 1;
    }
  }
}
class SeriesState {
  // Getter functions — set once in constructor, called lazily by $derived
  _getSeries;
  _getStackConfig;
  #series = derived(() => this._getSeries());
  #stackConfig = derived(() => this._getStackConfig());
  selectedKeys;
  #highlightKey = null;
  /**
   * The current highlight series key for the chart.
   */
  get highlightKey() {
    return this.#highlightKey;
  }
  set highlightKey(key) {
    this.setHighlight(key);
  }
  /**
   * Identity of whatever set the current highlight — `null` for this chart's own interaction, and
   * the id of the publishing chart (or group) when a chart group applied it.
   *
   * Compare against `null` to tell the two apart, which is what keeps an applied highlight from
   * echoing straight back out of the group.
   */
  highlightSource = null;
  /**
   * Set the highlighted series, recording what drove it.  Assigning to `highlightKey` is the same
   * thing with no `source`, meaning this chart's own interaction.
   */
  setHighlight(key, source = null) {
    this.#highlightKey = this.isDefaultSeries && this.#series().some((s) => s.key === key) ? null : key;
    this.highlightSource = source;
    this.onHighlightChange?.();
  }
  /**
   * Called whenever the highlight is set, whatever drove it — including re-asserting the key
   * already highlighted.  Check `highlightSource` to tell this chart's own interaction
   * (`source === null`) from a group or other caller.
   *
   * This is a notification rather than something to derive from state, for the same reason as
   * `TooltipState.onChange`: moving between two charts' legends clears the one being left and sets
   * the one being entered, so both briefly hold a local highlight and state alone cannot say which
   * one the pointer actually moved to.
   *
   * Note this is a single handler, not a subscriber list — assigning to it replaces whatever was
   * there, including a chart group's.
   */
  onHighlightChange;
  constructor(getSeries, getStackConfig) {
    this._getSeries = getSeries;
    this._getStackConfig = getStackConfig ?? (() => null);
    const initialKeys = SeriesState.#selectedKeysFromSeries(getSeries());
    this.selectedKeys = new SelectionState({ initial: initialKeys ?? void 0 });
  }
  /**
   * Extract selected keys from series definitions.
   * Returns keys of visible series when any series has `selected: false`, or null if all are visible.
   */
  static #selectedKeysFromSeries(series) {
    const hasExplicitDeselection = series.some((s) => s.selected === false);
    if (!hasExplicitDeselection) return null;
    return series.filter((s) => s.selected !== false).map((s) => s.key);
  }
  /**
   * Whether the stack's layers are named by the rows (an ordinal `c`) rather than by series.
   *
   * A mark then needn't name a series to draw the stack — the row it's drawing already says
   * which layer it is.
   */
  get stacksByCategory() {
    return this.#stackConfig()?.seriesBy != null;
  }
  /**
   * How the stack accumulates, or `null` when nothing is stacked — which is the question
   * `stackLayout != null` asks.
   *
   * Narrower than `ChartState.isStacked`, which also asks whether a mark draws the stack.
   */
  get stackLayout() {
    return this.#stackConfig()?.layout ?? null;
  }
  /**
   * Whether a series draws the top segment of its stack for a row.
   *
   * The series stack in order, so the top is the last one drawing anything — which is *not* the
   * last series in general: an `x1` sub-band or a gap in the data leaves later series out of a
   * row, and then an earlier one is what the eye sees on top.  A diverging stack runs both ways
   * from the baseline, so a row has a top on each side and both are edges.
   *
   * Read off the stack rather than off the accessors, so this agrees with what was actually
   * drawn: the stack already resolves a row to its group (sub-band, facet panel) and aligns
   * series that carry their own `data`, neither of which a bare accessor could do.  A segment
   * spanning nothing counts as absent, since it draws nothing.
   */
  isStackTop(key, d) {
    const config = this.#stackConfig();
    const keys2 = config?.seriesBy ? this.#categoryKeys() : this.visibleSeries.map((s) => s.key);
    const rowKey = config?.seriesBy ? config.seriesBy(d) : key;
    const span = this.#stackValueFor(rowKey, d);
    if (span == null || span[0] === span[1]) return false;
    const outerOf = (s) => Math.abs(s[1]) >= Math.abs(s[0]) ? s[1] : s[0];
    const outer = outerOf(span);
    return !keys2.some((k) => {
      if (k === rowKey) return false;
      const other = this.#stackValueFor(k, d);
      if (other == null || other[0] === other[1]) return false;
      const otherOuter = outerOf(other);
      return Math.sign(otherOuter) === Math.sign(outer) && Math.abs(otherOuter) > Math.abs(outer);
    });
  }
  /**
   * Build wide-format data from per-series data arrays for d3 stack().
   * Each row has a category key and one property per series key with that series' value.
   */
  #alignSeriesData() {
    const config = this.#stackConfig();
    if (!config) return [];
    const keyByAcc = accessor(config.keyBy);
    const visibleSeries = this.visibleSeries;
    const categoryMap = new InternMap();
    for (const s of visibleSeries) {
      if (!s.data) continue;
      const valueAcc = accessor(s.value ?? config.valueAccessor ?? s.key);
      for (const d of s.data) {
        const catKey = keyByAcc(d);
        if (!categoryMap.has(catKey)) {
          categoryMap.set(catKey, { __key: catKey });
        }
        categoryMap.get(catKey)[s.key] = valueAcc(d) ?? 0;
      }
    }
    for (const row of categoryMap.values()) {
      for (const s of visibleSeries) {
        if (!(s.key in row)) {
          row[s.key] = 0;
        }
      }
    }
    return Array.from(categoryMap.values());
  }
  /**
   * The stack's layers when the rows name them, bottom first — hidden categories dropped so the
   * ones left close the gap rather than stacking above an empty band.
   */
  #categoryKeys = derived(() => {
    const keys2 = this.#stackConfig()?.seriesKeys;
    if (!keys2) return [];
    return this.selectedKeys.isEmpty() ? keys2 : keys2.filter((k) => this.selectedKeys.isSelected(k));
  });
  /**
   * Long rows pivoted into the wide shape `stack()` wants — one row per `keyBy` value, with a
   * column per category.
   */
  #alignCategoryData(rows) {
    const config = this.#stackConfig();
    const keyByAcc = accessor(config.keyBy);
    const valueAcc = accessor(config.valueAccessor);
    const seriesBy = config.seriesBy;
    const byCategory = new InternMap();
    for (const d of rows) {
      const catKey = keyByAcc(d);
      let row = byCategory.get(catKey);
      if (!row) {
        row = { __key: catKey };
        byCategory.set(catKey, row);
      }
      row[seriesBy(d)] = valueAcc(d) ?? 0;
    }
    return Array.from(byCategory.values());
  }
  /**
   * Computed stack data using InternMap for value-based lookup.
   * Outer map: categoryValue -> InternMap<seriesKey, [y0, y1]>
   */
  #buildStack(rows) {
    const config = this.#stackConfig();
    if (!config) return null;
    const offset = config.layout === "stackExpand" ? stackOffsetExpandExact : config.layout === "stackDiverging" ? diverging : none$1;
    if (config.seriesBy) {
      const keys2 = this.#categoryKeys();
      const categoryRows = rows ?? config.data ?? [];
      if (keys2.length === 0 || categoryRows.length === 0) return null;
      const wide = this.#alignCategoryData(categoryRows);
      const stacked = stack().keys(keys2).value((d, key) => d[key] ?? 0).offset(offset)(wide);
      const byCategory = new InternMap();
      for (let i = 0; i < wide.length; i++) {
        const layers = /* @__PURE__ */ new Map();
        for (let k = 0; k < keys2.length; k++) {
          layers.set(keys2[k], stacked[k][i]);
        }
        byCategory.set(wide[i].__key, layers);
      }
      return byCategory;
    }
    const visibleKeys = this.visibleSeries.map((s) => s.key);
    const hasSeparateData = this.visibleSeries.some((s) => s.data != null);
    const data = rows ?? (hasSeparateData ? this.#alignSeriesData() : config.data ?? []);
    if (visibleKeys.length === 0 || data.length === 0) return null;
    const keyByAcc = accessor(config.keyBy);
    const stackResult = stack().keys(visibleKeys).value((d, key) => {
      if (hasSeparateData) {
        return d[key] ?? 0;
      }
      const s = this.#series().find((s2) => s2.key === key);
      const acc = s.value ?? config.valueAccessor ?? s.key;
      return accessor(acc)(d) ?? 0;
    }).offset(offset)(data);
    const map2 = new InternMap();
    for (let i = 0; i < data.length; i++) {
      const d = data[i];
      const catKey = hasSeparateData ? d.__key : keyByAcc(d);
      const seriesMap = /* @__PURE__ */ new Map();
      for (let seriesIdx = 0; seriesIdx < visibleKeys.length; seriesIdx++) {
        seriesMap.set(visibleKeys[seriesIdx], stackResult[seriesIdx][i]);
      }
      map2.set(catKey, seriesMap);
    }
    return map2;
  }
  /**
   * Stacked `[y0, y1]` per row, as `groupKey -> categoryValue -> seriesKey`.
   *
   * One stack per group rather than one overall: the rows of a facet panel stack among
   * themselves, and a category repeated across panels keeps a separate total in each.
   */
  #stackMap = derived(() => {
    const config = this.#stackConfig();
    if (!config) return null;
    const groupBy = config.groupBy;
    if (!groupBy) {
      const single = this.#buildStack();
      return single && /* @__PURE__ */ new Map([[STACK_UNGROUPED, single]]);
    }
    const hasSeparateData = this.visibleSeries.some((s) => s.data != null);
    const data = hasSeparateData ? this.#alignSeriesData() : config.data ?? [];
    const out = /* @__PURE__ */ new Map();
    for (const [groupKey, rows] of group(data, groupBy)) {
      const built = this.#buildStack(rows);
      if (built) out.set(groupKey, built);
    }
    return out.size > 0 ? out : null;
  });
  /**
   * Get stack [y0, y1] values for a data point in a specific series.
   * Returns null if stacking is not enabled or series/data not found.
   */
  getStackValue(seriesKey, d) {
    const config = this.#stackConfig();
    return this.#stackValueFor(config?.seriesBy ? config.seriesBy(d) : seriesKey, d);
  }
  /**
   * The stacked span for a series at a category value, for callers holding the value rather than
   * the row it came from — an annotation placed at `x: someDate`, say.
   *
   * Only reaches the ungrouped stack: a facet panel or sub-band needs the row to say which one.
   */
  getStackValueAt(seriesKey, keyValue) {
    return this.#stackMap()?.get(STACK_UNGROUPED)?.get(keyValue)?.get(seriesKey) ?? null;
  }
  /** The span of a named layer for a row, whatever named it */
  #stackValueFor(key, d) {
    if (!this.#stackMap() || !this.#stackConfig()) return null;
    const config = this.#stackConfig();
    const groupKey = config.groupBy ? config.groupBy(d) : STACK_UNGROUPED;
    const catKey = accessor(config.keyBy)(d);
    return this.#stackMap().get(groupKey)?.get(catKey)?.get(key) ?? null;
  }
  /**
   * Collect every stacked [y0, y1] value across `rows` for the visible series.
   *
   * Calling `getStackValue()` once per row per series rebuilds the `keyBy`
   * accessor and re-reads the `#stackMap`/`#stackConfig` deriveds O(rows × series)
   * times. Hoisting both out of the loop measured ~5.5x faster across 30–1000 rows.
   */
  getStackedValues(rows) {
    const stackMap = this.#stackMap();
    const config = this.#stackConfig();
    if (!stackMap || !config) return [];
    const keyByAcc = accessor(config.keyBy);
    const groupBy = config.groupBy;
    const visibleKeys = config.seriesBy ? this.#categoryKeys() : this.visibleSeries.map((s) => s.key);
    const values = [];
    for (const d of rows) {
      const seriesMap = stackMap.get(groupBy ? groupBy(d) : STACK_UNGROUPED)?.get(keyByAcc(d));
      if (!seriesMap) continue;
      for (const key of visibleKeys) {
        const stackValue2 = seriesMap.get(key);
        if (stackValue2) values.push(stackValue2[0], stackValue2[1]);
      }
    }
    return values;
  }
  /**
   * Create stack-aware y0/y1 accessor functions for a series.
   * Use these in Area, Bars, etc. when stacking is enabled.
   */
  /** `seriesKey` is optional — with the layers named by the rows, it's the row that decides */
  getStackAccessors(seriesKey) {
    return {
      y0: (d) => this.getStackValue(seriesKey, d)?.[0] ?? 0,
      y1: (d) => this.getStackValue(seriesKey, d)?.[1] ?? 0,
      /** Returns the [y0, y1] tuple, useful for Bars */
      value: (d) => this.getStackValue(seriesKey, d)
    };
  }
  /**
   * Get all series for the chart.
   */
  get series() {
    return this.#series();
  }
  /**
   * What a mark reads `seriesKey`'s values with: its `value`, or else its `key`, naming a field of
   * the chart's rows.  `undefined` without such a series, or for one with its own `data` and no
   * `value` (read with the chart's accessors).
   */
  valueAccessor(seriesKey) {
    const series = seriesKey == null ? void 0 : this.#series().find((s) => s.key === seriesKey);
    return series?.value ?? (series?.data ? void 0 : series?.key);
  }
  /**
   * Get only visible series for the chart.
   */
  get visibleSeries() {
    return this.#series().filter((s) => this.isVisible(s.key));
  }
  /**
   * Check if series is visible
   */
  isVisible(seriesKey) {
    if (this.isDefaultSeries) return true;
    return this.selectedKeys.isEmpty() || this.selectedKeys.isSelected(seriesKey);
  }
  /**
   * Check if the series is the default
   */
  get isDefaultSeries() {
    return this.#series().length === 0 || this.#series().length === 1 && this.#series()[0].key === "default";
  }
  /**
   * Check if series is highlighted
   * Changing default to `true` is useful to determine if series should be faded
   */
  isHighlighted(seriesKey, defaultValue = false) {
    if (this.#highlightKey === null) {
      return defaultValue;
    } else {
      return this.#highlightKey === seriesKey;
    }
  }
  get allSeriesData() {
    return this.#series().flatMap((s) => s.data?.map((d) => ({ seriesKey: s.key, ...d }))).filter((d) => d);
  }
  /**
   * Get data from only visible series (filtered by selectedKeys).
   * Use this for domain calculations when series can be shown/hidden.
   */
  get visibleSeriesData() {
    return this.visibleSeries.flatMap((s) => s.data?.map((d) => ({ seriesKey: s.key, ...d }))).filter((d) => d);
  }
  #cScale = derived(
    /**
     * Ordinal scale mapping series key to its declared color, or `null` when no series declares one
     * (or the series are the implicit default).
     *
     * Backs `ChartState.cScale` when nothing configures one, so `series` is the single source of
     * truth for the marks and the legend alike, without restating the palette as `cDomain`/`cRange`.
     */
    () => {
      if (this.isDefaultSeries) return null;
      const colored = this.#series().filter((s) => s.color != null);
      if (colored.length === 0) return null;
      return ordinal().domain(colored.map((s) => s.key)).range(colored.map((s) => s.color)).unknown(void 0);
    }
  );
  get cScale() {
    return this.#cScale();
  }
  set cScale($$value) {
    return this.#cScale($$value);
  }
  get allSeriesColors() {
    return this.#series().map((s) => s.color).filter((c) => c != null);
  }
}
const SIDES = ["top", "right", "bottom", "left"];
const NO_SIDES = [];
const ZERO = { top: 0, right: 0, bottom: 0, left: 0 };
function isAutoSide(value2) {
  return value2 === "auto" || typeof value2 === "function";
}
const SHRINK_DELAY = 150;
class PaddingState {
  #getProps;
  constructor(getProps) {
    this.#getProps = getProps;
  }
  #autoSides = derived(
    /**
     * The sides sized to fit what the axes draw outside the plot: set to `'auto'`, or a function of
     * what `'auto'` would be.  Empty when none are, so an axis knows not to measure.
     */
    () => {
      const padding = this.#getProps().padding;
      if (padding === "auto" || typeof padding === "function") return SIDES;
      if (padding == null || typeof padding !== "object") return NO_SIDES;
      const sides = SIDES.filter((side) => isAutoSide(padding[side]));
      return sides.length ? sides : NO_SIDES;
    }
  );
  get autoSides() {
    return this.#autoSides();
  }
  set autoSides($$value) {
    return this.#autoSides($$value);
  }
  #reserved = /* @__PURE__ */ new Map();
  #applied = null;
  #shrink;
  #painted = false;
  reserve(key, room) {
    const previous = this.#reserved.get(key);
    if (previous && SIDES.every((side) => previous[side] === room[side])) return;
    this.#reserved.set(key, { ...room });
    this.#apply();
  }
  /** Release the room `key` reserved (ex. an axis unmounted or hidden) */
  release(key) {
    if (this.#reserved.delete(key)) this.#apply();
  }
  #apply() {
    clearTimeout(this.#shrink);
    const reserved = this.#reservedRoom();
    const applied = run(() => this.#applied);
    if (!reserved || !applied) {
      this.#applied = reserved;
      if (reserved && typeof requestAnimationFrame !== "undefined") {
        this.#painted = false;
        requestAnimationFrame(() => this.#painted = true);
      }
      return;
    }
    if (SIDES.some((side) => reserved[side] > applied[side])) {
      this.#applied = Object.fromEntries(SIDES.map((side) => [side, Math.max(applied[side], reserved[side])]));
    }
    if (SIDES.some((side) => reserved[side] < applied[side])) {
      if (!this.#painted) {
        this.#applied = reserved;
        return;
      }
      this.#shrink = setTimeout(
        () => {
          this.#applied = this.#reservedRoom();
        },
        SHRINK_DELAY
      );
    }
  }
  /** The most room reserved on each side, or `null` with nothing reserved */
  #reservedRoom() {
    const reserved = [...this.#reserved.values()];
    if (!reserved.length) return null;
    return Object.fromEntries(SIDES.map((side) => [side, Math.max(0, ...reserved.map((room) => room[side]))]));
  }
  #current = derived(
    /** The padding, in pixels per side */
    () => {
      const props = this.#getProps();
      let paddingProp = props.padding;
      const hasChartChildrenLayout = !props.children;
      const effectiveAxis = props.axis ?? (hasChartChildrenLayout ? true : false);
      const defaults = !props.radial && effectiveAxis ? defaultChartPadding({ axis: effectiveAxis, legend: props.legend }) : void 0;
      const autoSides = this.autoSides;
      if (autoSides !== NO_SIDES) {
        const applied = this.#applied;
        const sides = typeof paddingProp === "object" ? paddingProp : {};
        const resolved = { ...ZERO };
        for (const side of SIDES) {
          const value2 = typeof paddingProp === "object" ? sides[side] : paddingProp;
          if (!autoSides.includes(side)) {
            resolved[side] = value2 ?? 0;
            continue;
          }
          let auto = applied?.[side] ?? defaults?.[side] ?? 0;
          if (side === "bottom" && applied && props.legend) {
            auto += defaultChartPadding({ axis: "y", legend: true }).bottom;
          }
          resolved[side] = typeof value2 === "function" ? value2(auto) : auto;
        }
        return resolved;
      } else if (paddingProp == null) {
        paddingProp = defaults;
      }
      paddingProp = paddingProp ?? {};
      if (typeof paddingProp === "number") {
        return {
          ...ZERO,
          top: paddingProp,
          right: paddingProp,
          bottom: paddingProp,
          left: paddingProp
        };
      }
      return { ...ZERO, ...paddingProp };
    }
  );
  get current() {
    return this.#current();
  }
  set current($$value) {
    return this.#current($$value);
  }
}
const EMPTY_SERIES = [];
class SiblingOrder {
  version = 0;
  /** Whether the first children have mounted, so any after them mounted late */
  settled = false;
  #pass = -1;
  #next = 0;
  #requested = false;
  /** The next child's position in this pass */
  position() {
    if (this.#pass !== this.version) {
      this.#pass = this.version;
      this.#next = 0;
    }
    return this.#next++;
  }
  /** Renumber the children (once, after this tick's mounts), then have `onOrder` sort them */
  request(onOrder) {
    if (this.#requested) return;
    this.#requested = true;
    queueMicrotask(() => {
      this.#requested = false;
      this.version++;
      onOrder();
    });
  }
}
const siblingOrders = /* @__PURE__ */ new WeakMap();
const [_getParentNode, _setParentNode, _hasParentNode] = createContext();
function isFirstPanel(facet) {
  return facet.column === 0 && facet.row === 0;
}
function isEmptyMarkInfo(info) {
  return Object.values(info).every((value2) => !value2);
}
function scaleFloorPadding(padding, k) {
  return k === 1 || !padding ? padding : padding.map((p) => p * k);
}
function zoomForAxis(domain, from, to) {
  if (from == null || to == null) return void 0;
  if (typeof domain[0] === "string") {
    const startIdx = domain.indexOf(from);
    const endIdx = domain.indexOf(to) + 1;
    const selected = endIdx - startIdx;
    if (selected <= 0 || domain.length === 0) return void 0;
    return {
      scale: domain.length / selected,
      offset: startIdx / domain.length
    };
  }
  const baseMin = +domain[0];
  const baseRange = +domain[1] - baseMin;
  const selectedRange = +to - +from;
  if (selectedRange <= 0 || baseRange <= 0) return void 0;
  return {
    scale: baseRange / selectedRange,
    offset: (+from - baseMin) / baseRange
  };
}
function transformForBrush(brush, axis, base) {
  if (axis !== "x" && axis !== "both") return void 0;
  const x2 = zoomForAxis(base.xDomain, brush.x[0], brush.x[1]);
  if (!x2) return void 0;
  let translateY = 0;
  if (axis === "both") {
    const y2 = zoomForAxis(base.yDomain, brush.y[0], brush.y[1]);
    if (y2) translateY = -y2.offset * base.height * x2.scale;
  }
  return {
    scale: x2.scale,
    translate: { x: -x2.offset * base.width * x2.scale, y: translateY }
  };
}
class ChartState {
  /**
   * Stable identity for this chart instance.  Used to attribute state changes to their
   * originating chart (ex. so a chart can ignore the echo of its own update when synchronized
   * with others).
   *
   * Defaults to an opaque symbol.  Pass `id` to `Chart` to supply your own, which makes the
   * identity comparable from outside — ex. `group.pointer.source === 'requests'` to tell which
   * chart in a group is currently driving it.
   */
  id;
  // The `$props()` proxy from the host component. Reads on `this.props.X` go
  // straight through to the underlying reactive prop — no spread / no derived
  // wrapper needed.
  props;
  /**
   * Domain this chart zoomed to from its own brush (`zoomOnBrush`), which takes precedence over
   * `props.xDomain` / `props.yDomain`.  Set by `Chart` on brush end.
   */
  brushXDomain;
  brushYDomain;
  /**
   * Domain shared by a chart group, applied only when nothing more specific is set.  This chart's
   * own brush zoom wins (it is direct interaction), and so does an explicitly supplied
   * `props.xDomain` — a sibling chart must not silently override a domain the app controls.
   *
   * Written by `connectToChartGroup`; not intended to be set directly.
   */
  groupXDomain;
  groupYDomain;
  // State / contexts
  geoState;
  transformState = null;
  /** A `zoomToBrush()` that arrived before `transformState` existed, standing in until it does */
  #initialZoom;
  tooltipState = null;
  brushState = null;
  // TODO: handle TComponent
  seriesState;
  // Container dimensions
  _containerWidth = 100;
  _containerHeight = 100;
  // Mount state
  isMounted = false;
  /**
   * Whether the container has been measured, so the scales describe the real layout rather than
   * the placeholder above.
   *
   * Marks read the scales as they are *constructed* — a motion baseline, an initial position — and
   * those reads happen once. Building them against the placeholder leaves a mark animating out of
   * a 100×100 corner instead of the layout it belongs to, so `Chart` holds its subtree back until
   * this is true.
   */
  isMeasured = false;
  // Mark registration — marks register stable MarkInfo snapshots on mount for
  // domain/series calculation. Snapshots are updated via $effect (not $derived)
  // in registerComponent, so reads here never create circular derived refs.
  // Composite marks set insideCompositeMark context so child marks skip registration.
  //
  // Use a plain array + reactive version counter instead of $state<array> so that
  // registerMark() never reads $state during execution. If it did (e.g. spreading
  // a $state array), calling registerMark() from a $effect would subscribe that
  // effect to _markInfos changes, then the effect's own write would trigger it to
  // re-run → infinite loop.
  _markInfosRaw = [];
  _markInfosVersion = 0;
  /** Bumped by marks registered from components; only the effect that coalesces them reads it */
  _markInfosPending = 0;
  _nextMarkId = 0;
  /** Reactive accessor — reads _markInfosVersion to create a reactive dependency,
   * returns the plain array so items are never wrapped in Svelte proxies.
   *
   * When a geo projection is active, strips x/y/data from mark info — those
   * values are geographic coordinates handled by the projection, not xScale/yScale.
   * seriesKey/color/label are preserved so marks can still contribute to legends. */
  get _markInfos() {
    this._markInfosVersion;
    if (this.geoState.props.projection) {
      return this._markInfosRaw.map(({ _id, info }) => ({
        _id,
        info: {
          seriesKey: info.seriesKey,
          color: info.color,
          label: info.label,
          // Heights aren't projected, so a map's marks still widen the `z` domain
          zExtent: info.zExtent
        }
      }));
    }
    return this._markInfosRaw;
  }
  /**
   * Register a mark with the chart. The MarkInfo snapshot is stored directly
   * (not inside $derived) so chart deriveds can read _markInfos without creating
   * circular references. Returns a cleanup function to call on unmount.
   *
   * For use in tests or synchronous contexts. In components, use `registerComponent` with `markInfo`.
   */
  registerMark(info) {
    return this._addMark(info, () => this._markInfosVersion++);
  }
  _addMark(info, changed) {
    const id = ++this._nextMarkId;
    this._markInfosRaw.push({ _id: id, info });
    changed();
    return () => {
      const idx = this._markInfosRaw.findIndex((r) => r._id === id);
      if (idx !== -1) this._markInfosRaw.splice(idx, 1);
      changed();
    };
  }
  /**
   * Register a component tree node. Call at the top level of a component's <script> block.
   * Sets self as context for children, handles canvas deps/cleanup, and mark registration.
   */
  registerComponent(options) {
    const { name, kind, canvasRender, markInfo, paintByDepth } = options;
    const parent = _hasParentNode() ? _getParentNode() : null;
    let insideCompositeMark = false;
    let ancestor = parent;
    while (ancestor) {
      if (ancestor.kind === "composite-mark") {
        insideCompositeMark = true;
        break;
      }
      ancestor = ancestor.parent;
    }
    const node = {
      id: Symbol(name),
      kind,
      name,
      parent,
      children: [],
      canvasRender,
      insideCompositeMark,
      paintByDepth
    };
    if (parent) parent.children.push(node);
    _setParentNode(node);
    const canvasCtx = canvasRender ? getCanvasContext() : null;
    if (parent) {
      let order = siblingOrders.get(parent);
      if (!order) {
        const created = order = new SiblingOrder();
        siblingOrders.set(parent, created);
        queueMicrotask(() => created.settled = true);
      }
      const siblings = order;
      if (siblings.settled) {
        const canvas = canvasCtx ?? getCanvasContext();
        siblings.request(() => {
          parent.reordered = true;
          canvas.invalidate();
        });
      }
    }
    if (canvasRender) {
      if (canvasRender.deps) ;
      canvasCtx.invalidate();
    }
    const facetPanel = getFacetPanel();
    const isRepeatedPanel = facetPanel != null && !isFirstPanel(facetPanel());
    if (markInfo && !insideCompositeMark && !isRepeatedPanel) {
      const initial = run(markInfo);
      if (!isEmptyMarkInfo(initial)) ;
    }
    return node;
  }
  _removeComponentNode(node) {
    if (node.parent) {
      const idx = node.parent.children.indexOf(node);
      if (idx >= 0) node.parent.children.splice(idx, 1);
    }
  }
  // Container ref (set from Chart.svelte)
  containerRef;
  // Domain motion (animates base domain changes for smooth scale transitions)
  _xDomainMotion = null;
  _yDomainMotion = null;
  _xDomainIsDate = false;
  _yDomainIsDate = false;
  #meta = derived(() => this.props.meta ?? {});
  get meta() {
    return this.#meta();
  }
  set meta($$value) {
    return this.#meta($$value);
  }
  constructor(props, settings) {
    this.props = props;
    if (settings) this.#settings = settings;
    this.id = props.id ?? /* @__PURE__ */ Symbol("Chart");
    this.geoState = new GeoState(() => this.props.geo ?? {}, () => ({ width: this.width, height: this.height }));
    this.facetState = new FacetState(() => this);
    this.seriesState = new SeriesState(
      () => {
        const explicit = this.props.series;
        if (explicit) return explicit;
        const valueAxis = this.valueAxis;
        const chartValueProp = this.#valueProp;
        const chartValueKeys = Array.isArray(chartValueProp) ? chartValueProp.filter((k) => typeof k === "string") : typeof chartValueProp === "string" ? [chartValueProp] : [];
        const chartHasOwnData = this.props.data != null && (!Array.isArray(this.props.data) || this.props.data.length > 0);
        const implicitSeries = [];
        for (const { info } of this._markInfos) {
          const valueAccessor = valueAxis === "y" ? info.y : valueAxis === "z" ? info.z : info.x;
          const key = info.seriesKey ?? (typeof valueAccessor === "string" ? valueAccessor : void 0);
          if (!key) continue;
          if (chartValueKeys.includes(key) && (chartHasOwnData || !info.data)) continue;
          if (implicitSeries.some((s) => s.key === key)) continue;
          implicitSeries.push({
            key,
            color: info.color,
            label: info.label,
            value: valueAccessor,
            data: info.data
          });
        }
        return implicitSeries.length > 0 ? implicitSeries : EMPTY_SERIES;
      },
      () => {
        const layout = this.seriesLayout;
        if (!layout || !layout.startsWith("stack")) return null;
        const series = this.props.series ?? [];
        const keyBy = this.valueAxis === "x" ? this.props.y : this.props.x;
        const hasSeparateData = series.some((s) => s.data != null);
        return {
          layout,
          // The raw prop rather than `this.data`: reading the filtered data here would make the
          // stack config depend on the mark registry (through `cGroups`), and a mark
          // registering mid-render then mutates state this derived is reading.  A hidden
          // category drops out via `#categoryKeys` instead — `stack()` ignores columns whose
          // key it wasn't given.
          data: hasSeparateData ? void 0 : chartDataArray(this.props.data),
          keyBy,
          valueAccessor: this.#valueProp,
          // Anything that subdivides the plot also subdivides the stack — see `StackConfig.groupBy`
          groupBy: this.#stackGroupBy(),
          // Long data stacks by the category its rows carry, since no series names the layers
          ...this.cGroups ? { seriesBy: this.cKey, seriesKeys: this.cGroups ?? [] } : null
        };
      }
    );
    const motionProp = props.motion;
    if (motionProp) {
      const resolved = parseMotionProp(motionProp);
      this._xDomainMotion = createControlledMotion([], resolved);
      this._yDomainMotion = createControlledMotion([], resolved);
    }
  }
  #containerWidth = derived(() => this.props.width ?? this._containerWidth);
  get containerWidth() {
    return this.#containerWidth();
  }
  set containerWidth($$value) {
    return this.#containerWidth($$value);
  }
  #containerHeight = derived(() => this.props.height ?? this._containerHeight);
  get containerHeight() {
    return this.#containerHeight();
  }
  set containerHeight($$value) {
    return this.#containerHeight($$value);
  }
  #sourceData = derived(() => {
    const propsData = this.props.data;
    if (propsData != null && (!Array.isArray(propsData) || propsData.length > 0)) {
      return propsData;
    }
    if (this.seriesState?.visibleSeriesData?.length) {
      return this.seriesState.visibleSeriesData;
    }
    return [];
  });
  /**
   * The colour column a mark named in its own `fill` / `stroke` — `<Circle fill="island">` — for a
   * chart that declared no `c` of its own.
   *
   * Only the domain and per-row lookups follow from this.  `cGroups` deliberately does not, so an
   * implied channel can't start naming a legend, filtering rows, or splitting a stack: those are
   * what `ChartState.data` is built from, and `data` is read while marks are still registering.
   * A colour never decides *which* marks render, so deriving one from the registry can't change
   * the set being registered — the same reason `flatData` can read it.
   */
  #impliedC = derived(() => {
    if (this.props.c != null) return void 0;
    const first = chartDataArray(this.#sourceData())[0];
    if (first == null) return void 0;
    let key;
    for (const { info } of this._markInfos) {
      const named2 = colorPropDataKey(info.color, first);
      if (named2 == null) continue;
      if (key != null && key !== named2) return void 0;
      key = named2;
    }
    return key;
  });
  #cChannel = derived(() => this.props.c ?? this.#impliedC());
  get cChannel() {
    return this.#cChannel();
  }
  set cChannel($$value) {
    return this.#cChannel($$value);
  }
  #cGroups = derived(() => {
    if (this.props.c == null) return null;
    const configured = this.props.series ?? [];
    const seriesNameThem = configured.length > 1 || configured.length === 1 && configured[0].key !== "default";
    if (seriesNameThem) return null;
    if (typeof this.props.c !== "string") return null;
    const domain = Array.isArray(this.cDomain) ? this.cDomain : null;
    const first = domain?.[0];
    return typeof first === "string" || typeof first === "boolean" ? domain : null;
  });
  get cGroups() {
    return this.#cGroups();
  }
  set cGroups($$value) {
    return this.#cGroups($$value);
  }
  #seriesLayout = derived(() => {
    const layout = this.props.seriesLayout ?? "auto";
    if (layout !== "auto") return layout;
    const first = chartDataArray(this.#sourceData())[0];
    for (const value2 of [this.props.y, this.props.x]) {
      if (Array.isArray(value2)) return "overlap";
      if (value2 != null && first != null && Array.isArray(accessor(value2)(first))) return "overlap";
    }
    const configured = this.props.series ?? [];
    const valueOf = this.#valueProp;
    if (valueOf == null && configured.length === 0) return "overlap";
    const namesLayers = configured.length > 1 || this.cGroups != null;
    return namesLayers ? "stackDiverging" : "overlap";
  });
  get seriesLayout() {
    return this.#seriesLayout();
  }
  set seriesLayout($$value) {
    return this.#seriesLayout($$value);
  }
  #isStacked = derived(() => {
    if (this.seriesState.stackLayout == null) return false;
    const marks = this._markInfos;
    if (marks.length === 0) return !this.seriesLayoutAuto;
    return marks.some(({ info }) => this.#drawsStack(info));
  });
  get isStacked() {
    return this.#isStacked();
  }
  set isStacked($$value) {
    return this.#isStacked($$value);
  }
  #drawsStack(info) {
    return !!info.stacks && (info.seriesKey != null || this.seriesState.stacksByCategory) && !(this.seriesLayoutAuto && info.data != null);
  }
  #seriesLayoutAuto = derived(() => (this.props.seriesLayout ?? "auto") === "auto");
  get seriesLayoutAuto() {
    return this.#seriesLayoutAuto();
  }
  set seriesLayoutAuto($$value) {
    return this.#seriesLayoutAuto($$value);
  }
  stackAccessorsFor(options) {
    const { seriesKey, ownData = false, stacksImplicitly = false } = options;
    if (this.series.stackLayout == null) return null;
    if (this.seriesLayoutAuto && (!stacksImplicitly || ownData)) return null;
    if (!seriesKey && !this.series.stacksByCategory) return null;
    return this.series.getStackAccessors(seriesKey);
  }
  /**
   * An area's bottom (`y0`) and top (`y1`), from the first of:
   * - the stack it's in (areas stack by nature, see `stackAccessorsFor()`)
   * - its series' value: a `[y0, y1]` pair, or its top over the baseline
   * - the chart's `y={[0, 1]}` pair (ex. rows from d3's `stack()`)
   * - the chart's `y` over the baseline (`yBaseline`, or the bottom of the y domain)
   *
   * So everything measuring an area (ex. `Labels`' `layout="shape"`) measures the one `Area` draws.
   */
  areaAccessorsFor(options) {
    const { seriesKey, ownData } = options;
    const stack2 = this.stackAccessorsFor({ seriesKey, ownData, stacksImplicitly: true });
    if (stack2) return { y0: stack2.y0, y1: stack2.y1 };
    const value2 = this.series.valueAccessor(seriesKey);
    if (Array.isArray(value2)) return { y0: accessor(value2[0]), y1: accessor(value2[1]) };
    const [bottom, top] = Array.isArray(this.config.y) ? this.config.y : [];
    return {
      y0: bottom === 0 ? (d) => this.y(d)[0] : () => this.props.yBaseline ?? min$1(this.yScale.domain()),
      y1: value2 ? accessor(value2) : top === 1 ? (d) => this.y(d)[1] : this.y
    };
  }
  /**
   * A value re-read against the stack — the top of `seriesKey`'s segment at `keyValue`.
   *
   * An annotation naming a series carries that series' own value, which is only where it's drawn
   * when nothing stacks.  Returns the value unchanged when no series is named, when the chart
   * isn't stacked, or when the stack holds nothing at that category — a facet panel or sub-band,
   * where the category alone can't say which stack is meant.
   */
  stackedValue(seriesKey, keyValue, value2) {
    if (seriesKey == null || !this.isStacked) return value2;
    return this.series.getStackValueAt(seriesKey, keyValue)?.[1] ?? value2;
  }
  #cKey = derived(
    /**
     * The row's key on the `c` channel — its legend swatch — or `null` when the chart's `series`
     * name the legend's items instead.  The category beside `cGet`'s color.
     *
     * `c` doubles as the series channel when nothing else divides the data — what colors the marks
     * groups them.  Marks fade and the legend hides against this the way they do against a series
     * key, so a legend backed by an ordinal `c` scale acts on what it names — as `PieChart` already
     * does with its slices.
     *
     * Distinct from `g`, which groups the *paths* a `Spline` / `Area` draws: a chart can set both
     * (`g="id"` with `c="group"`), and it's `c` the legend names.
     */
    () => this.cGroups ? (d) => this.c(d) : () => null
  );
  get cKey() {
    return this.#cKey();
  }
  set cKey($$value) {
    return this.#cKey($$value);
  }
  #data = derived(() => {
    const data = this.#sourceData();
    const selected = this.seriesState?.selectedKeys;
    if (!this.cGroups || !selected || selected.isEmpty() || !Array.isArray(data)) {
      return data;
    }
    return data.filter((d) => selected.isSelected(this.c(d)));
  });
  get data() {
    return this.#data();
  }
  set data($$value) {
    return this.#data($$value);
  }
  #flatData = derived(() => {
    const base = this.props.flatData ?? this.data;
    const extra = [];
    const seen = /* @__PURE__ */ new Set();
    for (const { info } of this._markInfos) {
      if (!info.data || seen.has(info.data)) continue;
      seen.add(info.data);
      const key = info.seriesKey ?? (typeof info.y === "string" ? info.y : void 0);
      if (key && this.seriesState?.series.some((s) => s.key === key && s.data === info.data)) continue;
      extra.push(...info.data);
    }
    if (extra.length === 0) return base;
    return [...base, ...extra];
  });
  get flatData() {
    return this.#flatData();
  }
  set flatData($$value) {
    return this.#flatData($$value);
  }
  #_xScaleProp = derived(() => {
    if (this.props.xScale) return this.props.xScale;
    if (this.props.xInterval) return time();
    if (this.props.bandPadding != null && this.valueAxis === "y") {
      return band().padding(this.props.bandPadding);
    }
    return autoScale(this.brushXDomain ?? this.props.xDomain ?? this.groupXDomain, this.flatData, this.x);
  });
  get _xScaleProp() {
    return this.#_xScaleProp();
  }
  set _xScaleProp($$value) {
    return this.#_xScaleProp($$value);
  }
  #_yScaleProp = derived(() => {
    if (this.props.yScale) return this.props.yScale;
    if (this.props.yInterval) return time();
    if (this.props.bandPadding != null && this.valueAxis === "x") {
      return band().padding(this.props.bandPadding);
    }
    return autoScale(this.brushYDomain ?? this.props.yDomain ?? this.groupYDomain, this.flatData, this.y);
  });
  get _yScaleProp() {
    return this.#_yScaleProp();
  }
  set _yScaleProp($$value) {
    return this.#_yScaleProp($$value);
  }
  #_zScaleProp = derived(() => {
    return this.props.zScale ?? autoScale(this.props.zDomain, this.flatData, this.props.z);
  });
  get _zScaleProp() {
    return this.#_zScaleProp();
  }
  set _zScaleProp($$value) {
    return this.#_zScaleProp($$value);
  }
  #_rScaleProp = derived(() => this.props.rScale ?? sqrt$1());
  get _rScaleProp() {
    return this.#_rScaleProp();
  }
  set _rScaleProp($$value) {
    return this.#_rScaleProp($$value);
  }
  #xRangeProp = derived(() => this.props.xRange ? this.props.xRange : this.props.radial ? [0, 2 * Math.PI] : void 0);
  get xRangeProp() {
    return this.#xRangeProp();
  }
  set xRangeProp($$value) {
    return this.#xRangeProp($$value);
  }
  #yRangeProp = derived(() => this.props.yRange ?? (this.props.radial ? ({ height }) => [0, height / 2] : void 0));
  get yRangeProp() {
    return this.#yRangeProp();
  }
  set yRangeProp($$value) {
    return this.#yRangeProp($$value);
  }
  #_xScaleRange = derived(() => {
    if (this.#transform()?.mode === "domain" && (this.#transform().axis === "x" || this.#transform().axis === "both") && isScaleBand(this._xScaleProp) && this.width > 0) {
      const { scale, translate } = this.#transform();
      return [translate.x, translate.x + this.width * scale];
    }
    return this.xRangeProp;
  });
  get _xScaleRange() {
    return this.#_xScaleRange();
  }
  set _xScaleRange($$value) {
    return this.#_xScaleRange($$value);
  }
  #_yScaleRange = derived(() => {
    if (this.#transform()?.mode === "domain" && (this.#transform().axis === "y" || this.#transform().axis === "both") && isScaleBand(this._yScaleProp) && this.height > 0) {
      const { scale, translate } = this.#transform();
      return [translate.y, translate.y + this.height * scale];
    }
    return this.yRangeProp;
  });
  get _yScaleRange() {
    return this.#_yScaleRange();
  }
  set _yScaleRange($$value) {
    return this.#_yScaleRange($$value);
  }
  #yReverse = derived(() => !isScaleBand(this._yScaleProp) && !isScaleTime(this._yScaleProp));
  get yReverse() {
    return this.#yReverse();
  }
  set yReverse($$value) {
    return this.#yReverse($$value);
  }
  resolveAccessor(axis) {
    const axisAccessor = axis === "x" ? this.props.x : this.props.y;
    if (axisAccessor) {
      return makeAccessor(axisAccessor);
    } else if (this.valueAxis === axis && this.seriesState && !this.seriesState.isDefaultSeries) {
      return accessor(this.seriesState.series.map((s) => s.value ?? s.key));
    }
    const markAxisKeys = [];
    for (const { info } of this._markInfos) {
      const markKey = axis === "x" ? info.x : info.y;
      if (typeof markKey === "string" && !markAxisKeys.includes(markKey)) {
        markAxisKeys.push(markKey);
      }
    }
    if (markAxisKeys.length > 0) {
      return accessor(markAxisKeys.length === 1 ? markAxisKeys[0] : markAxisKeys);
    }
    return makeAccessor(axisAccessor);
  }
  #x = derived(() => this.resolveAccessor("x"));
  get x() {
    return this.#x();
  }
  set x($$value) {
    return this.#x($$value);
  }
  #y = derived(() => this.resolveAccessor("y"));
  get y() {
    return this.#y();
  }
  set y($$value) {
    return this.#y($$value);
  }
  #z = derived(() => makeAccessor(this.props.z));
  get z() {
    return this.#z();
  }
  set z($$value) {
    return this.#z($$value);
  }
  #r = derived(() => makeAccessor(this.props.r));
  get r() {
    return this.#r();
  }
  set r($$value) {
    return this.#r($$value);
  }
  #c = derived(() => accessor(this.cChannel));
  get c() {
    return this.#c();
  }
  set c($$value) {
    return this.#c($$value);
  }
  #x1 = derived(() => makeAccessor(this.props.x1));
  get x1() {
    return this.#x1();
  }
  set x1($$value) {
    return this.#x1($$value);
  }
  #y1 = derived(() => makeAccessor(this.props.y1));
  get y1() {
    return this.#y1();
  }
  set y1($$value) {
    return this.#y1($$value);
  }
  #stackGroupBy = derived(() => {
    const facet = this.facetState.enabled ? this.facetState : null;
    const subBand = this.props.x1 != null ? this.x1 : this.props.y1 != null ? this.y1 : null;
    const row = this.valueAxis === "z" ? this.y : null;
    if (!facet && !subBand && !row) return void 0;
    return (d) => JSON.stringify([
      facet ? facetKey(facet.x?.(d), facet.y?.(d)) : null,
      subBand ? subBand(d) ?? null : null,
      row ? row(d) ?? null : null
    ]);
  });
  #filteredExtents = derived(() => filterObject(snapshot(this.props.extents ?? {})));
  get filteredExtents() {
    return this.#filteredExtents();
  }
  set filteredExtents($$value) {
    return this.#filteredExtents($$value);
  }
  #activeGetters = derived(() => ({ x: this.x, y: this.y, z: this.z, r: this.r }));
  get activeGetters() {
    return this.#activeGetters();
  }
  set activeGetters($$value) {
    return this.#activeGetters($$value);
  }
  paddingState = new PaddingState(() => this.props);
  get padding() {
    return this.paddingState.current;
  }
  /** @deprecated Use `paddingState.autoSides` */
  get autoPaddingSides() {
    return this.paddingState.autoSides;
  }
  #box = derived(() => {
    const top = this.padding.top;
    const right = this.containerWidth - this.padding.right;
    const bottom = this.containerHeight - this.padding.bottom;
    const left = this.padding.left;
    const width = right - left;
    const height = bottom - top;
    if (this.props.verbose === true) {
      if (width <= 0 && this.isMounted === true) {
        console.warn(`[LayerChart] Target div has zero or negative width (${width}). Did you forget to set an explicit width in CSS on the container?`);
      }
      if (height <= 0 && this.isMounted === true) {
        console.warn(`[LayerChart] Target div has zero or negative height (${height}). Did you forget to set an explicit width in CSS on the container?`);
      }
    }
    return { top, left, bottom, right, width, height };
  });
  get box() {
    return this.#box();
  }
  set box($$value) {
    return this.#box($$value);
  }
  facetState;
  get facet() {
    return this.facetState;
  }
  #facetBand = derived(
    /**
     * Whether the facet panel is the band the tooltip resolves to — `facet` mode, asked for.
     *
     * A band scale inside a panel groups the same way `x1` / `y1` do inside a band, so it can be
     * read either way: `band` resolves to a bar, and `facet` to the panel around it — the highlight
     * marking the whole panel and the tooltip listing its rows, which is what a group of a few bars
     * wants.  Asked for rather than inferred from the presence of `fx`, so that faceting a chart
     * doesn't quietly change what its tooltip points at.
     *
     * Configured series rule it back out: each row then carries the whole set rather than one
     * sub-band's share of it, so a band already *is* a row, and one rect over the panel would
     * resolve every hover in it to the panel's first row.
     */
    () => this.facetState.enabled && this.tooltip.mode === "facet" && this.seriesState.isDefaultSeries
  );
  get facetBand() {
    return this.#facetBand();
  }
  set facetBand($$value) {
    return this.#facetBand($$value);
  }
  #width = derived(() => this.facetState.width);
  get width() {
    return this.#width();
  }
  set width($$value) {
    return this.#width($$value);
  }
  #height = derived(() => this.facetState.height);
  get height() {
    return this.#height();
  }
  set height($$value) {
    return this.#height($$value);
  }
  #settings = defaultSettings;
  #view = derived(() => resolveView(this.props.view !== void 0 ? this.props.view : this.#settings.view));
  get view() {
    return this.#view();
  }
  set view($$value) {
    return this.#view($$value);
  }
  #isometric = derived(() => this.view?.type === "isometric" ? this.view.isometric : null);
  get isometric() {
    return this.#isometric();
  }
  set isometric($$value) {
    return this.#isometric($$value);
  }
  #viewOptions = derived(() => this.view?.options ?? null);
  #viewTransform = derived(() => !!this.view && !!this.props.transform?.mode && this.props.transform.mode !== "none" && (!this.props.geo?.projection || this.props.transform.mode === "canvas"));
  get viewTransform() {
    return this.#viewTransform();
  }
  set viewTransform($$value) {
    return this.#viewTransform($$value);
  }
  get isometricTransform() {
    return this.viewTransform && !!this.isometric;
  }
  /** The view's `rotate` / `tilt`, with its defaults */
  #propAngles = derived(() => {
    const options = this.#viewOptions() ?? {};
    const defaults = this.view?.type === "isometric" ? { rotate: -45, tilt: ISOMETRIC_TILT } : CAMERA_ANGLES;
    return {
      rotate: options.rotate ?? defaults.rotate,
      tilt: options.tilt ?? defaults.tilt
    };
  });
  /**
   * The angles eased by the view's `motion`, read once from the first view that has one (a chart
   * may start without a view).  `null` until then, following the angles as given.
   */
  #angles = null;
  /** The view's angles, eased by their `motion`; a transform rotates the view from these */
  get viewAngles() {
    return this.#angles?.current ?? this.#propAngles();
  }
  /** The `isometric` angles (see `viewAngles`) */
  get isometricAngles() {
    return this.viewAngles;
  }
  /**
   * Where the view is turned to: the transform's rotation while it drives the view, else the
   * view's angles.  What a 3D layer points its camera along.
   */
  get viewRotation() {
    const rotation = this.viewTransform ? this.transformState?.rotation : null;
    return rotation ? { rotate: rotation.x, tilt: rotation.y } : this.viewAngles;
  }
  /**
   * The resolved `isometric` options, with the transform's rotation when it drives the view.
   * `null` when the chart is flat.
   */
  #isometricOptions = derived(() => {
    const isometric = this.isometric;
    let options = this.view?.type === "isometric" ? this.view.options : null;
    if (!isometric || !options) return null;
    options = { ...options, ...this.viewRotation };
    if (typeof options.aspect === "number") return options;
    return {
      ...options,
      aspect: isometric.autoIsometricAspect({ scale: this._xScaleProp, domain: this._baseXDomain }, { scale: this._yScaleProp, domain: this._baseYDomain })
    };
  });
  /**
   * The translate keeping what's at the middle of the plot there as the `isometric` view turns
   * `from` one rotation `to` another (`x` the turn, `y` the tilt) under a pan and zoom, so a drag
   * turns the view about what's been panned to rather than the floor's centre.  The point it turns
   * about is halfway up the box, as the view is centred on the box (the floor and what rises off
   * it): unpanned, the box's middle, so the view turns in place however tall it is.
   */
  isometricPivot(from, to, translate, scale) {
    const isometric = this.isometric;
    const options = this.#isometricOptions();
    if (!isometric || !options) return translate;
    return isometric.isometricPivot(
      {
        options,
        box: this.box,
        footprint: this.#isometricFootprint(),
        depthAt: (floor) => this.#zDepthFor(floor)
      },
      from,
      to,
      translate,
      scale
    );
  }
  /** A radial chart draws a circle, which turns without growing — fit it as one */
  #isometricFootprint = derived(() => this.props.radial ? "disc" : "rect");
  #isometricFloor = derived(
    /**
     * The floor an `isometric` chart lays out on in place of the plot area, at the view's `aspect` so
     * resizing scales it rather than stretching it.  `null` when the chart is flat.
     */
    () => {
      const options = this.#isometricOptions();
      if (!options || !this.isometric) return null;
      return this.isometric.fitIsometricFloor(options, this.box.width, this.box.height, {
        footprint: this.#isometricFootprint(),
        depthAt: (floor) => this.#zDepthFor(floor)
      });
    }
  );
  get isometricFloor() {
    return this.#isometricFloor();
  }
  set isometricFloor($$value) {
    return this.#isometricFloor($$value);
  }
  #cameraFloor = derived(() => {
    const view = this.view;
    if (!view || view.type === "isometric") return null;
    return view.camera.floor(view.options, {
      box: this.box,
      radial: !!this.props.radial,
      projected: !!this.props.geo?.projection,
      x: () => ({ scale: this._xScaleProp, domain: this._baseXDomain }),
      y: () => ({ scale: this._yScaleProp, domain: this._baseYDomain })
    });
  });
  #plot = derived(() => this.isometricFloor ?? this.#cameraFloor() ?? { width: this.box.width, height: this.box.height });
  get plot() {
    return this.#plot();
  }
  set plot($$value) {
    return this.#plot($$value);
  }
  _viewFloorMatrix = null;
  _viewTurnRate = null;
  #isometricMatrix = derived(() => {
    const options = this.#isometricOptions();
    if (!options || !this.isometric) return null;
    return this.isometric.createIsometricMatrix(options, this.plot, this.box, { depth: this.zDepth, footprint: this.#isometricFootprint() });
  });
  get isometricMatrix() {
    return this.#isometricMatrix();
  }
  set isometricMatrix($$value) {
    return this.#isometricMatrix($$value);
  }
  #zDepthFor(floor) {
    if (!this.#hasHeight()) return 0;
    const range2 = this.props.zRange;
    const values = typeof range2 === "function" ? range2(floor) : range2 ?? [0, Math.min(floor.width, floor.height) / 2];
    const numbers2 = values.filter((v) => typeof v === "number");
    return numbers2.length ? Math.max(0, ...numbers2) : 0;
  }
  #isometricLift = derived(
    /**
     * Where raising a point by one pixel of `z` moves it on the flat plot (see `isometricLift`), or
     * `null` when the chart is flat.
     */
    () => {
      const options = this.#isometricOptions();
      return options && this.isometric ? this.isometric.isometricLift(options) : null;
    }
  );
  get isometricLift() {
    return this.#isometricLift();
  }
  set isometricLift($$value) {
    return this.#isometricLift($$value);
  }
  backToFront(items, at) {
    const list = [...items];
    const m = this.isometricMatrix;
    if (!m) return list;
    const depth = new Map(list.map((item) => {
      const [x2, y2] = at(item);
      return [item, m.b * x2 + m.d * y2];
    }));
    return list.sort((a, b) => depth.get(a) - depth.get(b));
  }
  /** Whether anything rises off the floor: a `z` channel, or a `zRange` for marks' own heights */
  #hasHeight = derived(() => this.props.z != null || this.props.zRange != null);
  #zDepth = derived(
    /** The tallest height in pixels anything rises off the floor: the top of the `z` range */
    () => {
      if (!this.#hasHeight()) return 0;
      const range2 = this.zScale.range().filter((v) => typeof v === "number");
      return range2.length ? Math.max(0, ...range2) : 0;
    }
  );
  get zDepth() {
    return this.#zDepth();
  }
  set zDepth($$value) {
    return this.#zDepth($$value);
  }
  #layerMatrix = derived(() => {
    const isometric = this.isometricMatrix;
    const transform = this.transform;
    if (transform.mode !== "canvas") return isometric;
    const { scale: k, translate } = transform;
    const zoom = { a: k, b: 0, c: 0, d: k, e: translate.x, f: translate.y };
    return isometric ? multiplyMatrix(zoom, isometric) : zoom;
  });
  /**
   * The matrix a layer draws through: the `canvas` pan and zoom, the `isometric` view, then the
   * layer's `center` translate (on the floor, so a radial chart turns with the rest).  `null` when
   * nothing applies.  Inverted, it maps a pointer back to the scales.
   */
  layerMatrix({ ignoreTransform = false, center = false } = {}) {
    const base = ignoreTransform ? null : this.#layerMatrix();
    const x2 = center === true || center === "x" ? this.width / 2 : 0;
    const y2 = center === true || center === "y" ? this.height / 2 : 0;
    if (!x2 && !y2) return base;
    const translate = { a: 1, b: 0, c: 0, d: 1, e: x2, f: y2 };
    return base ? multiplyMatrix(base, translate) : translate;
  }
  #extents = derived(() => {
    const scaleLookup = {
      x: { scale: this._xScaleProp, sort: this.props.xDomainSort },
      y: { scale: this._yScaleProp, sort: this.props.yDomainSort },
      z: { scale: this._zScaleProp, sort: this.props.zDomainSort },
      r: { scale: this._rScaleProp, sort: this.props.rDomainSort }
    };
    const getters = filterObject(this.activeGetters, this.filteredExtents);
    const activeScales = Object.fromEntries(Object.keys(getters).map((k) => [k, scaleLookup[k]]));
    if (Object.keys(getters).length > 0) {
      const calculatedExtents = calcScaleExtents(this.flatData, getters, activeScales);
      return { ...calculatedExtents, ...this.filteredExtents };
    } else {
      return {};
    }
  });
  get extents() {
    return this.#extents();
  }
  set extents($$value) {
    return this.#extents($$value);
  }
  _computeTransformDomain(baseDomain, translate, scale, dimension) {
    if (baseDomain.length < 2 || dimension <= 0) {
      return baseDomain;
    }
    const d0 = baseDomain[0];
    const d1 = baseDomain[1];
    const isDate = d0 instanceof Date;
    if (!isDate && typeof d0 !== "number") return baseDomain;
    const numMin = isDate ? d0.getTime() : d0;
    const numMax = isDate ? d1.getTime() : d1;
    const range2 = numMax - numMin;
    if (!isFinite(range2) || range2 === 0) return baseDomain;
    const f0 = -translate / scale / dimension;
    const f1 = (dimension - translate) / scale / dimension;
    const newMin = numMin + f0 * range2;
    const newMax = numMin + f1 * range2;
    return isDate ? [new Date(newMin), new Date(newMax)] : [newMin, newMax];
  }
  /**
   * Auto-derive baseline for an axis based on valueAxis.
   * The value axis gets baseline=0 (unless time scale), the category axis gets none.
   */
  _autoBaseline(axis) {
    const valueAxis = this.props.valueAxis;
    if (valueAxis == null || this.props.bandPadding == null) return void 0;
    if (valueAxis === axis) {
      const scale = axis === "x" ? this._xScaleProp : this._yScaleProp;
      return isScaleTime(scale) ? void 0 : 0;
    }
    return void 0;
  }
  /**
   * Every non-null value the visible series contribute to `axis`'s domain.
   *
   * Inlines what `data.flatMap(acc).filter((v) => v != null)` would do —
   * an array-valued accessor returns one array per datum, hence the single
   * level of flattening — to avoid the intermediate arrays.
   */
  #getAxisSeriesValues(axis) {
    const seriesState = this.seriesState;
    if (!seriesState || seriesState.isDefaultSeries) return [];
    const axisAccessor = axis === "x" ? this.props.x : this.props.y;
    const values = [];
    for (const s of seriesState.visibleSeries) {
      const acc = accessor(s.value ?? axisAccessor ?? s.key);
      for (const d of s.data ?? chartDataArray(this.data)) {
        const value2 = acc(d);
        if (Array.isArray(value2)) {
          for (const v of value2) if (v != null) values.push(v);
        } else if (value2 != null) {
          values.push(value2);
        }
      }
    }
    return values;
  }
  /**
   * Memoized per axis. `resolveDomain` re-runs whenever the registered marks
   * change — each `_markInfosVersion` bump — so recollecting these inline
   * made that cost O(series × rows) every time. Only the mark loop in
   * `resolveDomain` depends on `_markInfos`; these values don't, so the
   * repeated calls reuse them.
   */
  #xSeriesValues = derived(() => this.#getAxisSeriesValues("x"));
  #ySeriesValues = derived(() => this.#getAxisSeriesValues("y"));
  resolveDomain(axis) {
    const brushDomain = axis === "x" ? this.brushXDomain : this.brushYDomain;
    const propDomain = axis === "x" ? this.props.xDomain : this.props.yDomain;
    const groupDomain = axis === "x" ? this.groupXDomain : this.groupYDomain;
    const domain = brushDomain ?? (propDomain !== void 0 ? propDomain : groupDomain);
    const interval = axis === "x" ? this.props.xInterval : this.props.yInterval;
    const explicitBaseline = axis === "x" ? this.props.xBaseline : this.props.yBaseline;
    const baseline = explicitBaseline !== void 0 ? explicitBaseline : this._autoBaseline(axis);
    const axisAccessor = axis === "x" ? this.props.x : this.props.y;
    if (domain !== void 0) return domain;
    if (this.valueAxis === axis && this.seriesState) {
      if (this.isStacked) {
        const marks = this._markInfos;
        const stacked = this.seriesState.getStackedValues(chartDataArray(this.data));
        const beside = [];
        for (const { info } of marks) {
          if (this.#drawsStack(info)) continue;
          const markAccessor = axis === "y" ? info.y : info.x;
          if (!markAccessor) continue;
          const rows = info.data ?? chartDataArray(this.data);
          beside.push(...rows.flatMap(accessor(markAccessor)));
        }
        const values = beside.length ? [...stacked, ...beside].filter((v) => v != null) : stacked;
        if (values.length > 0) return extent(values);
      }
      if (!this.seriesState.isDefaultSeries) {
        const seriesValues = axis === "x" ? this.#xSeriesValues() : this.#ySeriesValues();
        const extraMarkValues = [];
        for (const { info } of this._markInfos) {
          if (!info.data) continue;
          const infoKey = info.seriesKey ?? (typeof info.y === "string" ? info.y : void 0);
          if (infoKey && this.seriesState.visibleSeries.some((s) => s.key === infoKey && s.data === info.data)) continue;
          const markAccessor = (axis === "y" ? info.y : info.x) ?? axisAccessor;
          if (markAccessor) {
            extraMarkValues.push(...info.data.flatMap(accessor(markAccessor)));
          }
        }
        const allValues = extraMarkValues.length ? [...seriesValues, ...extraMarkValues].filter((v) => v != null) : seriesValues;
        if (allValues.length > 0) {
          if (baseline != null) {
            return [
              min$1([baseline, min$1(allValues)]),
              max$1([baseline, max$1(allValues)])
            ];
          }
          return extent(allValues);
        }
      }
    }
    if (interval != null && Array.isArray(this.data) && this.data.length > 0) {
      const lastValue = accessor(axisAccessor)(this.data[this.data.length - 1]);
      return [null, interval.offset(lastValue)];
    }
    if (baseline != null && Array.isArray(this.data)) {
      const values = this.data.flatMap(accessor(axisAccessor));
      return [min$1([baseline, min$1(values)]), max$1([baseline, max$1(values)])];
    }
  }
  #_xDomain = derived(() => this.resolveDomain("x"));
  get _xDomain() {
    return this.#_xDomain();
  }
  set _xDomain($$value) {
    return this.#_xDomain($$value);
  }
  #_yDomain = derived(() => this.resolveDomain("y"));
  get _yDomain() {
    return this.#_yDomain();
  }
  set _yDomain($$value) {
    return this.#_yDomain($$value);
  }
  #_baseXDomain = derived(() => calcDomain("x", this.extents, this._xDomain));
  get _baseXDomain() {
    return this.#_baseXDomain();
  }
  set _baseXDomain($$value) {
    return this.#_baseXDomain($$value);
  }
  #_baseYDomain = derived(() => calcDomain("y", this.extents, this._yDomain));
  get _baseYDomain() {
    return this.#_baseYDomain();
  }
  set _baseYDomain($$value) {
    return this.#_baseYDomain($$value);
  }
  #_initialTransform = derived(() => {
    const zoom = this.#initialZoom ?? (this.props.transform?.initialDomain ? {
      brush: {
        x: this.props.transform.initialDomain.x ?? [null, null],
        y: this.props.transform.initialDomain.y ?? [null, null]
      },
      axis: this.props.transform.axis ?? "x"
    } : void 0);
    if (!zoom) return void 0;
    return transformForBrush(zoom.brush, zoom.axis, {
      xDomain: this._baseXDomain,
      yDomain: this._baseYDomain,
      width: this.width,
      height: this.height
    });
  });
  get _initialTransform() {
    return this.#_initialTransform();
  }
  set _initialTransform($$value) {
    return this.#_initialTransform($$value);
  }
  #transform = derived(() => {
    if (this.transformState) return this.transformState;
    const props = this.props.transform;
    const initial = this._initialTransform;
    if (!props || !initial) return void 0;
    return {
      mode: props.mode ?? "none",
      axis: props.axis ?? "both",
      scale: initial.scale,
      translate: initial.translate
    };
  });
  /**
   * The domain a `mode: 'domain'` transform narrows an axis to, at one of its two positions —
   * where it sits now, and where it is heading.  Any other mode leaves the axis alone.
   *
   * The two only differ while the transform itself animates (`transform.motion`).  Drawing follows
   * `'current'`, so the chart moves with the animation; anything sharing the domain follows
   * `'target'`, or it would publish every frame the animation passes through and have whoever
   * listens re-aim at each one.
   */
  #transformDomain(axis, at) {
    const base = axis === "x" ? this._baseXDomain : this._baseYDomain;
    const transform = this.#transform();
    if (transform?.mode !== "domain") return base;
    if (transform.axis !== axis && transform.axis !== "both") return base;
    const size = axis === "x" ? this.width : this.height;
    if (!(size > 0)) return base;
    const target = at === "target" && this.transformState ? this.transformState : null;
    const scale = target ? target.targetScale : transform.scale;
    const translate = target ? target.targetTranslate : transform.translate;
    return this._computeTransformDomain(base, translate[axis], scale, size);
  }
  #_targetXDomain = derived(() => this.#transformDomain("x", "current"));
  get _targetXDomain() {
    return this.#_targetXDomain();
  }
  set _targetXDomain($$value) {
    return this.#_targetXDomain($$value);
  }
  #_targetYDomain = derived(() => this.#transformDomain("y", "current"));
  get _targetYDomain() {
    return this.#_targetYDomain();
  }
  set _targetYDomain($$value) {
    return this.#_targetYDomain($$value);
  }
  #_transformTargetXDomain = derived(() => this.#transformDomain("x", "target"));
  get _transformTargetXDomain() {
    return this.#_transformTargetXDomain();
  }
  set _transformTargetXDomain($$value) {
    return this.#_transformTargetXDomain($$value);
  }
  #_transformTargetYDomain = derived(() => this.#transformDomain("y", "target"));
  get _transformTargetYDomain() {
    return this.#_transformTargetYDomain();
  }
  set _transformTargetYDomain($$value) {
    return this.#_transformTargetYDomain($$value);
  }
  #xDomain = derived(() => {
    if (this._xDomainMotion) {
      const animated = this._xDomainMotion.current;
      if (this._xDomainIsDate) {
        return animated.map((v) => new Date(v));
      }
      return animated;
    }
    return this._targetXDomain;
  });
  get xDomain() {
    return this.#xDomain();
  }
  set xDomain($$value) {
    return this.#xDomain($$value);
  }
  #yDomain = derived(() => {
    if (this._yDomainMotion) {
      const animated = this._yDomainMotion.current;
      if (this._yDomainIsDate) {
        return animated.map((v) => new Date(v));
      }
      return animated;
    }
    return this._targetYDomain;
  });
  get yDomain() {
    return this.#yDomain();
  }
  set yDomain($$value) {
    return this.#yDomain($$value);
  }
  #zDomain = derived(() => {
    if (this.props.zDomain === void 0 && this.valueAxis === "z" && this.isStacked) {
      const stacked = this.seriesState.getStackedValues(chartDataArray(this.data));
      if (stacked.length > 0) {
        const [min3, max3] = extent(stacked);
        return [Math.min(0, min3), Math.max(0, max3)];
      }
    }
    const domain = calcDomain("z", this.extents, this.props.zDomain);
    if (this.props.zDomain !== void 0) return domain;
    const marks = this.#markZExtent();
    if (!Array.isArray(domain) || domain.length !== 2) {
      return marks ? [Math.min(0, marks[0]), Math.max(0, marks[1])] : domain;
    }
    const [min2, max2] = domain;
    if (typeof min2 !== "number" || typeof max2 !== "number") return domain;
    return [
      Math.min(0, min2, marks?.[0] ?? min2),
      Math.max(0, max2, marks?.[1] ?? max2)
    ];
  });
  get zDomain() {
    return this.#zDomain();
  }
  set zDomain($$value) {
    return this.#zDomain($$value);
  }
  #markZExtent = derived(() => {
    let result = null;
    for (const { info } of this._markInfos) {
      const range2 = info.zExtent;
      if (!range2) continue;
      result = result ? [Math.min(result[0], range2[0]), Math.max(result[1], range2[1])] : [range2[0], range2[1]];
    }
    return result;
  });
  #rDomain = derived(() => calcDomain("r", this.extents, this.props.rDomain));
  get rDomain() {
    return this.#rDomain();
  }
  set rDomain($$value) {
    return this.#rDomain($$value);
  }
  #subBandDomain(value2) {
    const values = chartDataArray(this.data).map(value2);
    if (values.length > 0 && typeof values[0] === "number") {
      return extent(values);
    }
    return unique(values);
  }
  /**
   * An explicit `x1Domain` / `y1Domain`, with the sub-bands of hidden series dropped.
   *
   * A sub-band belongs to a series only when it *names* one: `seriesLayout="group"` puts series
   * keys in this domain, while `x1` / `y1` as a data accessor puts data values in it (and the
   * implicit `default` series names nothing at all).  Filtering values that were never series
   * keys empties the domain, leaving the sub-band scale with nothing to position bars against.
   */
  #visibleSubBandDomain(domain) {
    if (!Array.isArray(domain)) return domain;
    const seriesKeys = new Set(this.seriesState.series.map((s) => s.key));
    if (seriesKeys.size === 0) return domain;
    const visibleKeys = new Set(this.seriesState.visibleSeries.map((s) => s.key));
    return domain.filter((key) => !seriesKeys.has(key) || visibleKeys.has(key));
  }
  #x1Domain = derived(() => {
    if (this.props.x1Domain) {
      return this.#visibleSubBandDomain(this.props.x1Domain);
    }
    if (this.x1) {
      return this.#subBandDomain(this.x1);
    }
    if (this.seriesLayout === "group" && this.valueAxis === "y") {
      return this.seriesState.visibleSeries.map((s) => s.key);
    }
    return void 0;
  });
  get x1Domain() {
    return this.#x1Domain();
  }
  set x1Domain($$value) {
    return this.#x1Domain($$value);
  }
  #y1Domain = derived(() => {
    if (this.props.y1Domain) {
      return this.#visibleSubBandDomain(this.props.y1Domain);
    }
    if (this.y1) {
      return this.#subBandDomain(this.y1);
    }
    if (this.seriesLayout === "group" && this.valueAxis === "x") {
      return this.seriesState.visibleSeries.map((s) => s.key);
    }
    return void 0;
  });
  get y1Domain() {
    return this.#y1Domain();
  }
  set y1Domain($$value) {
    return this.#y1Domain($$value);
  }
  #cDomain = derived(() => {
    if (this.props.cDomain) return this.props.cDomain;
    const values = chartDataArray(this.#sourceData()).map(this.c);
    if (values.length > 0 && typeof values[0] === "number") {
      return extent(values);
    }
    return unique(values);
  });
  get cDomain() {
    return this.#cDomain();
  }
  set cDomain($$value) {
    return this.#cDomain($$value);
  }
  #snappedPadding = derived(() => snapshot(this.props.xPadding));
  get snappedPadding() {
    return this.#snappedPadding();
  }
  set snappedPadding($$value) {
    return this.#snappedPadding($$value);
  }
  #floorScale = derived(() => {
    const floor = this.isometricFloor;
    if (!floor || !this.box.width || !this.box.height) return 1;
    return Math.max(floor.width / this.box.width, floor.height / this.box.height);
  });
  get floorScale() {
    return this.#floorScale();
  }
  set floorScale($$value) {
    return this.#floorScale($$value);
  }
  #xPadding = derived(() => scaleFloorPadding(this.snappedPadding, this.floorScale));
  #yPadding = derived(() => scaleFloorPadding(this.props.yPadding, this.floorScale));
  #snappedExtents = derived(() => snapshot(this.extents));
  get snappedExtents() {
    return this.#snappedExtents();
  }
  set snappedExtents($$value) {
    return this.#snappedExtents($$value);
  }
  #xScale = derived(() => createChartScale("x", {
    scale: this._xScaleProp,
    domain: this.xDomain,
    padding: this.#xPadding(),
    nice: this.xNice,
    reverse: this.props.xReverse ?? false,
    percentRange: this.props.percentRange ?? false,
    range: this._xScaleRange,
    height: this.height,
    width: this.width,
    extents: this.snappedExtents
  }));
  get xScale() {
    return this.#xScale();
  }
  set xScale($$value) {
    return this.#xScale($$value);
  }
  #xGet = derived(() => createGetter(this.x, this.xScale));
  get xGet() {
    return this.#xGet();
  }
  set xGet($$value) {
    return this.#xGet($$value);
  }
  #yScale = derived(() => createChartScale("y", {
    scale: this._yScaleProp,
    domain: this.yDomain,
    padding: this.#yPadding(),
    nice: this.yNice,
    reverse: this.yReverse,
    percentRange: this.props.percentRange ?? false,
    range: this._yScaleRange,
    height: this.height,
    width: this.width,
    extents: this.filteredExtents
  }));
  get yScale() {
    return this.#yScale();
  }
  set yScale($$value) {
    return this.#yScale($$value);
  }
  #yGet = derived(() => createGetter(this.y, this.yScale));
  get yGet() {
    return this.#yGet();
  }
  set yGet($$value) {
    return this.#yGet($$value);
  }
  #baseXScale = derived(() => createChartScale("x", {
    scale: this._xScaleProp,
    domain: this._baseXDomain,
    padding: this.#xPadding(),
    nice: this.xNice,
    reverse: this.props.xReverse ?? false,
    percentRange: this.props.percentRange ?? false,
    range: this.xRangeProp,
    height: this.height,
    width: this.width,
    extents: this.snappedExtents
  }));
  get baseXScale() {
    return this.#baseXScale();
  }
  set baseXScale($$value) {
    return this.#baseXScale($$value);
  }
  #baseYScale = derived(() => createChartScale("y", {
    scale: this._yScaleProp,
    domain: this._baseYDomain,
    padding: this.#yPadding(),
    nice: this.yNice,
    reverse: this.yReverse,
    percentRange: this.props.percentRange ?? false,
    range: this.yRangeProp,
    height: this.height,
    width: this.width,
    extents: this.filteredExtents
  }));
  get baseYScale() {
    return this.#baseYScale();
  }
  set baseYScale($$value) {
    return this.#baseYScale($$value);
  }
  #zScale = derived(() => createChartScale("z", {
    scale: this._zScaleProp,
    domain: this.zDomain,
    padding: this.props.zPadding,
    nice: this.props.zNice ?? false,
    reverse: this.props.zReverse ?? false,
    percentRange: this.props.percentRange ?? false,
    range: this.props.zRange,
    height: this.height,
    width: this.width,
    extents: this.filteredExtents
  }));
  get zScale() {
    return this.#zScale();
  }
  set zScale($$value) {
    return this.#zScale($$value);
  }
  #zGet = derived(() => createGetter(this.z, this.zScale));
  get zGet() {
    return this.#zGet();
  }
  set zGet($$value) {
    return this.#zGet($$value);
  }
  #zStack = derived(() => this.valueAxis === "z" ? this.stackAccessorsFor({ stacksImplicitly: true })?.value ?? null : null);
  heightOf(d, z) {
    if (Array.isArray(z)) return z;
    if (z != null) return [0, resolveDataProp(z, d, this.zScale, 0)];
    const value2 = this.#zStack()?.(d) ?? this.z(d);
    const pixels = (v) => Number(this.zScale(Number(v) || 0)) || 0;
    return Array.isArray(value2) ? [pixels(value2[0]), pixels(value2[1])] : [0, pixels(value2)];
  }
  #rScale = derived(() => createChartScale("r", {
    scale: this._rScaleProp,
    domain: this.rDomain,
    padding: this.props.rPadding,
    nice: this.props.rNice ?? false,
    reverse: this.props.rReverse ?? false,
    percentRange: this.props.percentRange ?? false,
    range: this.props.rRange,
    height: this.height,
    width: this.width,
    extents: this.filteredExtents
  }));
  get rScale() {
    return this.#rScale();
  }
  set rScale($$value) {
    return this.#rScale($$value);
  }
  #rGet = derived(() => createGetter(this.r, this.rScale));
  get rGet() {
    return this.#rGet();
  }
  set rGet($$value) {
    return this.#rGet($$value);
  }
  #x1Scale = derived(() => {
    if (this.props.x1Range) {
      return createScale(this.props.x1Scale ?? autoScale(this.props.x1Domain, this.flatData, this.props.x1), this.x1Domain, this.props.x1Range, { xScale: this.xScale, width: this.width, height: this.height });
    }
    if (this.seriesLayout === "group" && this.valueAxis === "y" && this.x1Domain) {
      const groupPadding = this.props.groupPadding ?? 0;
      return createScale(band().padding(groupPadding), this.x1Domain, ({ xScale }) => [0, xScale.bandwidth()], { xScale: this.xScale, width: this.width, height: this.height });
    }
    return null;
  });
  get x1Scale() {
    return this.#x1Scale();
  }
  set x1Scale($$value) {
    return this.#x1Scale($$value);
  }
  #x1Get = derived(() => this.x1 ? createGetter(this.x1, this.x1Scale) : null);
  get x1Get() {
    return this.#x1Get();
  }
  set x1Get($$value) {
    return this.#x1Get($$value);
  }
  #y1Scale = derived(() => {
    if (this.props.y1Range) {
      return createScale(this.props.y1Scale ?? autoScale(this.props.y1Domain, this.flatData, this.props.y1), this.y1Domain, this.props.y1Range, { yScale: this.yScale, width: this.width, height: this.height });
    }
    if (this.seriesLayout === "group" && this.valueAxis === "x" && this.y1Domain) {
      const groupPadding = this.props.groupPadding ?? 0;
      return createScale(band().padding(groupPadding), this.y1Domain, ({ yScale }) => [0, yScale.bandwidth()], { yScale: this.yScale, width: this.width, height: this.height });
    }
    return null;
  });
  get y1Scale() {
    return this.#y1Scale();
  }
  set y1Scale($$value) {
    return this.#y1Scale($$value);
  }
  #y1Get = derived(() => this.y1 ? createGetter(this.y1, this.y1Scale) : null);
  get y1Get() {
    return this.#y1Get();
  }
  set y1Get($$value) {
    return this.#y1Get($$value);
  }
  #cScale = derived(() => {
    if (this.props.cScale || this.props.cRange) {
      return createScale(this.props.cScale ?? ordinal(), this.cDomain, this.props.cRange, { width: this.width, height: this.height });
    }
    return this.seriesState?.cScale ?? null;
  });
  get cScale() {
    return this.#cScale();
  }
  set cScale($$value) {
    return this.#cScale($$value);
  }
  #cGet = derived(() => (d) => this.cScale?.(this.c(d)));
  get cGet() {
    return this.#cGet();
  }
  set cGet($$value) {
    return this.#cGet($$value);
  }
  #xDomainPossiblyNice = derived(() => this.xScale.domain());
  get xDomainPossiblyNice() {
    return this.#xDomainPossiblyNice();
  }
  set xDomainPossiblyNice($$value) {
    return this.#xDomainPossiblyNice($$value);
  }
  #yDomainPossiblyNice = derived(() => this.yScale.domain());
  get yDomainPossiblyNice() {
    return this.#yDomainPossiblyNice();
  }
  set yDomainPossiblyNice($$value) {
    return this.#yDomainPossiblyNice($$value);
  }
  #zDomainPossiblyNice = derived(() => this.zScale.domain());
  get zDomainPossiblyNice() {
    return this.#zDomainPossiblyNice();
  }
  set zDomainPossiblyNice($$value) {
    return this.#zDomainPossiblyNice($$value);
  }
  #rDomainPossiblyNice = derived(() => this.rScale.domain());
  get rDomainPossiblyNice() {
    return this.#rDomainPossiblyNice();
  }
  set rDomainPossiblyNice($$value) {
    return this.#rDomainPossiblyNice($$value);
  }
  #xRange = derived(() => {
    if (this.#transform()?.mode === "domain" && (this.#transform().axis === "x" || this.#transform().axis === "both") && isScaleBand(this._xScaleProp)) {
      return getRange(this.baseXScale);
    }
    return getRange(this.xScale);
  });
  get xRange() {
    return this.#xRange();
  }
  set xRange($$value) {
    return this.#xRange($$value);
  }
  #yRange = derived(() => {
    if (this.#transform()?.mode === "domain" && (this.#transform().axis === "y" || this.#transform().axis === "both") && isScaleBand(this._yScaleProp)) {
      return getRange(this.baseYScale);
    }
    return getRange(this.yScale);
  });
  get yRange() {
    return this.#yRange();
  }
  set yRange($$value) {
    return this.#yRange($$value);
  }
  #zRange = derived(() => getRange(this.zScale));
  get zRange() {
    return this.#zRange();
  }
  set zRange($$value) {
    return this.#zRange($$value);
  }
  #rRange = derived(() => getRange(this.rScale));
  get rRange() {
    return this.#rRange();
  }
  set rRange($$value) {
    return this.#rRange($$value);
  }
  #aspectRatio = derived(() => this.width / this.height);
  get aspectRatio() {
    return this.#aspectRatio();
  }
  set aspectRatio($$value) {
    return this.#aspectRatio($$value);
  }
  get percentRange() {
    return this.props.percentRange ?? false;
  }
  get xNice() {
    if (this.props.xNice !== void 0) return this.props.xNice;
    return this.props.valueAxis === "x";
  }
  get yNice() {
    if (this.props.yNice !== void 0) return this.props.yNice;
    return this.props.valueAxis === "y";
  }
  get zNice() {
    return this.props.zNice ?? false;
  }
  get rNice() {
    return this.props.rNice ?? false;
  }
  get xDomainSort() {
    return this.props.xDomainSort ?? false;
  }
  get yDomainSort() {
    return this.props.yDomainSort ?? false;
  }
  get zDomainSort() {
    return this.props.zDomainSort ?? false;
  }
  get rDomainSort() {
    return this.props.rDomainSort ?? false;
  }
  get xReverse() {
    return this.props.xReverse ?? false;
  }
  get zReverse() {
    return this.props.zReverse ?? false;
  }
  get rReverse() {
    return this.props.rReverse ?? false;
  }
  get xPadding() {
    return this.props.xPadding;
  }
  get yPadding() {
    return this.props.yPadding;
  }
  get zPadding() {
    return this.props.zPadding;
  }
  get rPadding() {
    return this.props.rPadding;
  }
  get cRange() {
    return this.props.cRange;
  }
  get x1Range() {
    return this.props.x1Range;
  }
  get y1Range() {
    return this.props.y1Range;
  }
  get xInterval() {
    return this.props.xInterval ?? null;
  }
  get yInterval() {
    return this.props.yInterval ?? null;
  }
  get radial() {
    return this.props.radial ?? false;
  }
  /** The chart's accessor for its value axis */
  get #valueProp() {
    const axis = this.valueAxis;
    return axis === "y" ? this.props.y : axis === "z" ? this.props.z : this.props.x;
  }
  get valueAxis() {
    return this.props.valueAxis ?? (this.props.yScale && isScaleBand(this.props.yScale) ? "x" : this.props.xScale && isScaleBand(this.props.xScale) ? "y" : "y");
  }
  // Fallback objects for when state hasn't been initialized yet
  static #fallbackTooltip = {
    x: 0,
    y: 0,
    data: null,
    series: [],
    config: {},
    isHoveringTooltipArea: false,
    isHoveringTooltipContent: false,
    mode: "manual",
    show: () => {
    },
    hide: () => {
    }
  };
  /**
   * Stands in for `TransformState` until `TransformContext` has loaded, so a chart driven from the
   * outside doesn't have to wait for it.  Carries every method the transform documents — one that
   * is missing throws rather than doing nothing, which is the opposite of the point.
   */
  static #fallbackTransform = {
    mode: "none",
    scale: 1,
    translate: { x: 0, y: 0 },
    moving: false,
    dragging: false,
    setScale: () => {
    },
    setTranslate: () => {
    },
    setScrollMode: () => {
    },
    reset: () => {
    },
    zoomIn: () => {
    },
    zoomOut: () => {
    },
    zoomTo: () => {
    },
    scaleTo: () => {
    },
    translateCenter: () => {
    }
  };
  static #fallbackSeries = {
    series: [],
    visibleSeries: [],
    highlightKey: null,
    highlightSource: null,
    setHighlight: () => {
    },
    isVisible: () => true,
    isHighlighted: () => false,
    isDefaultSeries: true,
    allSeriesData: [],
    allSeriesColors: [],
    cScale: null,
    selectedKeys: { current: [], isEmpty: () => true, isSelected: () => false }
  };
  static #fallbackBrush = {
    x: [null, null],
    y: [null, null],
    active: false,
    axis: "x",
    handleSize: 0,
    range: { x: 0, y: 0, width: 0, height: 0 },
    reset: () => {
    },
    selectAll: () => {
    },
    move: () => {
    },
    // No selection yet, so nothing is excluded — matches an inactive brush
    contains: () => true
  };
  // TODO: We also expose context states directly as well for `bind:` for each context (TooltipContext, GeoContext, etc).
  get tooltip() {
    return this.tooltipState ?? ChartState.#fallbackTooltip;
  }
  get geo() {
    return this.geoState;
  }
  get brush() {
    return this.brushState ?? ChartState.#fallbackBrush;
  }
  get transform() {
    return this.transformState ?? ChartState.#fallbackTransform;
  }
  get series() {
    return this.seriesState ?? ChartState.#fallbackSeries;
  }
  /**
   * Zoom the chart to a brushed region, converting the selection to transform scale/translate.
   * Used by integrated brush mode when `transform.mode === 'domain'`.
   */
  zoomToBrush(brush, axis = "x") {
    if (!this.transformState) {
      this.#initialZoom = { brush, axis };
      return;
    }
    const transform = transformForBrush(brush, axis, {
      xDomain: this._baseXDomain,
      yDomain: this._baseYDomain,
      width: this.width,
      height: this.height
    });
    if (!transform) return;
    this.transform.setScale(transform.scale);
    const applied = this.transform.targetScale ?? transform.scale;
    const ratio = transform.scale === 0 ? 1 : applied / transform.scale;
    this.transform.setTranslate({
      x: transform.translate.x * ratio,
      y: transform.translate.y * ratio
    });
  }
  get config() {
    return {
      x: this.props.x,
      y: this.props.y,
      z: this.props.z,
      r: this.props.r,
      c: this.props.c,
      x1: this.props.x1,
      y1: this.props.y1,
      xDomain: this._xDomain,
      yDomain: this._yDomain,
      zDomain: this.props.zDomain,
      rDomain: this.props.rDomain,
      x1Domain: this.props.x1Domain,
      y1Domain: this.props.y1Domain,
      cDomain: this.props.cDomain,
      xRange: this.props.xRange,
      yRange: this.props.yRange,
      zRange: this.props.zRange,
      rRange: this.props.rRange,
      cRange: this.props.cRange,
      x1Range: this.props.x1Range,
      y1Range: this.props.y1Range
    };
  }
}
function Chart_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ChartChildren: ChartChildren2,
      ref: refProp = void 0,
      context: contextProp = void 0,
      $$slots,
      $$events,
      ...props
    } = $$props;
    let ssr = derived(() => fallback(props.ssr, false)), pointerEvents = derived(() => fallback(props.pointerEvents, true)), width = derived(() => props.width), height = derived(() => props.height), position = derived(() => fallback(props.position, "relative")), children = derived(() => props.children), tooltipContext = derived(() => props.tooltipContext), transform = derived(() => props.transform), brush = derived(() => props.brush), clip = derived(() => fallback(props.clip, false)), onTooltipClick = derived(() => props.onTooltipClick), className = derived(() => props.class), restProps = derived(() => exclude_from_object(props, [
      "ssr",
      "pointerEvents",
      "width",
      "height",
      "position",
      "children",
      "geo",
      "tooltipContext",
      "transform",
      "onTransform",
      "ondragend",
      "ondragstart",
      "brush",
      "group",
      "groupOptions",
      "motion",
      "debug",
      "clip",
      "onTooltipClick",
      "class"
    ]));
    const settings = getSettings();
    const chartState = new ChartState(props, settings);
    contextProp = chartState;
    setChartContext(chartState);
    setGeoContext(chartState.geoState);
    getChartGroup();
    let TransformContext = void 0;
    let BrushContext = void 0;
    const needsMeasure = derived(() => typeof window !== "undefined" && (width() == null || height() == null));
    function body($$renderer3) {
      if (ChartChildren2) {
        $$renderer3.push("<!--[0-->");
        if (ChartChildren2) {
          $$renderer3.push("<!--[-->");
          ChartChildren2($$renderer3, spread_props([
            { children: children(), tooltipContext: tooltipContext() },
            restProps()
          ]));
          $$renderer3.push("<!--]-->");
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push("<!--]-->");
        }
      } else {
        $$renderer3.push("<!--[-1-->");
        children()?.($$renderer3, { context: chartState });
        $$renderer3.push(`<!---->`);
      }
      $$renderer3.push(`<!--]-->`);
    }
    function inner($$renderer3) {
      if (brush() && BrushContext) ;
      else {
        $$renderer3.push("<!--[-1-->");
        TooltipContext($$renderer3, spread_props([
          { onclick: onTooltipClick() },
          getObjectOrNull(tooltipContext()),
          {
            get state() {
              return chartState.tooltipState;
            },
            set state($$value) {
              chartState.tooltipState = $$value;
              $$settled = false;
            },
            children: ($$renderer4) => {
              body($$renderer4);
            },
            $$slots: { default: true }
          }
        ]));
      }
      $$renderer3.push(`<!--]-->`);
    }
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (ssr() === true || typeof window !== "undefined") {
        $$renderer3.push(`<!--[0--><div${attributes(
          {
            class: clsx(["lc-root-container", className()]),
            ...restProps()
          },
          "svelte-17lovb4",
          void 0,
          {
            position,
            top: position() === "absolute" ? 0 : null,
            right: position() === "absolute" ? 0 : null,
            bottom: position() === "absolute" ? 0 : null,
            left: position() === "absolute" ? 0 : null,
            "pointer-events": pointerEvents() === false ? "none" : null,
            overflow: clip() ? "hidden" : null,
            width: width() ? `${width()}px` : "100%",
            height: height() ? `${height()}px` : "100%"
          }
        )}>`);
        if (!needsMeasure() || chartState.isMeasured) {
          $$renderer3.push("<!--[0-->");
          if (transform() && TransformContext) ;
          else {
            $$renderer3.push("<!--[-1-->");
            inner($$renderer3);
          }
          $$renderer3.push(`<!--]-->`);
        } else {
          $$renderer3.push("<!--[-1-->");
        }
        $$renderer3.push(`<!--]--></div>`);
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]-->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp, context: contextProp });
  });
}
function FacetAxis_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { Axis: Axis2, Group: Group2 } = $$props;
    const ctx = getChartContext();
    const panel = getFacetPanel();
    const isFirstPanel2 = derived(() => {
      const current = panel?.();
      return current == null || current.column === 0 && current.row === 0;
    });
    setFacetPanel(void 0);
    const axis = derived(() => ctx.props.facet?.axis ?? true);
    const axisProps = derived(() => getObjectOrNull(axis()));
    if (ctx.facet.enabled && axis() !== false && isFirstPanel2()) {
      $$renderer2.push("<!--[0-->");
      if (ctx.facet.xScale && ctx.facet.xDomain.length > 1) {
        $$renderer2.push("<!--[0-->");
        if (Axis2) {
          $$renderer2.push("<!--[-->");
          Axis2($$renderer2, spread_props([
            {
              placement: "top",
              scale: ctx.facet.xScale,
              ticks: ctx.facet.xDomain,
              tickLength: 0,
              tickLabelProps: { dy: -8 },
              rule: false,
              class: "lc-facet-axis-x"
            },
            axisProps()
          ]));
          $$renderer2.push("<!--]-->");
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push("<!--]-->");
        }
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (ctx.facet.yScale && ctx.facet.yDomain.length > 1) {
        $$renderer2.push("<!--[0-->");
        if (Group2) {
          $$renderer2.push("<!--[-->");
          Group2($$renderer2, {
            x: ctx.plot.width - ctx.facet.width,
            children: ($$renderer3) => {
              if (Axis2) {
                $$renderer3.push("<!--[-->");
                Axis2($$renderer3, spread_props([
                  {
                    placement: "right",
                    scale: ctx.facet.yScale,
                    ticks: ctx.facet.yDomain,
                    tickLength: 0,
                    tickLabelProps: { dx: 8 },
                    rule: false,
                    class: "lc-facet-axis-y"
                  },
                  axisProps()
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            },
            $$slots: { default: true }
          });
          $$renderer2.push("<!--]-->");
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push("<!--]-->");
        }
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function occlude(items, bounds, options = {}) {
  const { priority, padding = 0 } = options;
  const ordered = priority ? [...items].sort(sortFunc(priority, "desc")) : items;
  const kept = [];
  const keptRects = [];
  for (const item of ordered) {
    const r = bounds(item);
    let occluded = false;
    for (const k of keptRects) {
      if (r.x - padding < k.x + k.width && r.x + r.width + padding > k.x && r.y - padding < k.y + k.height && r.y + r.height + padding > k.y) {
        occluded = true;
        break;
      }
    }
    if (!occluded) {
      kept.push(item);
      keptRects.push(r);
    }
  }
  return kept;
}
function getDurationFormat(duration, options = {
  multiline: false
}) {
  const { multiline = false, placement = "bottom" } = options;
  return function(date2, i) {
    let result = "";
    if (+duration >= +new Duration({ duration: { years: 1 } })) {
      result = format$1(date2, "year");
    } else if (+duration >= +new Duration({ duration: { days: 28 } })) {
      const isFirst = i === 0 || +timeYear.floor(date2) === +date2;
      if (multiline) {
        result = [format$1(date2, "month", { variant: "short" }), isFirst && format$1(date2, "year")];
      } else {
        result = format$1(date2, "month", { variant: "short" }) + (isFirst ? ` '${format$1(date2, "year", { variant: "short" })}` : "");
      }
    } else if (+duration >= +new Duration({ duration: { days: 1 } })) {
      const isFirst = i === 0 || date2.getDate() <= duration.days;
      if (multiline) {
        result = [
          format$1(date2, "custom", { custom: DateToken.DayOfMonth_numeric }),
          isFirst && format$1(date2, "month", { variant: "short" })
        ];
      } else {
        result = format$1(date2, "day", { variant: "short" });
      }
    } else if (+duration >= +new Duration({ duration: { hours: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date2) === +date2;
      if (multiline) {
        result = [
          format$1(date2, "custom", { custom: DateToken.Hour_numeric }),
          isFirst && format$1(date2, "day", { variant: "short" })
        ];
      } else {
        result = isFirst ? format$1(date2, "day", { variant: "short" }) : format$1(date2, "custom", { custom: DateToken.Hour_numeric });
      }
    } else if (+duration >= +new Duration({ duration: { minutes: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date2) === +date2;
      if (multiline) {
        result = [
          format$1(date2, "time", { variant: "short" }),
          isFirst && format$1(date2, "day", { variant: "short" })
        ];
      } else {
        result = format$1(date2, "time", { variant: "short" });
      }
    } else if (+duration >= +new Duration({ duration: { seconds: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date2) === +date2;
      result = [
        format$1(date2, "time"),
        multiline && isFirst && format$1(date2, "day", { variant: "short" })
      ];
    } else if (+duration >= +new Duration({ duration: { milliseconds: 1 } })) {
      const isFirst = i === 0 || +timeDay.floor(date2) === +date2;
      result = [
        format$1(date2, "custom", {
          custom: [
            DateToken.Hour_2Digit,
            DateToken.Minute_2Digit,
            DateToken.Second_2Digit,
            DateToken.MiliSecond_3,
            DateToken.Hour_woAMPM
          ]
        }),
        multiline && isFirst && format$1(date2, "day", { variant: "short" })
      ];
    } else {
      result = date2.toString();
    }
    if (Array.isArray(result)) {
      switch (placement) {
        case "top":
          return result.filter(Boolean).reverse().join("\n");
        case "bottom":
          return result.filter(Boolean).join("\n");
        case "left":
          return result.filter(Boolean).reverse().join(" ");
        case "right":
          return result.filter(Boolean).join(" ");
        default:
          return result.filter(Boolean).join("\n");
      }
    } else {
      return result;
    }
  };
}
function autoTickVals(scale, ticks2, count) {
  if (Array.isArray(ticks2))
    return ticks2;
  if (typeof ticks2 === "function")
    return ticks2(scale) ?? [];
  if (isLiteralObject(ticks2) && "interval" in ticks2) {
    if (ticks2.interval === null || !("ticks" in scale) || typeof scale.ticks !== "function") {
      return [];
    }
    return scale.ticks(ticks2.interval);
  }
  if (isScaleBand(scale)) {
    const domain = scale.domain();
    const resolvedCount = typeof ticks2 === "number" ? ticks2 : count;
    if (resolvedCount != null && resolvedCount < domain.length) {
      const step2 = Math.max(1, Math.ceil(domain.length / resolvedCount));
      return domain.filter((_, i) => i % step2 === 0);
    }
    return domain;
  }
  if (scale.ticks && typeof scale.ticks === "function") {
    return scale.ticks(count ?? (typeof ticks2 === "number" ? ticks2 : void 0));
  }
  return [];
}
function filterTicksByFormat(tickVals, formatType, options = {}) {
  const utc = options.utc ?? false;
  const type = isLiteralObject(formatType) ? formatType.type : formatType;
  const yearInterval = utc ? utcYear : timeYear;
  const dayInterval = utc ? utcDay : timeDay;
  const hourInterval = utc ? utcHour : timeHour;
  const minuteInterval = utc ? utcMinute : timeMinute;
  const secondInterval = utc ? second : second;
  const millisecondInterval = utc ? millisecond : millisecond;
  const onBoundary = (interval) => (val) => +interval.floor(val) === +val;
  if (type === "integer") {
    return tickVals.filter(Number.isInteger);
  } else if (type === "year" || type === PeriodType.CalendarYear) {
    return tickVals.filter(onBoundary(yearInterval));
  } else if (type === "month" || type === PeriodType.Month || type === PeriodType.MonthYear) {
    return tickVals.filter((val) => (utc ? val.getUTCDate() : val.getDate()) < 7);
  } else if (type === "day" || type === PeriodType.Day) {
    return tickVals.filter(onBoundary(dayInterval));
  } else if (type === "hour" || type === PeriodType.Hour) {
    return tickVals.filter(onBoundary(hourInterval));
  } else if (type === "minute" || type === PeriodType.Minute) {
    return tickVals.filter(onBoundary(minuteInterval));
  } else if (type === "second" || type === PeriodType.Second) {
    return tickVals.filter(onBoundary(secondInterval));
  } else if (type === "millisecond" || type === PeriodType.Millisecond) {
    return tickVals.filter(onBoundary(millisecondInterval));
  }
  return tickVals;
}
function autoTickFormat(options) {
  const { scale, ticks: ticks2, count, formatType, multiline, placement } = options;
  if (formatType) {
    if (isScaleUtc(scale)) {
      const config = isLiteralObject(formatType) ? formatType : { type: formatType };
      return (tick) => (
        // @ts-expect-error - improve types
        format$1(tick, { ...config, options: { ...config.options, utc: true } })
      );
    }
    return (tick) => format$1(tick, formatType);
  }
  if (isScaleTime(scale) && count) {
    let durationFormat;
    if (isLiteralObject(ticks2) && "interval" in ticks2 && ticks2.interval != null) {
      const start = ticks2.interval.floor(/* @__PURE__ */ new Date());
      const end = ticks2.interval.ceil(/* @__PURE__ */ new Date());
      durationFormat = getDurationFormat(new Duration({ start, end }), { multiline, placement });
    } else {
      const [start, end] = timeTicks(scale.domain()[0], scale.domain()[1], count);
      durationFormat = getDurationFormat(new Duration({ start, end }), { multiline, placement });
    }
    return isScaleUtc(scale) ? (tick, i) => durationFormat(utcToLocalDate(tick), i) : durationFormat;
  }
  if (scale.tickFormat) {
    return scale.tickFormat(count);
  }
  return (tick) => `${tick}`;
}
class AxisState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  ctx = getChartContext();
  #facetPanel = getFacetPanel();
  #layerIsometric = getLayerIsometric();
  /**
   * Anchors for a `viewport` label hanging off this axis' edge of an `isometric` floor (see
   * `viewportAnchors`), or `undefined` to keep the flat ones.
   */
  #viewportAnchors(viewport) {
    const m = this.#layerIsometric();
    if (!viewport || !m) return void 0;
    const outward = {
      top: { x: 0, y: -1 },
      bottom: { x: 0, y: 1 },
      left: { x: -1, y: 0 },
      right: { x: 1, y: 0 }
    }[this.#props().placement];
    return outward ? this.ctx.isometric.viewportAnchors(m, outward) : void 0;
  }
  #back = derived(
    /**
     * For `placement="back"`: the floor corner the axis stands on, the lift, and screen offsets on
     * the floor.  `null` without an isometric floor and a `z`.
     */
    () => {
      const m = this.#layerIsometric();
      const lift = this.ctx.isometricLift;
      if (!m || !lift || this.ctx.props.z == null) return null;
      const iso = this.ctx.isometric;
      const corner = iso.floorCorner({ width: this.ctx.width, height: this.ctx.height }, m, "left");
      const left = iso.screenToFloor(m, { x: -1, y: 0 });
      const up = iso.screenToFloor(m, { x: 0, y: -1 });
      if (!left || !up) return null;
      const raise2 = (height) => ({ x: corner.x + lift.x * height, y: corner.y + lift.y * height });
      return { corner, raise: raise2, left, up, top: raise2(this.ctx.zDepth) };
    }
  );
  get back() {
    return this.#back();
  }
  set back($$value) {
    return this.#back($$value);
  }
  #visible = derived(() => {
    if (this.#props().placement === "back" && !this.back) return false;
    const facet = this.#facetPanel?.();
    if (!facet || this.#props().facetAll) return true;
    switch (this.#props().placement) {
      case "left":
      case "radius":
        return facet.left;
      case "right":
        return facet.right;
      case "top":
        return facet.top;
      case "bottom":
      case "angle":
        return facet.bottom;
    }
    return true;
  });
  get visible() {
    return this.#visible();
  }
  set visible($$value) {
    return this.#visible($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
    this.ctx.registerComponent({ name: "Axis", kind: "composite-mark" });
  }
  /** Whether this axis has mounted, and with it any styles its components inject */
  #mounted = false;
  #autoPaddingOverflow = derived(
    /**
     * How far this axis draws past each edge of the plot — its tick labels, and a title pinned to
     * that edge — when the chart has an `'auto'` padding side to fit it to.  `null` otherwise, so
     * a chart without one doesn't measure.
     */
    () => {
      const placement = this.#props().placement;
      if (this.ctx.paddingState.autoSides.length === 0) return null;
      if (!["top", "right", "bottom", "left"].includes(placement)) return null;
      if (this.ctx.view || this.ctx.props.radial || !this.visible) return null;
      const width = this.ctx.width;
      const height = this.ctx.height;
      const overflow = { top: 0, right: 0, bottom: 0, left: 0 };
      const tickStyle = this.#tickLabelStyle();
      for (const item of this.tickItems) {
        const rect = this.#tickLabelRect(item.tickLabelProps, tickStyle);
        overflow.left = Math.max(overflow.left, -rect.x);
        overflow.top = Math.max(overflow.top, -rect.y);
        overflow.right = Math.max(overflow.right, rect.x + rect.width - width);
        overflow.bottom = Math.max(overflow.bottom, rect.y + rect.height - height);
      }
      const title = this.resolvedLabelProps;
      if (title.value) {
        const { labelPlacement = "middle" } = this.#props();
        const rect = getTextRect(String(title.value), 0, 0, {
          style: this.#titleStyle(),
          fontSize: Number.parseFloat(String(title.fontSize ?? 10)) || 10,
          rotate: Number(title.rotate) || 0
        });
        const gap = 4;
        if (this.orientation === "vertical" && labelPlacement !== "middle") {
          overflow[labelPlacement === "start" ? "top" : "bottom"] += rect.height + gap;
        } else {
          const side = placement;
          overflow[side] += (this.orientation === "vertical" ? rect.width : rect.height) + gap;
        }
      }
      const fit = (value2) => value2 > 0 ? Math.ceil(value2 + 2) : 0;
      return {
        top: fit(overflow.top),
        right: fit(overflow.right),
        bottom: fit(overflow.bottom),
        left: fit(overflow.left)
      };
    }
  );
  get autoPaddingOverflow() {
    return this.#autoPaddingOverflow();
  }
  set autoPaddingOverflow($$value) {
    return this.#autoPaddingOverflow($$value);
  }
  #tickLabelClass = derived(() => clsx$1("lc-axis-tick-label", this.#props().classes?.tickLabel, this.#props().tickLabelProps?.class));
  #tickLabelFontSize = derived(() => this.#props().tickLabelProps?.fontSize);
  #titleClass = derived(() => clsx$1("lc-axis-label", this.#props().classes?.label, this.#props().labelProps?.class));
  #titleFontSize = derived(() => this.#props().labelProps?.fontSize);
  #tickLabelStyle = derived(() => {
    this.ctx.containerWidth;
    this.#mounted;
    return getTextStyle(this.ctx.containerRef, clsx$1("lc-text", this.#tickLabelClass()), this.#tickLabelFontSize());
  });
  #titleStyle = derived(() => {
    this.ctx.containerWidth;
    this.#mounted;
    return getTextStyle(this.ctx.containerRef, clsx$1("lc-text", this.#titleClass()), this.#titleFontSize());
  });
  #orientation = derived(
    // --- Derived from placement ---
    () => {
      const placement = this.#props().placement;
      if (placement === "back") return "back";
      return placement === "angle" ? "angle" : placement === "radius" ? "radius" : ["top", "bottom"].includes(placement) ? "horizontal" : "vertical";
    }
  );
  get orientation() {
    return this.#orientation();
  }
  set orientation($$value) {
    return this.#orientation($$value);
  }
  #scale = derived(() => {
    const scale = this.#props().scale ?? (this.orientation === "back" ? this.ctx.zScale : ["horizontal", "angle"].includes(this.orientation) ? this.ctx.xScale : this.ctx.yScale);
    const domain = this.#props().domain;
    return domain && scale ? scale.copy().domain(domain) : scale;
  });
  get scale() {
    return this.#scale();
  }
  set scale($$value) {
    return this.#scale($$value);
  }
  #interval = derived(() => this.orientation === "back" ? null : ["horizontal", "angle"].includes(this.orientation) ? this.ctx.xInterval : this.ctx.yInterval);
  get interval() {
    return this.#interval();
  }
  set interval($$value) {
    return this.#interval($$value);
  }
  #defaultTickSpacing = derived(() => {
    const placement = this.#props().placement;
    if (this.ctx.view) return 50;
    return ["top", "bottom", "angle"].includes(placement) ? 80 : ["left", "right", "radius", "back"].includes(placement) ? 50 : void 0;
  });
  get defaultTickSpacing() {
    return this.#defaultTickSpacing();
  }
  set defaultTickSpacing($$value) {
    return this.#defaultTickSpacing($$value);
  }
  #tickSpacing = derived(() => {
    const tickSpacingProp = this.#props().tickSpacing;
    if (tickSpacingProp !== void 0) return tickSpacingProp;
    if (isScaleBand(this.scale) && this.interval == null) return null;
    return this.defaultTickSpacing;
  });
  get tickSpacing() {
    return this.#tickSpacing();
  }
  set tickSpacing($$value) {
    return this.#tickSpacing($$value);
  }
  #resolvedFormat = derived(() => {
    const format2 = this.#props().format;
    if (format2 !== void 0) return format2;
    if (this.ctx.series.stackLayout === "stackExpand") {
      const isValueAxis = this.ctx.valueAxis === "x" && ["horizontal", "angle"].includes(this.orientation) || this.ctx.valueAxis === "y" && ["vertical", "radius"].includes(this.orientation);
      if (isValueAxis) {
        return "percentRound";
      }
    }
    return void 0;
  });
  get resolvedFormat() {
    return this.#resolvedFormat();
  }
  set resolvedFormat($$value) {
    return this.#resolvedFormat($$value);
  }
  #xRangeMinMax = derived(() => extent(this.ctx.xRange));
  get xRangeMinMax() {
    return this.#xRangeMinMax();
  }
  set xRangeMinMax($$value) {
    return this.#xRangeMinMax($$value);
  }
  #yRangeMinMax = derived(() => extent(this.ctx.yRange));
  get yRangeMinMax() {
    return this.#yRangeMinMax();
  }
  set yRangeMinMax($$value) {
    return this.#yRangeMinMax($$value);
  }
  #ctxSize = derived(() => {
    if (this.orientation === "vertical") return this.ctx.height;
    if (this.orientation === "horizontal") return this.ctx.width;
    if (this.orientation === "radius") return this.ctx.height / 2;
    if (this.orientation === "back") return this.ctx.zDepth;
    if (this.orientation === "angle") {
      const [a0, a1] = this.xRangeMinMax;
      const outerRadius = Math.max(...this.yRangeMinMax.map(Math.abs));
      const arc2 = Math.abs(a1 - a0) * outerRadius;
      return Number.isFinite(arc2) && arc2 > 0 ? arc2 : null;
    }
    return null;
  });
  get ctxSize() {
    return this.#ctxSize();
  }
  set ctxSize($$value) {
    return this.#ctxSize($$value);
  }
  #effectiveSize = derived(() => {
    if (!this.ctxSize) return this.ctxSize;
    const ts = this.ctx.transformState;
    if (ts?.mode === "domain" && isScaleBand(this.scale) && ts.scale > 1) {
      return this.ctxSize * ts.scale;
    }
    return this.ctxSize;
  });
  get effectiveSize() {
    return this.#effectiveSize();
  }
  set effectiveSize($$value) {
    return this.#effectiveSize($$value);
  }
  #tickCount = derived(() => {
    const ticks2 = this.#props().ticks;
    if (typeof ticks2 === "number") return ticks2;
    if (this.tickSpacing && this.effectiveSize) return Math.round(this.effectiveSize / this.tickSpacing);
    return void 0;
  });
  get tickCount() {
    return this.#tickCount();
  }
  set tickCount($$value) {
    return this.#tickCount($$value);
  }
  #formatCount = derived(() => {
    const ticks2 = this.#props().ticks;
    if (typeof ticks2 === "number") return ticks2;
    if (this.defaultTickSpacing && this.effectiveSize) return Math.round(this.effectiveSize / this.defaultTickSpacing);
    return void 0;
  });
  get formatCount() {
    return this.#formatCount();
  }
  set formatCount($$value) {
    return this.#formatCount($$value);
  }
  #tickVals = derived(() => {
    const ticks2 = this.#props().ticks;
    let tickVals = autoTickVals(this.scale, ticks2, this.tickCount);
    if (this.interval != null) {
      const last = tickVals[tickVals.length - 1];
      const domainEnd = this.scale.domain()[1];
      if (last != null && +last >= +domainEnd) tickVals.pop();
    }
    tickVals = filterTicksByFormat(tickVals, this.resolvedFormat, { utc: isScaleUtc(this.scale) });
    return unique(tickVals);
  });
  get tickVals() {
    return this.#tickVals();
  }
  set tickVals($$value) {
    return this.#tickVals($$value);
  }
  #tickFormat = derived(() => autoTickFormat({
    scale: this.scale,
    ticks: this.#props().ticks,
    count: this.formatCount,
    formatType: this.resolvedFormat,
    multiline: this.#props().tickMultiline ?? false,
    placement: this.#props().placement
  }));
  get tickFormat() {
    return this.#tickFormat();
  }
  set tickFormat($$value) {
    return this.#tickFormat($$value);
  }
  getCoords(tick) {
    const placement = this.#props().placement;
    const scale = this.scale;
    switch (placement) {
      case "top":
      case "bottom":
        return {
          x: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : this.ctx.xInterval ? (scale(this.ctx.xInterval.offset(tick)) - scale(tick)) / 2 : 0),
          y: placement === "top" ? this.yRangeMinMax[0] : this.yRangeMinMax[1]
        };
      case "left":
      case "right":
        return {
          x: placement === "left" ? this.xRangeMinMax[0] : this.xRangeMinMax[1],
          y: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : this.ctx.yInterval ? (scale(this.ctx.yInterval.offset(tick)) - scale(tick)) / 2 : 0)
        };
      case "angle":
        return { x: scale(tick), y: this.yRangeMinMax[1] };
      case "radius":
        return {
          x: this.xRangeMinMax[0],
          y: scale(tick) + (isScaleBand(scale) ? scale.bandwidth() / 2 : 0)
        };
      case "back":
        return this.back ? this.back.raise(scale(tick)) : { x: 0, y: 0 };
    }
    return { x: 0, y: 0 };
  }
  getDefaultTickLabelProps(tick) {
    const { placement, tickLength = 4 } = this.#props();
    const labelPadding = 2;
    switch (placement) {
      case "top":
        return {
          textAnchor: "middle",
          verticalAnchor: "end",
          dy: -(tickLength + labelPadding)
        };
      case "bottom":
        return {
          textAnchor: "middle",
          verticalAnchor: "start",
          dy: tickLength + labelPadding
        };
      case "left":
        return { textAnchor: "end", verticalAnchor: "middle", dx: -tickLength };
      case "right":
        return {
          textAnchor: "start",
          verticalAnchor: "middle",
          dx: tickLength
        };
      case "angle": {
        const xValue = this.scale(tick);
        return {
          textAnchor: xValue === 0 || Math.abs(xValue - Math.PI) < 0.01 || Math.abs(xValue - Math.PI * 2) < 0.01 ? "middle" : xValue > Math.PI ? "end" : "start",
          verticalAnchor: "middle",
          dx: Math.sin(xValue) * tickLength,
          dy: -Math.cos(xValue) * (tickLength + 4)
        };
      }
      case "radius":
        return { textAnchor: "middle", verticalAnchor: "middle", dx: 2 };
      case "back": {
        const gap = tickLength + labelPadding;
        return {
          textAnchor: "end",
          verticalAnchor: "middle",
          dx: (this.back?.left.x ?? 0) * gap,
          dy: (this.back?.left.y ?? 0) * gap,
          viewport: true
        };
      }
    }
    return {};
  }
  #resolvedLabelX = derived(() => {
    const { placement, labelPlacement = "middle" } = this.#props();
    if (placement === "left" || this.orientation === "horizontal" && labelPlacement === "start") {
      return -this.ctx.padding.left;
    } else if (placement === "right" || this.orientation === "horizontal" && labelPlacement === "end") {
      return this.ctx.width + this.ctx.padding.right;
    }
    return this.ctx.width / 2;
  });
  get resolvedLabelX() {
    return this.#resolvedLabelX();
  }
  set resolvedLabelX($$value) {
    return this.#resolvedLabelX($$value);
  }
  #resolvedLabelY = derived(() => {
    const { placement, labelPlacement = "middle" } = this.#props();
    if (placement === "top" || this.orientation === "vertical" && labelPlacement === "start") {
      return -this.ctx.padding.top;
    } else if (this.orientation === "vertical" && labelPlacement === "middle") {
      return this.ctx.height / 2;
    } else if (placement === "bottom" || labelPlacement === "end") {
      return this.ctx.height + this.ctx.padding.bottom;
    }
    return "0";
  });
  get resolvedLabelY() {
    return this.#resolvedLabelY();
  }
  set resolvedLabelY($$value) {
    return this.#resolvedLabelY($$value);
  }
  #resolvedLabelTextAnchor = derived(() => {
    const { placement, labelPlacement = "middle" } = this.#props();
    if (labelPlacement === "middle") return "middle";
    if (placement === "right" || this.orientation === "horizontal" && labelPlacement === "end") return "end";
    return "start";
  });
  get resolvedLabelTextAnchor() {
    return this.#resolvedLabelTextAnchor();
  }
  set resolvedLabelTextAnchor($$value) {
    return this.#resolvedLabelTextAnchor($$value);
  }
  #resolvedLabelVerticalAnchor = derived(() => {
    const { placement, labelPlacement = "middle" } = this.#props();
    if (placement === "top" || this.orientation === "vertical" && labelPlacement === "start" || placement === "left" && labelPlacement === "middle") {
      return "start";
    }
    return "end";
  });
  get resolvedLabelVerticalAnchor() {
    return this.#resolvedLabelVerticalAnchor();
  }
  set resolvedLabelVerticalAnchor($$value) {
    return this.#resolvedLabelVerticalAnchor($$value);
  }
  #resolvedLabelProps = derived(() => {
    const {
      label = "",
      labelPlacement = "middle",
      labelProps,
      stroke,
      fill,
      classes = {}
    } = this.#props();
    const anchors = this.#viewportAnchors(labelProps?.viewport);
    if (this.back && this.#props().placement === "back") {
      const gap = 8;
      return {
        value: typeof label === "function" ? "" : label,
        x: this.back.top.x + this.back.up.x * gap,
        y: this.back.top.y + this.back.up.y * gap,
        textAnchor: "middle",
        verticalAnchor: "end",
        viewport: true,
        capHeight: "7px",
        lineHeight: "11px",
        fill,
        stroke,
        ...labelProps,
        class: clsx$1("lc-axis-label", classes.label, labelProps?.class)
      };
    }
    return {
      value: typeof label === "function" ? "" : label,
      x: this.resolvedLabelX,
      y: this.resolvedLabelY,
      textAnchor: this.resolvedLabelTextAnchor,
      verticalAnchor: this.resolvedLabelVerticalAnchor,
      // Facing the viewer, a title reads left to right like the tick labels
      rotate: !anchors && this.orientation === "vertical" && labelPlacement === "middle" ? -90 : 0,
      ...anchors,
      capHeight: "7px",
      lineHeight: "11px",
      fill,
      stroke,
      ...labelProps,
      class: clsx$1("lc-axis-label", classes.label, labelProps?.class)
    };
  });
  get resolvedLabelProps() {
    return this.#resolvedLabelProps();
  }
  set resolvedLabelProps($$value) {
    return this.#resolvedLabelProps($$value);
  }
  #tickLabelRect(labelProps, style) {
    const value2 = labelProps.value;
    const lines = (Array.isArray(value2) ? value2 : [value2]).filter(Boolean).map(String);
    return getTextRect(lines, Number(labelProps.x) || 0, Number(labelProps.y) || 0, {
      style,
      textAnchor: labelProps.textAnchor,
      verticalAnchor: labelProps.verticalAnchor,
      fontSize: Number.parseFloat(String(labelProps.fontSize ?? 10)) || 10,
      dx: Number(labelProps.dx) || 0,
      dy: Number(labelProps.dy) || 0,
      rotate: Number(labelProps.rotate) || 0
    });
  }
  /**
   * Ticks whose labels fit, in axis order.
   *
   * `occlude()` returns what it kept in *priority* order, so the result is put back into tick
   * order before rendering — otherwise the `{#each}` key order would jump around on resize.
   */
  #occludeTickItems(items) {
    const config = this.#props().tickOcclusion;
    if (!config || items.length <= 1) return items;
    const { padding = 4, priority = "end" } = config === true ? {} : config;
    const order = new Map(items.map((item, index) => [item, index]));
    const last = items.length - 1;
    function rank(item) {
      const index = order.get(item);
      if (priority === "start") return -index;
      if (priority === "start-end" && (index === 0 || index === last)) return items.length;
      return index;
    }
    const style = this.#tickLabelStyle();
    const kept = occlude(items, (item) => this.#tickLabelRect(item.tickLabelProps, style), { priority: rank, padding });
    return kept.sort((a, b) => order.get(a) - order.get(b));
  }
  #tickItems = derived(() => {
    const { motion, stroke, fill, tickLabelProps } = this.#props();
    const items = this.tickVals.map((tick, index) => {
      const tickCoords = this.getCoords(tick);
      const [radialTickCoordsX, radialTickCoordsY] = pointRadial(tickCoords.x, tickCoords.y);
      const [radialTickMarkCoordsX, radialTickMarkCoordsY] = pointRadial(tickCoords.x, tickCoords.y + (this.#props().tickLength ?? 4));
      const labelProps = {
        x: this.orientation === "angle" ? radialTickCoordsX : tickCoords.x,
        y: this.orientation === "angle" ? radialTickCoordsY : tickCoords.y,
        value: this.tickFormat(tick, index),
        ...this.getDefaultTickLabelProps(tick),
        ...this.#viewportAnchors(tickLabelProps?.viewport),
        motion,
        capHeight: "7px",
        lineHeight: "11px",
        fill,
        stroke,
        ...tickLabelProps,
        class: this.#tickLabelClass()
      };
      return {
        key: tick.valueOf(),
        tick,
        tickCoordsX: tickCoords.x,
        tickCoordsY: tickCoords.y,
        radialTickCoordsX,
        radialTickCoordsY,
        radialTickMarkCoordsX,
        radialTickMarkCoordsY,
        tickLabelProps: labelProps
      };
    });
    return this.#occludeTickItems(items);
  });
  get tickItems() {
    return this.#tickItems();
  }
  set tickItems($$value) {
    return this.#tickItems($$value);
  }
}
function Axis_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Group: Group2,
      Line,
      Text,
      Rule: Rule2,
      placement,
      label = "",
      labelPlacement = "middle",
      labelProps,
      rule = false,
      grid = false,
      ticks: ticks2,
      tickSpacing,
      tickOcclusion = false,
      tickMultiline = false,
      tickLength = 4,
      tickMarks = true,
      format: format2,
      tickLabelProps,
      stroke,
      fill,
      motion,
      transitionIn,
      transitionInParams,
      scale,
      domain,
      classes = {},
      class: className,
      tickLabel,
      facetAll,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const c = new AxisState(() => ({
      placement,
      label,
      labelPlacement,
      labelProps,
      rule,
      grid,
      ticks: ticks2,
      tickSpacing,
      tickOcclusion,
      tickMultiline,
      tickLength,
      tickMarks,
      format: format2,
      tickLabelProps,
      stroke,
      fill,
      motion,
      scale,
      domain,
      classes,
      facetAll
    }));
    if (c.visible) {
      $$renderer2.push("<!--[0-->");
      if (Group2) {
        $$renderer2.push("<!--[-->");
        Group2($$renderer2, spread_props([
          restProps,
          {
            "data-placement": placement,
            class: clsx$1("lc-axis", `placement-${placement}`, classes.root, className),
            children: ($$renderer3) => {
              if (rule !== false && placement === "back") {
                $$renderer3.push("<!--[0-->");
                if (c.back) {
                  $$renderer3.push("<!--[0-->");
                  if (Line) {
                    $$renderer3.push("<!--[-->");
                    Line($$renderer3, spread_props([
                      {
                        x1: c.back.corner.x,
                        y1: c.back.corner.y,
                        x2: c.back.top.x,
                        y2: c.back.top.y,
                        stroke
                      },
                      extractLayerProps(rule, "lc-axis-rule", classes.rule ?? "")
                    ]));
                    $$renderer3.push("<!--]-->");
                  } else {
                    $$renderer3.push("<!--[!-->");
                    $$renderer3.push("<!--]-->");
                  }
                } else {
                  $$renderer3.push("<!--[-1-->");
                }
                $$renderer3.push(`<!--]-->`);
              } else if (rule !== false) {
                $$renderer3.push("<!--[1-->");
                if (Rule2) {
                  $$renderer3.push("<!--[-->");
                  Rule2($$renderer3, spread_props([
                    {
                      x: placement === "left" ? "$left" : placement === "right" ? "$right" : placement === "angle",
                      y: placement === "top" ? "$top" : placement === "bottom" ? "$bottom" : placement === "radius",
                      stroke,
                      motion
                    },
                    extractLayerProps(rule, "lc-axis-rule", classes.rule ?? "")
                  ]));
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> `);
              if (typeof label === "function") {
                $$renderer3.push("<!--[0-->");
                label($$renderer3, { props: c.resolvedLabelProps });
                $$renderer3.push(`<!---->`);
              } else if (label) {
                $$renderer3.push("<!--[1-->");
                if (Text) {
                  $$renderer3.push("<!--[-->");
                  Text($$renderer3, spread_props([c.resolvedLabelProps]));
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]--> <!--[-->`);
              const each_array = ensure_array_like(c.tickItems);
              for (let index = 0, $$length = each_array.length; index < $$length; index++) {
                let item = each_array[index];
                if (Group2) {
                  $$renderer3.push("<!--[-->");
                  Group2($$renderer3, {
                    transitionIn,
                    transitionInParams,
                    class: "lc-axis-tick-group",
                    children: ($$renderer4) => {
                      if (grid !== false && c.orientation !== "back") {
                        $$renderer4.push("<!--[0-->");
                        if (Rule2) {
                          $$renderer4.push("<!--[-->");
                          Rule2($$renderer4, spread_props([
                            {
                              x: c.orientation === "horizontal" || c.orientation === "angle" ? item.tick : false,
                              y: c.orientation === "vertical" || c.orientation === "radius" ? item.tick : false,
                              stroke,
                              motion
                            },
                            extractLayerProps(grid, "lc-axis-grid", classes.rule ?? "")
                          ]));
                          $$renderer4.push("<!--]-->");
                        } else {
                          $$renderer4.push("<!--[!-->");
                          $$renderer4.push("<!--]-->");
                        }
                      } else {
                        $$renderer4.push("<!--[-1-->");
                      }
                      $$renderer4.push(`<!--]--> `);
                      if (tickMarks) {
                        $$renderer4.push("<!--[0-->");
                        const tickClasses = clsx$1("lc-axis-tick", classes.tick);
                        if (c.orientation === "horizontal") {
                          $$renderer4.push("<!--[0-->");
                          if (Line) {
                            $$renderer4.push("<!--[-->");
                            Line($$renderer4, {
                              x1: item.tickCoordsX,
                              y1: item.tickCoordsY,
                              x2: item.tickCoordsX,
                              y2: item.tickCoordsY + (placement === "top" ? -tickLength : tickLength),
                              stroke,
                              motion,
                              class: tickClasses
                            });
                            $$renderer4.push("<!--]-->");
                          } else {
                            $$renderer4.push("<!--[!-->");
                            $$renderer4.push("<!--]-->");
                          }
                        } else if (c.orientation === "vertical") {
                          $$renderer4.push("<!--[1-->");
                          if (Line) {
                            $$renderer4.push("<!--[-->");
                            Line($$renderer4, {
                              x1: item.tickCoordsX,
                              y1: item.tickCoordsY,
                              x2: item.tickCoordsX + (placement === "left" ? -tickLength : tickLength),
                              y2: item.tickCoordsY,
                              stroke,
                              motion,
                              class: tickClasses
                            });
                            $$renderer4.push("<!--]-->");
                          } else {
                            $$renderer4.push("<!--[!-->");
                            $$renderer4.push("<!--]-->");
                          }
                        } else if (c.orientation === "back" && c.back) {
                          $$renderer4.push("<!--[2-->");
                          if (Line) {
                            $$renderer4.push("<!--[-->");
                            Line($$renderer4, {
                              x1: item.tickCoordsX,
                              y1: item.tickCoordsY,
                              x2: item.tickCoordsX + c.back.left.x * tickLength,
                              y2: item.tickCoordsY + c.back.left.y * tickLength,
                              stroke,
                              motion,
                              class: tickClasses
                            });
                            $$renderer4.push("<!--]-->");
                          } else {
                            $$renderer4.push("<!--[!-->");
                            $$renderer4.push("<!--]-->");
                          }
                        } else if (c.orientation === "angle") {
                          $$renderer4.push("<!--[3-->");
                          if (Line) {
                            $$renderer4.push("<!--[-->");
                            Line($$renderer4, {
                              x1: item.radialTickCoordsX,
                              y1: item.radialTickCoordsY,
                              x2: item.radialTickMarkCoordsX,
                              y2: item.radialTickMarkCoordsY,
                              stroke,
                              motion,
                              class: tickClasses
                            });
                            $$renderer4.push("<!--]-->");
                          } else {
                            $$renderer4.push("<!--[!-->");
                            $$renderer4.push("<!--]-->");
                          }
                        } else {
                          $$renderer4.push("<!--[-1-->");
                        }
                        $$renderer4.push(`<!--]-->`);
                      } else {
                        $$renderer4.push("<!--[-1-->");
                      }
                      $$renderer4.push(`<!--]--> `);
                      if (tickLabel) {
                        $$renderer4.push("<!--[0-->");
                        tickLabel($$renderer4, { props: item.tickLabelProps, index });
                        $$renderer4.push(`<!---->`);
                      } else {
                        $$renderer4.push("<!--[-1-->");
                        if (Text) {
                          $$renderer4.push("<!--[-->");
                          Text($$renderer4, spread_props([item.tickLabelProps]));
                          $$renderer4.push("<!--]-->");
                        } else {
                          $$renderer4.push("<!--[!-->");
                          $$renderer4.push("<!--]-->");
                        }
                      }
                      $$renderer4.push(`<!--]-->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              }
              $$renderer3.push(`<!--]-->`);
            },
            $$slots: { default: true }
          }
        ]));
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Marker($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      type,
      id = createId("marker-", uid),
      size = 10,
      markerWidth = size,
      markerHeight = size,
      markerUnits = "userSpaceOnUse",
      orient = "auto-start-reverse",
      refX = ["arrow", "triangle"].includes(type ?? "") ? 9 : 5,
      refY = 5,
      viewBox = "0 0 10 10",
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    $$renderer2.push(`<defs><marker${attributes(
      {
        id,
        markerWidth,
        markerHeight,
        markerUnits,
        orient,
        refX,
        refY,
        viewBox,
        "data-type": type,
        ...restProps,
        class: clsx(clsx$1("lc-marker", className))
      },
      "svelte-1j7vm54",
      void 0,
      void 0,
      3
    )}>`);
    if (children) {
      $$renderer2.push("<!--[0-->");
      children($$renderer2);
      $$renderer2.push(`<!---->`);
    } else if (type === "triangle") {
      $$renderer2.push(`<!--[1--><path d="M 0 0 L 10 5 L 0 10 z" class="lc-marker-triangle"></path>`);
    } else if (type === "arrow") {
      $$renderer2.push(`<!--[2--><polyline points="0 0, 10 5, 0 10" class="lc-marker-arrow"></polyline>`);
    } else if (type === "circle" || type === "circle-stroke" || type === "dot") {
      $$renderer2.push(`<!--[3--><circle${attr("cx", 5)}${attr("cy", 5)}${attr("r", 5)} class="lc-marker-circle"></circle>`);
    } else if (type === "line") {
      $$renderer2.push(`<!--[4--><polyline points="5 0, 5 10" class="lc-marker-line"></polyline>`);
    } else if (type === "square" || type === "square-stroke") {
      $$renderer2.push(`<!--[5--><rect${attr("x", 0)}${attr("y", 0)}${attr("width", 10)}${attr("height", 10)} class="lc-marker-square"></rect>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></marker></defs>`);
  });
}
function MarkerWrapper($$renderer, $$props) {
  let { id, marker } = $$props;
  if (typeof marker === "function") {
    $$renderer.push("<!--[0-->");
    marker($$renderer, { id });
    $$renderer.push(`<!---->`);
  } else if (marker) {
    $$renderer.push("<!--[1-->");
    Marker($$renderer, spread_props([
      { id, type: typeof marker === "string" ? marker : void 0 },
      typeof marker === "object" ? marker : null
    ]));
  } else {
    $$renderer.push("<!--[-1-->");
  }
  $$renderer.push(`<!--]-->`);
}
const defaultKey$3 = (_, i) => i;
function lineMarkInfo(props, dataMode) {
  if (!dataMode) return {};
  return {
    data: props.data,
    x: typeof props.x1 === "string" ? props.x1 : typeof props.x2 === "string" ? props.x2 : void 0,
    y: typeof props.y1 === "string" ? props.y1 : typeof props.y2 === "string" ? props.y2 : void 0,
    color: typeof props.stroke === "string" ? props.stroke : typeof props.fill === "string" ? props.fill : void 0
  };
}
class LineState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  // Contexts
  chartCtx = getChartContext();
  markData = getMarkData();
  geo = getGeoContext();
  #dataMode = derived(() => hasAnyDataProp(this.#props().x1, this.#props().y1, this.#props().x2, this.#props().y2));
  get dataMode() {
    return this.#dataMode();
  }
  set dataMode($$value) {
    return this.#dataMode($$value);
  }
  #resolvedData = derived(() => this.dataMode ? this.markData(this.#props().data) : []);
  #resolvedItems = derived(() => {
    if (!this.dataMode) return [];
    const props = this.#props();
    const keyFn = props.key ?? defaultKey$3;
    return this.#resolvedData().map((d, i) => {
      const key = keyFn(d, i);
      const resolved = this.#resolveLine(d);
      const animated = this.#dataMotionMap?.get(key);
      return {
        d,
        key,
        x1: animated?.x1 ?? resolved.x1,
        y1: animated?.y1 ?? resolved.y1,
        x2: animated?.x2 ?? resolved.x2,
        y2: animated?.y2 ?? resolved.y2
      };
    });
  });
  get resolvedItems() {
    return this.#resolvedItems();
  }
  set resolvedItems($$value) {
    return this.#resolvedItems($$value);
  }
  #layerIsometric = getLayerIsometric();
  #lift = derived(() => {
    if (this.#props().z1 == null && this.#props().z2 == null) return null;
    if (!this.#layerIsometric()) return null;
    return this.chartCtx.isometricLift;
  });
  /** An end's height off the floor, in pixels */
  #height(z, d) {
    if (z == null) return 0;
    if (!this.dataMode) return typeof z === "number" ? z : 0;
    return resolveDataProp(z, d, this.chartCtx.zScale, 0);
  }
  #resolveLine(d) {
    const flat = this.#resolveFlatLine(d);
    const lift = this.#lift();
    if (!lift) return flat;
    const h1 = this.#height(this.#props().z1, d);
    const h2 = this.#height(this.#props().z2, d);
    return {
      x1: flat.x1 + lift.x * h1,
      y1: flat.y1 + lift.y * h1,
      x2: flat.x2 + lift.x * h2,
      y2: flat.y2 + lift.y * h2
    };
  }
  #resolveFlatLine(d) {
    const props = this.#props();
    if (this.geo.projection) {
      const [projX1, projY1] = resolveGeoDataPair(props.x1, props.y1, d, this.geo.projection);
      const [projX2, projY2] = resolveGeoDataPair(props.x2, props.y2, d, this.geo.projection);
      return { x1: projX1, y1: projY1, x2: projX2, y2: projY2 };
    }
    return {
      x1: resolveDataProp(props.x1, d, this.chartCtx.xScale, 0),
      y1: resolveDataProp(props.y1, d, this.chartCtx.yScale, 0),
      x2: resolveDataProp(props.x2, d, this.chartCtx.xScale, 0),
      y2: resolveDataProp(props.y2, d, this.chartCtx.yScale, 0)
    };
  }
  #dashArrayResolved = derived(() => parseDashArray(this.#props().dashArray));
  get dashArrayResolved() {
    return this.#dashArrayResolved();
  }
  set dashArrayResolved($$value) {
    return this.#dashArrayResolved($$value);
  }
  #dashArrayAttr = derived(() => this.dashArrayResolved ? this.dashArrayResolved.join(" ") : void 0);
  get dashArrayAttr() {
    return this.#dashArrayAttr();
  }
  set dashArrayAttr($$value) {
    return this.#dashArrayAttr($$value);
  }
  #dataMotionMap = null;
  #motionX1;
  #motionY1;
  #motionX2;
  #motionY2;
  get motionX1() {
    return this.#motionX1.current + (this.#lift()?.x ?? 0) * this.#height(this.#props().z1);
  }
  get motionY1() {
    return this.#motionY1.current + (this.#lift()?.y ?? 0) * this.#height(this.#props().z1);
  }
  get motionX2() {
    return this.#motionX2.current + (this.#lift()?.x ?? 0) * this.#height(this.#props().z2);
  }
  get motionY2() {
    return this.#motionY2.current + (this.#lift()?.y ?? 0) * this.#height(this.#props().z2);
  }
  #staticFill = derived(() => typeof this.#props().fill === "string" ? this.#props().fill : void 0);
  get staticFill() {
    return this.#staticFill();
  }
  set staticFill($$value) {
    return this.#staticFill($$value);
  }
  #staticFillOpacity = derived(() => typeof this.#props().fillOpacity === "number" ? this.#props().fillOpacity : void 0);
  get staticFillOpacity() {
    return this.#staticFillOpacity();
  }
  set staticFillOpacity($$value) {
    return this.#staticFillOpacity($$value);
  }
  #staticStroke = derived(() => typeof this.#props().stroke === "string" ? this.#props().stroke : void 0);
  get staticStroke() {
    return this.#staticStroke();
  }
  set staticStroke($$value) {
    return this.#staticStroke($$value);
  }
  #staticStrokeWidth = derived(() => typeof this.#props().strokeWidth === "number" ? this.#props().strokeWidth : void 0);
  get staticStrokeWidth() {
    return this.#staticStrokeWidth();
  }
  set staticStrokeWidth($$value) {
    return this.#staticStrokeWidth($$value);
  }
  #staticOpacity = derived(() => typeof this.#props().opacity === "number" ? this.#props().opacity : void 0);
  get staticOpacity() {
    return this.#staticOpacity();
  }
  set staticOpacity($$value) {
    return this.#staticOpacity($$value);
  }
  #staticClassName = derived(() => typeof this.#props().class === "string" ? this.#props().class : void 0);
  get staticClassName() {
    return this.#staticClassName();
  }
  set staticClassName($$value) {
    return this.#staticClassName($$value);
  }
  #staticHeight = derived(() => typeof this.#props().strokeWidth === "number" ? `${this.#props().strokeWidth}px` : "1px");
  get staticHeight() {
    return this.#staticHeight();
  }
  set staticHeight($$value) {
    return this.#staticHeight($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
    const initial = getProps();
    const initialX1 = initial.initialX1 ?? (typeof initial.x1 === "number" ? initial.x1 : 0);
    const initialY1 = initial.initialY1 ?? (typeof initial.y1 === "number" ? initial.y1 : 0);
    const initialX2 = initial.initialX2 ?? (typeof initial.x2 === "number" ? initial.x2 : 0);
    const initialY2 = initial.initialY2 ?? (typeof initial.y2 === "number" ? initial.y2 : 0);
    this.#motionX1 = createMotion(initialX1, () => typeof this.#props().x1 === "number" ? this.#props().x1 : 0, initial.motion);
    this.#motionY1 = createMotion(initialY1, () => typeof this.#props().y1 === "number" ? this.#props().y1 : 0, initial.motion);
    this.#motionX2 = createMotion(initialX2, () => typeof this.#props().x2 === "number" ? this.#props().x2 : 0, initial.motion);
    this.#motionY2 = createMotion(initialY2, () => typeof this.#props().y2 === "number" ? this.#props().y2 : 0, initial.motion);
    this.#dataMotionMap = createDataMotionMap(initial.motion);
    if (this.#dataMotionMap) {
      this.#dataMotionMap;
    }
  }
}
function Line_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      // Pull out props that collide with `<line>` SVG attribute names so
      // `{...rest}` spread doesn't override our explicit values.
      x1,
      y1,
      x2,
      y2,
      marker,
      markerStart,
      markerMid,
      markerEnd,
      // Consumed by `LineState`, not SVG attributes
      z1,
      z2,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new LineState(() => ({
      x1,
      y1,
      x2,
      y2,
      marker,
      markerStart,
      markerMid,
      markerEnd,
      z1,
      z2,
      ...rest
    }));
    const markerStartId = derived(() => markerStart || marker ? createId("marker-start", uid) : "");
    const markerMidId = derived(() => markerMid || marker ? createId("marker-mid", uid) : "");
    const markerEndId = derived(() => markerEnd || marker ? createId("marker-end", uid) : "");
    c.chartCtx.registerComponent({
      name: "Line",
      kind: "mark",
      markInfo: () => lineMarkInfo({ x1, y1, x2, y2, ...rest }, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push("<!--[0-->");
      MarkerWrapper($$renderer2, { id: markerStartId(), marker: markerStart ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerMidId(), marker: markerMid ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerEndId(), marker: markerEnd ?? marker });
      $$renderer2.push(`<!----><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
        const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
        const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        $$renderer2.push(`<line${attributes(
          {
            ...rest,
            x1: item.x1,
            y1: item.y1,
            x2: item.x2,
            y2: item.y2,
            fill: resolvedFill,
            stroke: resolvedStroke,
            "fill-opacity": resolvedFillOpacity,
            "stroke-width": resolvedStrokeWidth,
            opacity: resolvedOpacity,
            "marker-start": markerStartId() ? `url(#${markerStartId()})` : void 0,
            "marker-mid": markerMidId() ? `url(#${markerMidId()})` : void 0,
            "marker-end": markerEndId() ? `url(#${markerEndId()})` : void 0,
            "stroke-dasharray": c.dashArrayAttr,
            class: clsx(clsx$1("lc-line", resolvedClass))
          },
          void 0,
          void 0,
          void 0,
          3
        )}></line>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><line${attributes(
        {
          ...rest,
          x1: c.motionX1,
          y1: c.motionY1,
          x2: c.motionX2,
          y2: c.motionY2,
          fill: c.staticFill,
          stroke: c.staticStroke,
          "fill-opacity": c.staticFillOpacity,
          "stroke-width": c.staticStrokeWidth,
          opacity: c.staticOpacity,
          "marker-start": markerStartId() ? `url(#${markerStartId()})` : void 0,
          "marker-mid": markerMidId() ? `url(#${markerMidId()})` : void 0,
          "marker-end": markerEndId() ? `url(#${markerEndId()})` : void 0,
          "stroke-dasharray": c.dashArrayAttr,
          class: clsx(clsx$1("lc-line", c.staticClassName))
        },
        void 0,
        void 0,
        void 0,
        3
      )}></line>`);
      MarkerWrapper($$renderer2, { id: markerStartId(), marker: markerStart ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerMidId(), marker: markerMid ?? marker });
      $$renderer2.push(`<!---->`);
      MarkerWrapper($$renderer2, { id: markerEndId(), marker: markerEnd ?? marker });
      $$renderer2.push(`<!---->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function isCSSValue(value2) {
  return /^-?[\d.]+(%|em|rem|px|pt|cm|mm|in)?$/.test(value2);
}
function isTextDataProp(value2) {
  if (typeof value2 === "function") return true;
  if (typeof value2 === "string" && !isCSSValue(value2)) return true;
  return false;
}
const defaultKey$2 = (_, i) => i;
function getPathLength(pathRef) {
  if (pathRef && typeof pathRef.getTotalLength === "function") {
    try {
      return pathRef.getTotalLength();
    } catch (e) {
      console.error("Error getting path length:", e);
      return 0;
    }
  }
  return 0;
}
function getPixelValue(cssValue) {
  if (typeof cssValue === "number") return cssValue;
  const result = cssValue.match(/([\d.]+)(\D+)/);
  const number2 = Number(result?.[1]);
  switch (result?.[2]) {
    case "px":
      return number2;
    case "em":
    case "rem":
      return number2 * 16;
    default:
      return 0;
  }
}
function resolveCapHeight(capHeight, fontSize) {
  if (capHeight != null) return capHeight;
  if (fontSize != null) return getPixelValue(fontSize) * 0.71;
  return "0.71em";
}
function textMarkInfo(props, dataMode) {
  if (!dataMode) return {};
  return {
    data: props.data,
    x: typeof props.x === "string" ? props.x : void 0,
    y: typeof props.y === "string" ? props.y : void 0,
    color: typeof props.fill === "string" ? props.fill : void 0
  };
}
class TextState {
  #getProps = () => ({});
  /**
   * Memoized props — `#getProps()` allocates a fresh object (it spreads `rest`),
   * so calling it per derived meant ~30 allocations per instance per update.
   */
  #props = derived(() => this.#getProps());
  // Contexts
  chartCtx = getChartContext();
  markData = getMarkData();
  geo = getGeoContext();
  #layerIsometric = getLayerIsometric();
  #viewportMatrix = derived(() => this.#props().viewport ? viewportMatrix(this.#layerIsometric()) : null);
  get viewportMatrix() {
    return this.#viewportMatrix();
  }
  set viewportMatrix($$value) {
    return this.#viewportMatrix($$value);
  }
  viewportTransform(x2, y2) {
    const m = this.viewportMatrix;
    if (!m || typeof x2 !== "number" || typeof y2 !== "number") return "";
    return `translate(${x2},${y2}) ${matrixToString(m)} translate(${-x2},${-y2})`;
  }
  /** The chart's `isometricLift` when the text has a height, else `null` */
  #lift = derived(() => markLift(this.chartCtx, this.#layerIsometric, this.#props().z, this.dataMode));
  /** The text's height off the floor, in pixels */
  #resolveZ(d) {
    return this.chartCtx.heightOf(d, this.#props().z)[1];
  }
  // Path measurement (only meaningful for SVG layer where the textPath element exists)
  pathRef;
  #dataMode = derived(() => this.#props().data != null || isTextDataProp(this.#props().x) || isTextDataProp(this.#props().y));
  get dataMode() {
    return this.#dataMode();
  }
  set dataMode($$value) {
    return this.#dataMode($$value);
  }
  #resolvedData = derived(() => this.dataMode ? this.markData(this.#props().data) : []);
  #resolvedItems = derived(() => {
    if (!this.dataMode) return [];
    const props = this.#props();
    const keyFn = props.key ?? defaultKey$2;
    return this.#resolvedData().map((d, i) => {
      const key = keyFn(d, i);
      const resolved = this.resolveTextPosition(d);
      const animated = this.#dataMotionMap?.get(key);
      const z = this.#lift() ? this.#resolveZ(d) : 0;
      return {
        d,
        key,
        x: (animated?.x ?? resolved.x) + (this.#lift()?.x ?? 0) * z,
        y: (animated?.y ?? resolved.y) + (this.#lift()?.y ?? 0) * z
      };
    });
  });
  get resolvedItems() {
    return this.#resolvedItems();
  }
  set resolvedItems($$value) {
    return this.#resolvedItems($$value);
  }
  resolveTextPosition(d) {
    const props = this.#props();
    if (this.geo.projection) {
      const [projX, projY] = resolveGeoDataPair(props.x, props.y, d, this.geo.projection);
      return { x: projX, y: projY };
    }
    const xDefault = typeof props.x === "number" ? props.x : props.x == null && this.chartCtx.config.x != null ? Number(this.chartCtx.xGet(d)) || 0 : 0;
    const yDefault = typeof props.y === "number" ? props.y : props.y == null && this.chartCtx.config.y != null ? Number(this.chartCtx.yGet(d)) || 0 : 0;
    return {
      x: resolveDataProp(props.x, d, this.chartCtx.xScale, xDefault),
      y: resolveDataProp(props.y, d, this.chartCtx.yScale, yDefault)
    };
  }
  resolveTextValue(d) {
    const value2 = this.#props().value;
    if (typeof value2 === "function") {
      const v = value2(d);
      return v != null ? String(v) : "";
    }
    if (typeof value2 === "string") {
      const v = get(d, value2);
      return v != null ? String(v) : "";
    }
    return value2 != null ? String(value2) : "";
  }
  #dataMotionMap = null;
  // Pixel-mode motion sources
  #motionX;
  #motionY;
  #motionValue;
  /** Pixel mode: `(x, y)` raised by `z`; CSS values (ex. `"50%"`) are left as they are */
  #raise(x2, y2) {
    const lift = this.#lift();
    const z = this.#props().z;
    if (!lift || typeof z !== "number" || typeof x2 !== "number" || typeof y2 !== "number") {
      return { x: x2, y: y2 };
    }
    return { x: x2 + lift.x * z, y: y2 + lift.y * z };
  }
  get motionX() {
    return this.#raise(this.#motionX.current, this.#motionY.current).x;
  }
  get motionY() {
    return this.#raise(this.#motionX.current, this.#motionY.current).y;
  }
  #resolvedWidth = derived(() => this.#props().path ? getPathLength(this.pathRef) : this.#props().width);
  get resolvedWidth() {
    return this.#resolvedWidth();
  }
  set resolvedWidth($$value) {
    return this.#resolvedWidth($$value);
  }
  #defaultTruncateOptions = derived(() => ({
    maxChars: void 0,
    position: "end",
    maxWidth: this.resolvedWidth
  }));
  #truncateConfig = derived(() => {
    const truncate = this.#props().truncate;
    if (typeof truncate === "boolean") {
      if (truncate) return this.#defaultTruncateOptions();
      return false;
    }
    return { ...this.#defaultTruncateOptions(), ...truncate ?? {} };
  });
  get truncateConfig() {
    return this.#truncateConfig();
  }
  set truncateConfig($$value) {
    return this.#truncateConfig($$value);
  }
  #rawText = derived(() => {
    const value2 = this.#props().value;
    const motion = this.#props().motion;
    const format2 = this.#props().format;
    if (typeof value2 === "function" || value2 == null) return "";
    if (typeof value2 === "number" && motion) {
      const v = this.#motionValue.current;
      return format2 ? format$1(v, format2) : String(v);
    }
    const text = format2 ? format$1(value2, format2) : value2.toString();
    return text.replace(/\\n/g, "\n");
  });
  get rawText() {
    return this.#rawText();
  }
  set rawText($$value) {
    return this.#rawText($$value);
  }
  #textValue = derived(() => {
    const cfg = this.truncateConfig;
    if (!cfg || cfg === true) return this.rawText;
    return truncateText(this.rawText, cfg);
  });
  get textValue() {
    return this.#textValue();
  }
  set textValue($$value) {
    return this.#textValue($$value);
  }
  #spaceWidth = derived(() => getStringWidth(" ", void 0) || 0);
  #wordsByLines = derived(() => {
    const props = this.#props();
    const width = props.width;
    const scaleToFit = props.scaleToFit ?? false;
    const lines = this.textValue.split("\n");
    return lines.flatMap((line2) => {
      const words = line2.split(/(?:(?! +)\s+)/);
      if (width == null) {
        return [{ words }];
      }
      return words.reduce(
        (result, item) => {
          const currentLine = result[result.length - 1];
          const itemWidth = getStringWidth(item, void 0) || 0;
          if (currentLine && (width == null || scaleToFit || (currentLine.width || 0) + itemWidth + this.#spaceWidth() < width)) {
            currentLine.words.push(item);
            currentLine.width = currentLine.width || 0;
            currentLine.width += itemWidth + this.#spaceWidth();
          } else {
            const newLine = { words: [item], width: itemWidth };
            result.push(newLine);
          }
          return result;
        },
        []
      );
    });
  });
  get wordsByLines() {
    return this.#wordsByLines();
  }
  set wordsByLines($$value) {
    return this.#wordsByLines($$value);
  }
  #lineCount = derived(() => this.wordsByLines.length);
  get lineCount() {
    return this.#lineCount();
  }
  set lineCount($$value) {
    return this.#lineCount($$value);
  }
  #startDy = derived(() => {
    const props = this.#props();
    const verticalAnchor = props.verticalAnchor ?? "end";
    const lineHeight = props.lineHeight ?? "1em";
    const capHeight = resolveCapHeight(props.capHeight, props.fontSize);
    if (verticalAnchor === "start") {
      return getPixelValue(capHeight);
    } else if (verticalAnchor === "middle") {
      return (this.lineCount - 1) / 2 * -getPixelValue(lineHeight) + getPixelValue(capHeight) / 2;
    }
    return (this.lineCount - 1) * -getPixelValue(lineHeight);
  });
  get startDy() {
    return this.#startDy();
  }
  set startDy($$value) {
    return this.#startDy($$value);
  }
  #dataModeStartDy = derived(() => {
    const props = this.#props();
    const verticalAnchor = props.verticalAnchor ?? "end";
    const capHeight = resolveCapHeight(props.capHeight, props.fontSize);
    if (verticalAnchor === "start") return getPixelValue(capHeight);
    if (verticalAnchor === "middle") return getPixelValue(capHeight) / 2;
    return 0;
  });
  get dataModeStartDy() {
    return this.#dataModeStartDy();
  }
  set dataModeStartDy($$value) {
    return this.#dataModeStartDy($$value);
  }
  #scaleTransform = derived(() => {
    const props = this.#props();
    const { x: x2, y: y2 } = this.#raise(props.x, props.y);
    const width = props.width;
    const scaleToFit = props.scaleToFit ?? false;
    if (scaleToFit && this.lineCount > 0 && typeof x2 === "number" && typeof y2 === "number" && typeof width === "number") {
      const lineWidth = this.wordsByLines[0].width || 1;
      const sx = width / lineWidth;
      const sy = sx;
      const originX = x2 - sx * x2;
      const originY = y2 - sy * y2;
      return `matrix(${sx}, 0, 0, ${sy}, ${originX}, ${originY})`;
    }
    return "";
  });
  get scaleTransform() {
    return this.#scaleTransform();
  }
  set scaleTransform($$value) {
    return this.#scaleTransform($$value);
  }
  #rotateTransform = derived(() => {
    const props = this.#props();
    const { x: x2, y: y2 } = this.#raise(props.x, props.y);
    return props.rotate ? `rotate(${props.rotate}, ${x2}, ${y2})` : "";
  });
  get rotateTransform() {
    return this.#rotateTransform();
  }
  set rotateTransform($$value) {
    return this.#rotateTransform($$value);
  }
  #transform = derived(() => this.#props().transform ?? `${this.scaleTransform} ${this.rotateTransform}`);
  get transform() {
    return this.#transform();
  }
  set transform($$value) {
    return this.#transform($$value);
  }
  #staticFill = derived(() => typeof this.#props().fill === "string" ? this.#props().fill : void 0);
  get staticFill() {
    return this.#staticFill();
  }
  set staticFill($$value) {
    return this.#staticFill($$value);
  }
  #staticFillOpacity = derived(() => typeof this.#props().fillOpacity === "number" ? this.#props().fillOpacity : void 0);
  get staticFillOpacity() {
    return this.#staticFillOpacity();
  }
  set staticFillOpacity($$value) {
    return this.#staticFillOpacity($$value);
  }
  #staticStroke = derived(() => typeof this.#props().stroke === "string" ? this.#props().stroke : void 0);
  get staticStroke() {
    return this.#staticStroke();
  }
  set staticStroke($$value) {
    return this.#staticStroke($$value);
  }
  #staticStrokeWidth = derived(() => typeof this.#props().strokeWidth === "number" ? this.#props().strokeWidth : void 0);
  get staticStrokeWidth() {
    return this.#staticStrokeWidth();
  }
  set staticStrokeWidth($$value) {
    return this.#staticStrokeWidth($$value);
  }
  #staticOpacity = derived(() => typeof this.#props().opacity === "number" ? this.#props().opacity : void 0);
  get staticOpacity() {
    return this.#staticOpacity();
  }
  set staticOpacity($$value) {
    return this.#staticOpacity($$value);
  }
  #staticClassName = derived(() => typeof this.#props().class === "string" ? this.#props().class : void 0);
  get staticClassName() {
    return this.#staticClassName();
  }
  set staticClassName($$value) {
    return this.#staticClassName($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
    const initial = getProps();
    const _initialX = initial.initialX ?? (typeof initial.x === "function" ? 0 : initial.x ?? 0);
    const _initialY = initial.initialY ?? (typeof initial.y === "function" ? 0 : initial.y ?? 0);
    this.#motionX = createMotion(
      _initialX,
      () => {
        const x2 = this.#props().x;
        return typeof x2 === "number" || typeof x2 === "string" ? x2 : 0;
      },
      initial.motion
    );
    this.#motionY = createMotion(
      _initialY,
      () => {
        const y2 = this.#props().y;
        return typeof y2 === "number" || typeof y2 === "string" ? y2 : 0;
      },
      initial.motion
    );
    this.#motionValue = createMotion(typeof initial.value === "number" ? initial.value : 0, () => typeof this.#props().value === "number" ? this.#props().value : 0, typeof initial.value === "number" && initial.motion ? typeof initial.motion === "object" && "type" in initial.motion ? initial.motion : void 0 : void 0);
    this.#dataMotionMap = createDataMotionMap(initial.motion);
    if (this.#dataMotionMap) {
      this.#dataMotionMap;
    }
  }
}
function Text_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      svgRef: svgRefProp = void 0,
      ref: refProp = void 0,
      pathId = createId("text-path", uid),
      // Pull out props that collide with SVG `<text>`/`<svg>` attribute names
      // — we use these internally for layout and transforms, not as raw DOM
      // attrs. Without this, `{...rest}` spread would set
      // `<text rotate="..." dx="..." dy="...">` (which SVG interprets per
      // glyph, not on the whole text).
      rotate,
      dx,
      dy,
      // `fontSize` is a typed prop (drives `capHeight` defaults), but on the
      // DOM it must be rendered as the kebab-case `font-size` attribute.
      fontSize,
      // Not SVG attributes — consumed by `TextState`
      viewport,
      z,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new TextState(() => ({ rotate, dx, dy, fontSize, viewport, z, ...rest }));
    c.chartCtx.registerComponent({
      name: "Text",
      kind: "mark",
      markInfo: () => textMarkInfo(rest, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const text = c.resolveTextValue(item.d);
        const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
        const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
        const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        const dataRotateTransform = rotate ? `rotate(${rotate}, ${item.x}, ${item.y})` : "";
        $$renderer2.push(`<svg${attributes(
          {
            x: dx ?? 0,
            y: dy ?? 0,
            ...rest.svgProps,
            class: clsx(["lc-text-svg", rest.svgProps?.class])
          },
          void 0,
          void 0,
          void 0,
          3
        )}><text${attributes(
          {
            ...rest,
            x: item.x,
            y: item.y,
            transform: [
              c.viewportTransform(item.x, item.y),
              rest.transform ?? dataRotateTransform
            ].filter(Boolean).join(" ") || void 0,
            "text-anchor": rest.textAnchor ?? "start",
            "dominant-baseline": rest.dominantBaseline ?? "auto",
            "font-size": fontSize,
            fill: resolvedFill,
            "fill-opacity": resolvedFillOpacity,
            stroke: resolvedStroke,
            "stroke-width": resolvedStrokeWidth,
            opacity: resolvedOpacity,
            class: clsx(["lc-text", resolvedClass])
          },
          void 0,
          void 0,
          void 0,
          3
        )}><tspan${attr("x", item.x)}${attr("dy", c.dataModeStartDy)} class="lc-text-tspan">${escape_html(text)}</tspan></text></svg>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><svg${attributes(
        {
          x: dx ?? 0,
          y: dy ?? 0,
          ...rest.svgProps,
          class: clsx(["lc-text-svg", rest.svgProps?.class])
        },
        void 0,
        void 0,
        void 0,
        3
      )}>`);
      if (rest.path) {
        $$renderer2.push(`<!--[0--><defs><!---->`);
        {
          $$renderer2.push(`<path${attr("id", pathId)}${attr("d", rest.path)}></path>`);
        }
        $$renderer2.push(`<!----></defs><text${attributes(
          {
            ...rest,
            dy: dy ?? 0,
            "font-size": fontSize,
            fill: c.staticFill,
            "fill-opacity": c.staticFillOpacity,
            stroke: c.staticStroke,
            "stroke-width": c.staticStrokeWidth,
            opacity: c.staticOpacity,
            transform: rest.transform,
            class: clsx(["lc-text", c.staticClassName])
          },
          void 0,
          void 0,
          void 0,
          3
        )}><textPath${attr_style(`text-anchor: ${stringify(rest.textAnchor ?? "start")};`)}${attr("dominant-baseline", rest.dominantBaseline ?? "auto")}${attr("href", `#${stringify(pathId)}`)}${attr("startOffset", rest.startOffset ?? "0%")} class="lc-text-path">${escape_html(c.wordsByLines.map((line2) => line2.words.join(" ")).join())}</textPath></text>`);
      } else {
        $$renderer2.push(`<!--[-1--><text${attributes(
          {
            ...rest,
            x: c.motionX,
            y: c.motionY,
            transform: [c.viewportTransform(c.motionX, c.motionY), c.transform].filter(Boolean).join(" "),
            "text-anchor": rest.textAnchor ?? "start",
            "dominant-baseline": rest.dominantBaseline ?? "auto",
            "font-size": fontSize,
            fill: c.staticFill,
            "fill-opacity": c.staticFillOpacity,
            stroke: c.staticStroke,
            "stroke-width": c.staticStrokeWidth,
            opacity: c.staticOpacity,
            class: clsx(["lc-text", c.staticClassName])
          },
          void 0,
          void 0,
          void 0,
          3
        )}>`);
        if (rest.segments) {
          $$renderer2.push(`<!--[0--><!--[-->`);
          const each_array_1 = ensure_array_like(rest.segments);
          for (let index = 0, $$length = each_array_1.length; index < $$length; index++) {
            let segment = each_array_1[index];
            $$renderer2.push(`<tspan${attr("dy", index === 0 ? c.startDy : 0)}${attr_class(clsx(["lc-text-tspan", segment.class]))}>${escape_html(segment.value)}</tspan>`);
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push(`<!--[-1--><!--[-->`);
          const each_array_2 = ensure_array_like(c.wordsByLines);
          for (let index = 0, $$length = each_array_2.length; index < $$length; index++) {
            let line2 = each_array_2[index];
            $$renderer2.push(`<tspan${attr("x", c.motionX)}${attr("dy", index === 0 ? c.startDy : getPixelValue(rest.lineHeight ?? "1em"))} class="lc-text-tspan">${escape_html(line2.words.join(" "))}</tspan>`);
          }
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]--></text>`);
      }
      $$renderer2.push(`<!--]--></svg>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { svgRef: svgRefProp, ref: refProp });
  });
}
class RuleState {
  #getProps = () => ({});
  ctx = getChartContext();
  markData = getMarkData();
  constructor(getProps) {
    this.#getProps = getProps;
    this.ctx.registerComponent({ name: "Rule", kind: "composite-mark" });
  }
  #data = derived(() => this.markData(this.#getProps().data));
  get data() {
    return this.#data();
  }
  set data($$value) {
    return this.#data($$value);
  }
  #singleX = derived(() => {
    const x2 = this.#getProps().x;
    return typeof x2 === "number" || x2 instanceof Date || x2 === true || x2 === "$left" || x2 === "$right" || isScaleBand(this.ctx.xScale) && this.ctx.xDomain.includes(x2);
  });
  get singleX() {
    return this.#singleX();
  }
  set singleX($$value) {
    return this.#singleX($$value);
  }
  #singleY = derived(() => {
    const y2 = this.#getProps().y;
    return typeof y2 === "number" || y2 instanceof Date || y2 === true || y2 === "$bottom" || y2 === "$top" || isScaleBand(this.ctx.yScale) && this.ctx.yDomain.includes(y2);
  });
  get singleY() {
    return this.#singleY();
  }
  set singleY($$value) {
    return this.#singleY($$value);
  }
  #xRangeMinMax = derived(() => extent(this.ctx.xRange));
  get xRangeMinMax() {
    return this.#xRangeMinMax();
  }
  set xRangeMinMax($$value) {
    return this.#xRangeMinMax($$value);
  }
  #yRangeMinMax = derived(() => extent(this.ctx.yRange));
  get yRangeMinMax() {
    return this.#yRangeMinMax();
  }
  set yRangeMinMax($$value) {
    return this.#yRangeMinMax($$value);
  }
  #lines = derived(() => {
    const props = this.#getProps();
    const x2 = props.x ?? false;
    const y2 = props.y ?? false;
    const xOffset = props.xOffset ?? 0;
    const yOffset = props.yOffset ?? 0;
    const strokeProp = props.stroke;
    const result = [];
    if (this.singleX) {
      const _x = x2 === true || x2 === "$left" ? this.xRangeMinMax[0] : x2 === "$right" ? this.xRangeMinMax[1] : this.ctx.xScale(x2) + xOffset;
      result.push({
        x1: _x,
        y1: this.ctx.yRange[0] || 0,
        x2: _x,
        y2: this.ctx.yRange[1] || 0,
        axis: "x"
      });
    }
    if (this.singleY) {
      const _y = y2 === true || y2 === "$bottom" ? this.yRangeMinMax[1] : y2 === "$top" ? this.yRangeMinMax[0] : this.ctx.yScale(y2) + yOffset;
      result.push({
        x1: this.ctx.xRange[0] || 0,
        y1: _y,
        x2: this.ctx.xRange[1] || 0,
        y2: _y,
        axis: "y"
      });
    }
    if (!this.singleX && !this.singleY) {
      const xAccessor = x2 !== false ? accessor(x2) : this.ctx.x;
      const yAccessor = y2 !== false ? accessor(y2) : this.ctx.y;
      const xBandOffset = isScaleBand(this.ctx.xScale) ? this.ctx.xScale.bandwidth() / 2 : 0;
      const yBandOffset = isScaleBand(this.ctx.yScale) ? this.ctx.yScale.bandwidth() / 2 : 0;
      for (const d of this.data) {
        const xValue = xAccessor(d);
        const yValue = yAccessor(d);
        const x1Value = Array.isArray(xValue) ? xValue[0] : isScaleNumeric(this.ctx.xScale) ? 0 : xValue;
        const x2Value = Array.isArray(xValue) ? xValue[1] : xValue;
        const y1Value = Array.isArray(yValue) ? yValue[0] : isScaleNumeric(this.ctx.yScale) ? 0 : yValue;
        const y2Value = Array.isArray(yValue) ? yValue[1] : yValue;
        result.push({
          x1: this.ctx.xScale(x1Value) + xBandOffset + xOffset,
          y1: this.ctx.yScale(y1Value) + yBandOffset + yOffset,
          x2: this.ctx.xScale(x2Value) + xBandOffset + xOffset,
          y2: this.ctx.yScale(y2Value) + yBandOffset + yOffset,
          axis: Array.isArray(yValue) || isScaleBand(this.ctx.xScale) ? "x" : "y",
          stroke: strokeProp ?? this.ctx.config.c ? this.ctx.cGet(d) : null
        });
      }
    }
    return result.filter((line2) => {
      return line2.x1 >= this.xRangeMinMax[0] && line2.x2 <= this.xRangeMinMax[1] && line2.y1 >= this.yRangeMinMax[0] && line2.y2 <= this.yRangeMinMax[1];
    });
  });
  get lines() {
    return this.#lines();
  }
  set lines($$value) {
    return this.#lines($$value);
  }
}
function Rule_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Group: Group2,
      Line,
      Circle,
      data: dataProp,
      x: x2 = false,
      xOffset = 0,
      y: y2 = false,
      yOffset = 0,
      stroke: strokeProp,
      seriesKey,
      class: className,
      children,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const c = new RuleState(() => ({ data: dataProp, x: x2, xOffset, y: y2, yOffset, stroke: strokeProp }));
    if (Group2) {
      $$renderer2.push("<!--[-->");
      Group2($$renderer2, {
        class: "lc-rule-g",
        seriesKey,
        children: ($$renderer3) => {
          $$renderer3.push(`<!--[-->`);
          const each_array = ensure_array_like(c.lines);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let line2 = each_array[$$index];
            const stroke = line2.stroke ?? strokeProp;
            if (c.ctx.radial) {
              $$renderer3.push("<!--[0-->");
              if (line2.axis === "x") {
                $$renderer3.push("<!--[0-->");
                const [x1, y1] = pointRadial(line2.x1, line2.y1);
                const [x22, y22] = pointRadial(line2.x2, line2.y2);
                if (Line) {
                  $$renderer3.push("<!--[-->");
                  Line($$renderer3, spread_props([
                    restProps,
                    {
                      x1,
                      y1,
                      x2: x22,
                      y2: y22,
                      stroke,
                      class: clsx$1("lc-rule-x-radial-line", className)
                    }
                  ]));
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              } else if (line2.axis === "y") {
                $$renderer3.push("<!--[1-->");
                if (Circle) {
                  $$renderer3.push("<!--[-->");
                  Circle($$renderer3, {
                    r: line2.y1,
                    stroke,
                    class: clsx$1("lc-rule-y-radial-circle", className)
                  });
                  $$renderer3.push("<!--]-->");
                } else {
                  $$renderer3.push("<!--[!-->");
                  $$renderer3.push("<!--]-->");
                }
              } else {
                $$renderer3.push("<!--[-1-->");
              }
              $$renderer3.push(`<!--]-->`);
            } else {
              $$renderer3.push("<!--[-1-->");
              if (Line) {
                $$renderer3.push("<!--[-->");
                Line($$renderer3, spread_props([
                  restProps,
                  {
                    x1: line2.x1,
                    y1: line2.y1,
                    x2: line2.x2,
                    y2: line2.y2,
                    stroke,
                    class: clsx$1(line2.axis === "x" ? "lc-rule-x-line" : "lc-rule-y-line", className)
                  }
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            }
            $$renderer3.push(`<!--]-->`);
          }
          $$renderer3.push(`<!--]-->`);
        },
        $$slots: { default: true }
      });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
const defaultKey$1 = (_, i) => i;
function resolveCircle(d, props, chartCtx, geo) {
  const cxDefault = typeof props.cx === "number" ? props.cx : props.cx == null && chartCtx.config.x != null ? Number(chartCtx.xGet(d)) || 0 : 0;
  const cyDefault = typeof props.cy === "number" ? props.cy : props.cy == null && chartCtx.config.y != null ? Number(chartCtx.yGet(d)) || 0 : 0;
  const rDefault = typeof props.r === "number" ? props.r : props.r == null && chartCtx.config.r != null ? Number(chartCtx.rGet(d)) || 1 : 1;
  if (geo.projection) {
    const [projX, projY] = resolveGeoDataPair(props.cx, props.cy, d, geo.projection);
    return {
      cx: projX,
      cy: projY,
      r: resolveDataProp(props.r, d, chartCtx.rScale, rDefault)
    };
  }
  return {
    cx: resolveDataProp(props.cx, d, chartCtx.xScale, cxDefault),
    cy: resolveDataProp(props.cy, d, chartCtx.yScale, cyDefault),
    r: resolveDataProp(props.r, d, chartCtx.rScale, rDefault)
  };
}
class CircleState {
  // Default initializer so derived class fields below can safely call this
  // before the constructor body sets the real getter.
  #getProps = () => ({});
  // Contexts (must be read inside a Svelte component setup, which is where
  // CircleState is instantiated).
  chartCtx = getChartContext();
  markData = getMarkData();
  geo = getGeoContext();
  #layerIsometric = getLayerIsometric();
  /** The chart's `isometricLift` when the circles float off the floor, else `null` */
  #lift = derived(() => markLift(this.chartCtx, this.#layerIsometric, this.#getProps().z, this.dataMode));
  #viewportMatrix = derived(() => this.#getProps().viewport ? viewportMatrix(this.#layerIsometric()) : null);
  get viewportMatrix() {
    return this.#viewportMatrix();
  }
  set viewportMatrix($$value) {
    return this.#viewportMatrix($$value);
  }
  viewportTransform(cx, cy) {
    const m = this.viewportMatrix;
    if (!m) return "";
    return `translate(${cx},${cy}) ${matrixToString(m)} translate(${-cx},${-cy})`;
  }
  #dashArrayResolved = derived(() => parseDashArray(this.#getProps().dashArray));
  get dashArrayResolved() {
    return this.#dashArrayResolved();
  }
  set dashArrayResolved($$value) {
    return this.#dashArrayResolved($$value);
  }
  #dashArrayAttr = derived(() => this.dashArrayResolved ? this.dashArrayResolved.join(" ") : void 0);
  get dashArrayAttr() {
    return this.#dashArrayAttr();
  }
  set dashArrayAttr($$value) {
    return this.#dashArrayAttr($$value);
  }
  #dataMode = derived(() => this.#getProps().data != null || hasAnyDataProp(this.#getProps().cx, this.#getProps().cy, this.#getProps().r));
  get dataMode() {
    return this.#dataMode();
  }
  set dataMode($$value) {
    return this.#dataMode($$value);
  }
  #resolvedData = derived(() => this.dataMode ? this.markData(this.#getProps().data) : []);
  #dataMotionMap = null;
  #resolvedItems = derived(() => {
    if (!this.dataMode) return [];
    const props = this.#getProps();
    const keyFn = props.key ?? defaultKey$1;
    const items = this.#resolvedData().map((d, i) => {
      const key = keyFn(d, i);
      const resolved = resolveCircle(d, props, this.chartCtx, this.geo);
      const animated = this.#dataMotionMap?.get(key);
      return {
        d,
        key,
        cx: animated?.cx ?? resolved.cx,
        cy: animated?.cy ?? resolved.cy,
        r: animated?.r ?? resolved.r
      };
    });
    const m = this.#layerIsometric();
    const lift = this.#lift();
    if (!m || !lift) return items;
    return raiseItems(items, ["cx", "cy"], m, lift, (item) => this.chartCtx.heightOf(item.d, props.z)[1]);
  });
  get resolvedItems() {
    return this.#resolvedItems();
  }
  set resolvedItems($$value) {
    return this.#resolvedItems($$value);
  }
  #motionCx;
  #motionCy;
  #motionR;
  #staticFill = derived(() => typeof this.#getProps().fill === "string" ? this.#getProps().fill : void 0);
  get staticFill() {
    return this.#staticFill();
  }
  set staticFill($$value) {
    return this.#staticFill($$value);
  }
  #staticFillOpacity = derived(() => typeof this.#getProps().fillOpacity === "number" ? this.#getProps().fillOpacity : void 0);
  get staticFillOpacity() {
    return this.#staticFillOpacity();
  }
  set staticFillOpacity($$value) {
    return this.#staticFillOpacity($$value);
  }
  #staticStroke = derived(() => typeof this.#getProps().stroke === "string" ? this.#getProps().stroke : void 0);
  get staticStroke() {
    return this.#staticStroke();
  }
  set staticStroke($$value) {
    return this.#staticStroke($$value);
  }
  #staticStrokeWidth = derived(() => typeof this.#getProps().strokeWidth === "number" ? this.#getProps().strokeWidth : void 0);
  get staticStrokeWidth() {
    return this.#staticStrokeWidth();
  }
  set staticStrokeWidth($$value) {
    return this.#staticStrokeWidth($$value);
  }
  #staticOpacity = derived(() => typeof this.#getProps().opacity === "number" ? this.#getProps().opacity : void 0);
  get staticOpacity() {
    return this.#staticOpacity();
  }
  set staticOpacity($$value) {
    return this.#staticOpacity($$value);
  }
  #staticClassName = derived(() => typeof this.#getProps().class === "string" ? this.#getProps().class : void 0);
  get staticClassName() {
    return this.#staticClassName();
  }
  set staticClassName($$value) {
    return this.#staticClassName($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
    const initial = getProps();
    const initialCx = initial.initialCx ?? (typeof initial.cx === "number" ? initial.cx : 0);
    const initialCy = initial.initialCy ?? (typeof initial.cy === "number" ? initial.cy : 0);
    const initialR = initial.initialR ?? (typeof initial.r === "number" ? initial.r : 1);
    this.#motionCx = createMotion(initialCx, () => typeof getProps().cx === "number" ? getProps().cx : 0, initial.motion);
    this.#motionCy = createMotion(initialCy, () => typeof getProps().cy === "number" ? getProps().cy : 0, initial.motion);
    this.#motionR = createMotion(initialR, () => typeof getProps().r === "number" ? getProps().r : 1, initial.motion);
    this.#dataMotionMap = createDataMotionMap(initial.motion);
    if (this.#dataMotionMap) {
      this.#dataMotionMap;
    }
  }
  /** Pixel mode: raised by `z` on an `isometric` floor */
  #raise(axis) {
    const z = this.#getProps().z;
    return this.#lift() && typeof z === "number" ? this.#lift()[axis] * z : 0;
  }
  get motionCx() {
    return this.#motionCx.current + this.#raise("x");
  }
  get motionCy() {
    return this.#motionCy.current + this.#raise("y");
  }
  get motionR() {
    return this.#motionR.current;
  }
}
function circleMarkInfo(props, dataMode) {
  if (!dataMode) return {};
  return {
    data: props.data,
    x: typeof props.cx === "string" ? props.cx : void 0,
    y: typeof props.cy === "string" ? props.cy : void 0,
    color: typeof props.fill === "string" ? props.fill : void 0
  };
}
function Circle_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref: refProp = void 0, $$slots, $$events, ...props } = $$props;
    const c = new CircleState(() => props);
    const rest = derived(() => exclude_from_object(props, ["z", "viewport"]));
    c.chartCtx.registerComponent({
      name: "Circle",
      kind: "mark",
      markInfo: () => circleMarkInfo(rest(), c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedFill = resolveColorProp(rest().fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest().stroke, item.d, c.chartCtx.cScale);
        const resolvedFillOpacity = resolveStyleProp(rest().fillOpacity, item.d);
        const resolvedStrokeWidth = resolveStyleProp(rest().strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest().opacity, item.d);
        const resolvedClass = resolveStyleProp(rest().class, item.d);
        $$renderer2.push(`<circle${attributes(
          {
            ...rest(),
            cx: item.cx,
            cy: item.cy,
            r: item.r,
            transform: c.viewportTransform(item.cx, item.cy) || void 0,
            fill: resolvedFill,
            "fill-opacity": resolvedFillOpacity,
            stroke: resolvedStroke,
            "stroke-width": resolvedStrokeWidth,
            opacity: resolvedOpacity,
            "stroke-dasharray": c.dashArrayAttr,
            class: clsx(clsx$1("lc-circle", resolvedClass))
          },
          void 0,
          void 0,
          void 0,
          3
        )}></circle>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><circle${attributes(
        {
          ...rest(),
          cx: c.motionCx,
          cy: c.motionCy,
          r: c.motionR,
          transform: c.viewportTransform(c.motionCx, c.motionCy) || void 0,
          fill: c.staticFill,
          "fill-opacity": c.staticFillOpacity,
          stroke: c.staticStroke,
          "stroke-width": c.staticStrokeWidth,
          opacity: c.staticOpacity,
          "stroke-dasharray": c.dashArrayAttr,
          class: clsx(clsx$1("lc-circle", c.staticClassName))
        },
        void 0,
        void 0,
        void 0,
        3
      )}></circle>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Rule_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Rule_base($$renderer, spread_props([{ Group: Group_svg, Line: Line_svg, Circle: Circle_svg }, props]));
}
function Axis_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Axis_base($$renderer, spread_props([{ Group: Group_svg, Line: Line_svg, Text: Text_svg, Rule: Rule_svg }, props]));
}
function isTransparentFill(fill) {
  if (!fill || fill === "none" || fill === "transparent")
    return true;
  return /rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*0\s*\)/.test(fill);
}
function needsCSSResolution(value2) {
  if (typeof value2 !== "string")
    return false;
  return value2.includes("var(") || value2.toLowerCase() === "currentcolor";
}
const CANVAS_STYLES_ELEMENT_ID = "__layerchart_canvas_styles_id";
function parseStyleString(styleString) {
  if (!styleString)
    return {};
  const styles = {};
  const declarations = styleString.split(";").filter((s) => s.trim());
  for (const declaration of declarations) {
    const colonIndex = declaration.indexOf(":");
    if (colonIndex === -1)
      continue;
    const property = declaration.slice(0, colonIndex).trim();
    const value2 = declaration.slice(colonIndex + 1).trim();
    if (!property || !value2)
      continue;
    const camelProperty = property.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
    styles[camelProperty] = value2;
  }
  return styles;
}
const supportedStyles = [
  "fill",
  "fillOpacity",
  "stroke",
  "strokeOpacity",
  "strokeWidth",
  "strokeDasharray",
  "opacity",
  "fontWeight",
  "fontSize",
  "fontFamily",
  "textAnchor",
  "textAlign",
  "paintOrder"
];
function _getComputedStyles(canvas, { styles, classes } = {}) {
  if (typeof document === "undefined") {
    const merged = { ...styles };
    if (!merged.fontSize)
      merged.fontSize = "10px";
    if (!merged.fontFamily)
      merged.fontFamily = "sans-serif";
    return merged;
  }
  try {
    let svg = document.getElementById(CANVAS_STYLES_ELEMENT_ID);
    if (!svg) {
      svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("id", CANVAS_STYLES_ELEMENT_ID);
      svg.style.display = "none";
      canvas.after(svg);
    }
    svg = svg;
    svg.removeAttribute("style");
    svg.removeAttribute("class");
    if (styles) {
      Object.assign(svg.style, styles);
    }
    svg.style.display = "none";
    if (classes) {
      svg.setAttribute("class", clsx$1(classes).split(" ").filter((s) => !s.startsWith("transition-")).join(" "));
    }
    const computedStyles = supportedStyles.reduce((acc, style) => {
      acc[style] = window.getComputedStyle(svg)[style];
      return acc;
    }, {});
    return computedStyles;
  } catch (e) {
    console.error("Unable to get computed styles", e);
    return {};
  }
}
function getComputedStylesKey(canvas, { styles, classes } = {}) {
  return JSON.stringify({ canvasId: canvas.id, styles, classes });
}
const getComputedStyles = memoize(_getComputedStyles, {
  cacheKey: ([canvas, styleOptions]) => {
    return getComputedStylesKey(canvas, styleOptions);
  }
});
function render(ctx, render2, styleOptions = {}, { applyText } = {}) {
  const parsedInlineStyles = parseStyleString(styleOptions.style);
  const mergedStyles = { ...styleOptions.styles, ...parsedInlineStyles };
  let resolvedStyles;
  if (typeof document === "undefined" || styleOptions.classes == null && !Object.values(mergedStyles).some(needsCSSResolution)) {
    resolvedStyles = mergedStyles;
    if (typeof document === "undefined") {
      if (!resolvedStyles.stroke && !resolvedStyles.fill) {
        resolvedStyles = { ...resolvedStyles, stroke: "black" };
      }
    }
  } else {
    const { constantStyles, variableStyles } = Object.entries(mergedStyles).reduce((acc, [key, value2]) => {
      if (needsCSSResolution(value2)) {
        acc.variableStyles[key] = value2;
      } else if (typeof value2 === "number" || typeof value2 === "string") {
        acc.constantStyles[key] = value2;
      }
      return acc;
    }, { constantStyles: {}, variableStyles: {} });
    const computedStyles = getComputedStyles(ctx.canvas, {
      styles: variableStyles,
      classes: styleOptions.classes
    });
    resolvedStyles = { ...computedStyles, ...constantStyles };
  }
  const paintOrder = resolvedStyles?.paintOrder === "stroke" ? ["stroke", "fill"] : ["fill", "stroke"];
  if (resolvedStyles?.opacity) {
    ctx.globalAlpha *= Number(resolvedStyles?.opacity);
  }
  if (applyText) {
    const fontSize = resolvedStyles.fontSize || "10px";
    const fontFamily = resolvedStyles.fontFamily || "sans-serif";
    const fontWeight = resolvedStyles.fontWeight || "";
    ctx.font = `${fontWeight} ${fontSize} ${fontFamily}`.trim();
    if (resolvedStyles.textAnchor === "middle") {
      ctx.textAlign = "center";
    } else if (resolvedStyles.textAnchor === "end") {
      ctx.textAlign = "right";
    } else if (resolvedStyles.textAnchor === "start") {
      ctx.textAlign = "left";
    } else if (resolvedStyles.textAlign) {
      ctx.textAlign = resolvedStyles.textAlign;
    }
  }
  if (resolvedStyles.strokeDasharray && resolvedStyles.strokeDasharray !== "none") {
    const dashArray = resolvedStyles.strokeDasharray.split(/[\s,]+/).filter((s) => s.length > 0).map((s) => Number(s.replace("px", "")));
    if (dashArray.length > 0 && dashArray.every((n) => !isNaN(n))) {
      ctx.setLineDash(dashArray);
    }
  }
  for (const attr2 of paintOrder) {
    if (attr2 === "fill") {
      const fill = styleOptions.styles?.fill && (typeof CanvasGradient !== "undefined" && styleOptions.styles?.fill instanceof CanvasGradient || typeof CanvasPattern !== "undefined" && styleOptions.styles?.fill instanceof CanvasPattern || !needsCSSResolution(styleOptions.styles?.fill)) ? styleOptions.styles.fill : resolvedStyles?.fill;
      if (fill && !isTransparentFill(fill)) {
        const currentGlobalAlpha = ctx.globalAlpha;
        const fillOpacity = Number(resolvedStyles?.fillOpacity);
        ctx.globalAlpha *= isNaN(fillOpacity) ? 1 : fillOpacity;
        const paint = boxPaints.get(fill);
        const box = paint ? render2.box?.() ?? canvasBox(ctx) : null;
        if (paint && box && render2.fillBox) {
          ctx.fillStyle = fill;
          render2.fillBox(ctx, box);
        } else {
          ctx.fillStyle = paint && box ? boxGradient(ctx, paint, box) : fill;
          render2.fill(ctx);
        }
        ctx.globalAlpha = currentGlobalAlpha;
      }
    } else if (attr2 === "stroke") {
      const stroke = styleOptions.styles?.stroke && (typeof CanvasGradient !== "undefined" && styleOptions.styles?.stroke instanceof CanvasGradient || !needsCSSResolution(styleOptions.styles?.stroke)) ? styleOptions.styles?.stroke : resolvedStyles?.stroke;
      if (stroke && !["none"].includes(stroke)) {
        const currentGlobalAlpha = ctx.globalAlpha;
        const strokeOpacity = Number(resolvedStyles?.strokeOpacity);
        Number(resolvedStyles?.opacity);
        if (!isNaN(strokeOpacity) && strokeOpacity !== 1) {
          ctx.globalAlpha *= strokeOpacity;
        }
        ctx.lineWidth = typeof resolvedStyles?.strokeWidth === "string" ? Number(resolvedStyles?.strokeWidth?.replace("px", "")) : resolvedStyles?.strokeWidth ?? 1;
        const paint = boxPaints.get(stroke);
        const box = paint ? render2.box?.() ?? canvasBox(ctx) : null;
        ctx.strokeStyle = paint && box ? boxGradient(ctx, paint, box) : stroke;
        render2.stroke(ctx);
        ctx.globalAlpha = currentGlobalAlpha;
      }
    }
  }
}
function renderPathData(ctx, pathData, styleOptions = {}) {
  const path2 = new Path2D(pathData ?? "");
  render(ctx, {
    fill: (ctx2) => ctx2.fill(path2),
    stroke: (ctx2) => ctx2.stroke(path2),
    box: () => pathBox(pathData),
    fillBox: (ctx2, box) => {
      const inBox = new Path2D();
      inBox.addPath(path2, box.inverse());
      ctx2.save();
      ctx2.transform(box.a, box.b, box.c, box.d, box.e, box.f);
      ctx2.fill(inBox);
      ctx2.restore();
    }
  }, styleOptions);
}
function renderText(ctx, text, coords, styleOptions = {}) {
  if (text) {
    render(ctx, {
      fill: (ctx2) => ctx2.fillText(text.toString(), coords.x, coords.y),
      stroke: (ctx2) => ctx2.strokeText(text.toString(), coords.x, coords.y),
      box: () => {
        const m = ctx.measureText(text.toString());
        return boxMatrix(coords.x - m.actualBoundingBoxLeft, coords.y - m.actualBoundingBoxAscent, m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent);
      }
    }, styleOptions, { applyText: true });
  }
}
function renderRect(ctx, coords, styleOptions = {}) {
  const { x: x2, y: y2, width, height, corners } = coords;
  const rx = coords.rx ?? 0;
  const ry = coords.ry ?? rx;
  const perCorner = corners && !corners.every((c) => c === corners[0]);
  if (!perCorner && rx === 0 && ry === 0 && !corners) {
    render(ctx, {
      fill: (ctx2) => ctx2.fillRect(x2, y2, width, height),
      stroke: (ctx2) => ctx2.strokeRect(x2, y2, width, height),
      box: () => boxMatrix(x2, y2, width, height),
      fillBox: (ctx2, box) => {
        ctx2.beginPath();
        ctx2.rect(x2, y2, width, height);
        fillIn(ctx2, box);
      }
    }, styleOptions);
    return;
  }
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x2, y2, width, height, corners ?? [rx, ry]);
    render(ctx, {
      fill: (ctx2) => ctx2.fill(),
      stroke: (ctx2) => ctx2.stroke(),
      box: () => boxMatrix(x2, y2, width, height),
      fillBox: fillIn
    }, styleOptions);
    ctx.closePath();
    return;
  }
  if (corners) {
    const pathData2 = roundedRectPath(x2, y2, width, height, corners);
    renderPathData(ctx, pathData2, styleOptions);
    return;
  }
  const clampedRx = Math.min(rx, width / 2);
  const clampedRy = Math.min(ry, height / 2);
  const pathData = [
    `M${x2 + clampedRx},${y2}`,
    // Move to top-left (after corner)
    `h${width - 2 * clampedRx}`,
    // Top edge
    `a${clampedRx},${clampedRy} 0 0 1 ${clampedRx},${clampedRy}`,
    // Top-right corner
    `v${height - 2 * clampedRy}`,
    // Right edge
    `a${clampedRx},${clampedRy} 0 0 1 ${-clampedRx},${clampedRy}`,
    // Bottom-right corner
    `h${2 * clampedRx - width}`,
    // Bottom edge
    `a${clampedRx},${clampedRy} 0 0 1 ${-clampedRx},${-clampedRy}`,
    // Bottom-left corner
    `v${2 * clampedRy - height}`,
    // Left edge
    `a${clampedRx},${clampedRy} 0 0 1 ${clampedRx},${-clampedRy}`,
    // Top-left corner
    "z"
    // Close path
  ].join(" ");
  renderPathData(ctx, pathData, styleOptions);
}
function renderCircle(ctx, coords, styleOptions = {}) {
  ctx.beginPath();
  ctx.arc(coords.cx, coords.cy, coords.r, 0, 2 * Math.PI);
  render(ctx, {
    fill: (ctx2) => {
      ctx2.fill();
    },
    stroke: (ctx2) => {
      ctx2.stroke();
    },
    box: () => boxMatrix(coords.cx - coords.r, coords.cy - coords.r, 2 * coords.r, 2 * coords.r),
    fillBox: fillIn
  }, styleOptions);
  ctx.closePath();
}
function _createLinearGradient(ctx, x0, y0, x1, y1, stops) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const { offset, color: color2 } of stops) {
    gradient.addColorStop(offset, color2);
  }
  return gradient;
}
const createLinearGradient = memoize(_createLinearGradient, {
  cacheKey: (args) => JSON.stringify(args.slice(1))
  // Ignore `ctx` argument
});
function _createPattern(ctx, width, height, shapes, background) {
  const patternCanvas = document.createElement("canvas");
  const patternCtx = patternCanvas.getContext("2d");
  ctx.canvas.after(patternCanvas);
  const dpr = (typeof window !== "undefined" ? window.devicePixelRatio : 1) || 1;
  patternCanvas.width = Math.max(1, Math.round(width * dpr));
  patternCanvas.height = Math.max(1, Math.round(height * dpr));
  patternCtx.scale(dpr, dpr);
  if (background) {
    patternCtx.fillStyle = background;
    if (boxPaints.has(background)) {
      patternCtx.beginPath();
      patternCtx.rect(0, 0, width, height);
      fillIn(patternCtx, boxMatrix(0, 0, width, height));
    } else {
      patternCtx.fillRect(0, 0, width, height);
    }
  }
  for (const shape of shapes) {
    patternCtx.save();
    if (shape.type === "circle") {
      renderCircle(patternCtx, { cx: shape.cx, cy: shape.cy, r: shape.r }, { styles: { fill: shape.fill, opacity: shape.opacity } });
    } else if (shape.type === "line") {
      renderPathData(patternCtx, shape.path, {
        styles: { stroke: shape.stroke, strokeWidth: shape.strokeWidth, opacity: shape.opacity }
      });
    } else if (shape.type === "rect") {
      const rx = typeof shape.rx === "string" ? toRectCornerPx(shape.rx, shape.width) : shape.rx;
      const ry = typeof shape.ry === "string" ? toRectCornerPx(shape.ry, shape.height) : shape.ry ?? rx;
      renderRect(patternCtx, { x: shape.x, y: shape.y, width: shape.width, height: shape.height, rx, ry }, { styles: { fill: shape.fill, opacity: shape.opacity } });
    }
    patternCtx.restore();
  }
  const pattern = ctx.createPattern(patternCanvas, "repeat");
  if (pattern) {
    const sx = width / patternCanvas.width;
    const sy = height / patternCanvas.height;
    pattern.setTransform(new DOMMatrix([sx, 0, 0, sy, 0, 0]));
  }
  ctx.canvas.parentElement?.removeChild(patternCanvas);
  return pattern;
}
const createPattern = memoize(_createPattern, {
  // Ignore `ctx` argument, and tell gradient backgrounds apart (each stringifies as `{}`)
  cacheKey: (args) => JSON.stringify(args.slice(1), (_key, value2) => value2 && typeof value2 === "object" && !Array.isArray(value2) && !isPlainObject(value2) ? `paint:${paintId(value2)}` : value2)
});
function toRectCornerPx(value2, max2) {
  if (value2.endsWith("%")) {
    const pct = parseFloat(value2);
    if (!Number.isFinite(pct))
      return 0;
    return max2 / 2 * (pct / 100);
  }
  const n = parseFloat(value2);
  return Number.isFinite(n) ? n : 0;
}
function renderExtrudedShades(ctx, shades, opacity = 1) {
  ctx.save();
  ctx.globalAlpha *= opacity;
  for (const side of shades) {
    ctx.fillStyle = `rgba(0,0,0,${side.opacity})`;
    ctx.fill(new Path2D(side.d));
  }
  ctx.restore();
}
const boxPaints = /* @__PURE__ */ new WeakMap();
function setBoxPaint(gradient, paint) {
  boxPaints.set(gradient, paint);
}
function boxMatrix(x2, y2, width, height) {
  if (width < 0)
    [x2, width] = [x2 + width, -width];
  if (height < 0)
    [y2, height] = [y2 + height, -height];
  return new DOMMatrix([width || 1, 0, 0, height || 1, x2, y2]);
}
function canvasBox(ctx) {
  return boxMatrix(0, 0, ctx.canvas.clientWidth, ctx.canvas.clientHeight);
}
function fillIn(ctx, box) {
  ctx.save();
  ctx.transform(box.a, box.b, box.c, box.d, box.e, box.f);
  ctx.fill();
  ctx.restore();
}
function boxGradient(ctx, paint, box) {
  const start = box.transformPoint({ x: paint.x1, y: paint.y1 });
  const end = box.transformPoint({ x: paint.x2, y: paint.y2 });
  return createLinearGradient(ctx, start.x, start.y, end.x, end.y, paint.stops);
}
let measurePath = null;
const pathBoxes = /* @__PURE__ */ new Map();
function pathBox(pathData) {
  if (!pathData || typeof document === "undefined")
    return null;
  let box = pathBoxes.get(pathData);
  if (box === void 0) {
    if (!measurePath?.isConnected) {
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("aria-hidden", "true");
      svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden;visibility:hidden;pointer-events:none";
      measurePath = document.createElementNS("http://www.w3.org/2000/svg", "path");
      svg.append(measurePath);
      document.body.append(svg);
    }
    measurePath.setAttribute("d", pathData);
    const { x: x2, y: y2, width, height } = measurePath.getBBox();
    box = boxMatrix(x2, y2, width, height);
    if (pathBoxes.size > 500)
      pathBoxes.clear();
    pathBoxes.set(pathData, box);
  }
  return box;
}
const paintIds = /* @__PURE__ */ new WeakMap();
let nextPaintId = 0;
function paintId(paint) {
  let id = paintIds.get(paint);
  if (id === void 0)
    paintIds.set(paint, id = nextPaintId++);
  return id;
}
function isPlainObject(value2) {
  const proto = Object.getPrototypeOf(value2);
  return proto === Object.prototype || proto === null;
}
function createKey(getValue) {
  const value2 = derived(getValue);
  const key = derived(() => value2() && typeof value2() === "object" ? objectId(value2()) : value2());
  return {
    get current() {
      return key();
    }
  };
}
function Line_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...rest } = $$props;
    const c = new LineState(() => rest);
    function getStyleOptions(styleOverrides, itemFill, itemStroke, itemFillOpacity, itemStrokeWidth, itemOpacity, itemClass) {
      return styleOverrides ? merge(
        {
          styles: { strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth }
        },
        styleOverrides
      ) : {
        // Use raw `rest.fill` / `rest.stroke` (not `staticFill`) so canvas
        // accepts non-string values like `CanvasPattern` / `CanvasGradient`.
        styles: {
          fill: itemFill ?? rest.fill,
          fillOpacity: itemFillOpacity ?? c.staticFillOpacity,
          stroke: itemStroke ?? rest.stroke,
          strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth,
          opacity: itemOpacity ?? c.staticOpacity
        },
        classes: clsx$1("lc-line", itemClass ?? c.staticClassName),
        style: [
          rest.style,
          c.dashArrayAttr ? `stroke-dasharray: ${c.dashArrayAttr}` : void 0
        ].filter(Boolean).join("; ") || void 0
      };
    }
    function render2(ctx, styleOverrides) {
      if (c.dataMode) {
        for (const item of c.resolvedItems) {
          const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
          const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
          const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
          const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
          const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
          const resolvedClass = resolveStyleProp(rest.class, item.d);
          const styleOpts = getStyleOptions(styleOverrides, resolvedFill, resolvedStroke, resolvedFillOpacity, resolvedStrokeWidth, resolvedOpacity, resolvedClass);
          const pathData = `M ${item.x1},${item.y1} L ${item.x2},${item.y2}`;
          renderPathData(ctx, pathData, styleOpts);
        }
      } else {
        const styleOpts = getStyleOptions(styleOverrides);
        const pathData = `M ${c.motionX1},${c.motionY1} L ${c.motionX2},${c.motionY2}`;
        renderPathData(ctx, pathData, styleOpts);
      }
    }
    const fillKey = createKey(() => rest.fill);
    const strokeKey = createKey(() => rest.stroke);
    c.chartCtx.registerComponent({
      name: "Line",
      kind: "mark",
      markInfo: () => lineMarkInfo(rest, c.dataMode),
      canvasRender: {
        render: render2,
        events: {
          click: rest.onclick,
          pointerenter: rest.onpointerenter,
          pointermove: rest.onpointermove,
          pointerleave: rest.onpointerleave
        },
        deps: () => [
          c.dataMode,
          c.dataMode ? c.resolvedItems : null,
          c.motionX1,
          c.motionY1,
          c.motionX2,
          c.motionY2,
          fillKey.current,
          strokeKey.current,
          rest.strokeWidth,
          rest.opacity,
          rest.class,
          rest.style,
          c.dashArrayAttr
        ]
      }
    });
  });
}
function Text_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...rest } = $$props;
    const c = new TextState(() => rest);
    function getTextStyles(styleOverrides, itemFill, itemStroke, itemFillOpacity, itemStrokeWidth, itemOpacity, itemClass) {
      return styleOverrides ? merge(
        {
          styles: { strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth }
        },
        styleOverrides
      ) : {
        // Use raw `rest.fill` / `rest.stroke` (not `staticFill`) so canvas
        // accepts non-string values like `CanvasPattern` / `CanvasGradient`.
        styles: {
          fill: itemFill ?? rest.fill,
          fillOpacity: itemFillOpacity ?? c.staticFillOpacity,
          stroke: itemStroke ?? rest.stroke,
          strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth,
          opacity: itemOpacity ?? c.staticOpacity,
          paintOrder: "stroke",
          ...rest.fontSize != null ? {
            fontSize: typeof rest.fontSize === "number" ? `${rest.fontSize}px` : rest.fontSize
          } : {},
          ...(rest.textAnchor ?? "start") !== "start" ? { textAnchor: rest.textAnchor } : {}
        },
        classes: clsx$1("lc-text", itemClass ?? c.staticClassName),
        style: rest.style
      };
    }
    function faceViewer(ctx, x2, y2) {
      const m = c.viewportMatrix;
      if (!m) return;
      ctx.translate(x2, y2);
      ctx.transform(m.a, m.b, m.c, m.d, 0, 0);
      ctx.translate(-x2, -y2);
    }
    function render2(ctx, styleOverrides) {
      const textAnchor = rest.textAnchor ?? "start";
      rest.verticalAnchor ?? "end";
      const lineHeight = rest.lineHeight ?? "1em";
      const dx = rest.dx ?? 0;
      const dy = rest.dy ?? 0;
      const rotate = rest.rotate;
      if (c.dataMode) {
        const baseStyles = getTextStyles(styleOverrides);
        const computedStyles = getComputedStyles(ctx.canvas, baseStyles);
        ctx.font = `${computedStyles.fontSize} ${computedStyles.fontFamily}`;
        const textAlign = textAnchor === "middle" ? "center" : textAnchor === "end" ? "end" : "start";
        ctx.textAlign = textAlign;
        for (const item of c.resolvedItems) {
          const text = c.resolveTextValue(item.d);
          const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
          const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
          const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
          const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
          const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
          const resolvedClass = resolveStyleProp(rest.class, item.d);
          const itemStyles = getTextStyles(styleOverrides, resolvedFill, resolvedStroke, resolvedFillOpacity, resolvedStrokeWidth, resolvedOpacity, resolvedClass);
          ctx.save();
          faceViewer(ctx, item.x + getPixelValue(dx), item.y + getPixelValue(dy));
          if (rotate !== void 0) {
            const radians2 = degreesToRadians(rotate);
            ctx.translate(item.x, item.y);
            ctx.rotate(radians2);
            ctx.translate(-item.x, -item.y);
          }
          renderText(
            ctx,
            text,
            {
              x: item.x + getPixelValue(dx),
              y: item.y + getPixelValue(dy) + c.dataModeStartDy
            },
            itemStyles
          );
          ctx.restore();
        }
      } else {
        const styles = getTextStyles(styleOverrides);
        const effectiveLineHeight = getPixelValue(lineHeight);
        const baseY = getPixelValue(c.motionY) + getPixelValue(dy) + getPixelValue(c.startDy);
        const baseX = getPixelValue(c.motionX) + getPixelValue(dx);
        ctx.save();
        faceViewer(ctx, baseX, getPixelValue(c.motionY) + getPixelValue(dy));
        if (rotate !== void 0) {
          const centerX = getPixelValue(c.motionX);
          const centerY = getPixelValue(c.motionY);
          const radians2 = degreesToRadians(rotate);
          ctx.translate(centerX, centerY);
          ctx.rotate(radians2);
          ctx.translate(-centerX, -centerY);
        }
        const computedStyles = getComputedStyles(ctx.canvas, styles);
        ctx.font = `${computedStyles.fontSize} ${computedStyles.fontFamily}`;
        const textAlign = textAnchor === "middle" ? "center" : textAnchor === "end" ? "end" : "start";
        ctx.textAlign = textAlign;
        if (rest.segments) {
          let xOffset = baseX;
          for (const segment of rest.segments) {
            const segStyles = getTextStyles(styleOverrides, void 0, void 0, void 0, void 0, void 0, segment.class);
            const text = String(segment.value);
            const segComputedStyles = getComputedStyles(ctx.canvas, segStyles);
            const fontWeight = segComputedStyles.fontWeight || "";
            const fontSize = segComputedStyles.fontSize || "10px";
            const fontFamily = segComputedStyles.fontFamily || "sans-serif";
            ctx.font = `${fontWeight} ${fontSize} ${fontFamily}`.trim();
            renderText(ctx, text, { x: xOffset, y: baseY }, segStyles);
            xOffset += ctx.measureText(text).width;
          }
        } else {
          for (let index = 0; index < c.wordsByLines.length; index++) {
            const line2 = c.wordsByLines[index];
            const text = line2.words.join(" ");
            const xPos = baseX;
            const yPos = baseY + index * effectiveLineHeight;
            renderText(ctx, text, { x: xPos, y: yPos }, styles);
          }
        }
        ctx.restore();
      }
    }
    const fillKey = createKey(() => rest.fill);
    const strokeKey = createKey(() => rest.stroke);
    c.chartCtx.registerComponent({
      name: "Text",
      kind: "mark",
      markInfo: () => textMarkInfo(rest, c.dataMode),
      canvasRender: {
        render: render2,
        deps: () => [
          c.dataMode,
          c.dataMode ? c.resolvedItems : null,
          rest.value,
          rest.segments,
          c.motionX,
          c.motionY,
          fillKey.current,
          strokeKey.current,
          rest.strokeWidth,
          rest.opacity,
          rest.class,
          c.truncateConfig,
          rest.rotate,
          c.viewportMatrix,
          rest.fontSize,
          rest.lineHeight,
          rest.textAnchor,
          rest.verticalAnchor
        ]
      }
    });
  });
}
function Circle_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...rest } = $$props;
    const c = new CircleState(() => rest);
    function getStyleOptions(styleOverrides, itemFill, itemStroke, itemFillOpacity, itemStrokeWidth, itemOpacity, itemClass) {
      return styleOverrides ? merge(
        {
          styles: { strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth }
        },
        styleOverrides
      ) : {
        // Use raw `rest.fill` / `rest.stroke` (not `staticFill`) so canvas
        // accepts non-string values like `CanvasPattern` / `CanvasGradient`.
        styles: {
          fill: itemFill ?? rest.fill,
          fillOpacity: itemFillOpacity ?? c.staticFillOpacity,
          stroke: itemStroke ?? rest.stroke,
          strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth,
          opacity: itemOpacity ?? c.staticOpacity
        },
        classes: clsx$1("lc-circle", itemClass ?? c.staticClassName),
        style: [
          rest.style,
          c.dashArrayAttr ? `stroke-dasharray: ${c.dashArrayAttr}` : void 0
        ].filter(Boolean).join("; ") || void 0
      };
    }
    function render2(ctx, styleOverrides) {
      if (c.dataMode) {
        for (const item of c.resolvedItems) {
          const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
          const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
          const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
          const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
          const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
          const resolvedClass = resolveStyleProp(rest.class, item.d);
          const styleOpts = getStyleOptions(styleOverrides, resolvedFill, resolvedStroke, resolvedFillOpacity, resolvedStrokeWidth, resolvedOpacity, resolvedClass);
          const m = c.viewportMatrix;
          if (m) {
            ctx.save();
            ctx.translate(item.cx, item.cy);
            ctx.transform(m.a, m.b, m.c, m.d, 0, 0);
            ctx.translate(-item.cx, -item.cy);
            renderCircle(ctx, item, styleOpts);
            ctx.restore();
          } else {
            renderCircle(ctx, item, styleOpts);
          }
        }
      } else {
        const styleOpts = getStyleOptions(styleOverrides);
        const pixel = { cx: c.motionCx, cy: c.motionCy, r: c.motionR };
        const m = c.viewportMatrix;
        if (m) {
          ctx.save();
          ctx.translate(pixel.cx, pixel.cy);
          ctx.transform(m.a, m.b, m.c, m.d, 0, 0);
          ctx.translate(-pixel.cx, -pixel.cy);
          renderCircle(ctx, pixel, styleOpts);
          ctx.restore();
        } else {
          renderCircle(ctx, pixel, styleOpts);
        }
      }
    }
    const fillKey = createKey(() => rest.fill);
    const strokeKey = createKey(() => rest.stroke);
    c.chartCtx.registerComponent({
      name: "Circle",
      kind: "mark",
      markInfo: () => circleMarkInfo(rest, c.dataMode),
      canvasRender: {
        render: render2,
        events: {
          click: rest.onclick,
          pointerdown: rest.onpointerdown,
          pointerenter: rest.onpointerenter,
          pointermove: rest.onpointermove,
          pointerleave: rest.onpointerleave
        },
        deps: () => [
          c.viewportMatrix,
          c.dataMode,
          c.dataMode ? c.resolvedItems : null,
          c.motionCx,
          c.motionCy,
          c.motionR,
          fillKey.current,
          rest.fillOpacity,
          strokeKey.current,
          rest.strokeWidth,
          rest.opacity,
          rest.class,
          rest.style,
          c.dashArrayAttr
        ]
      }
    });
  });
}
function Rule_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Rule_base($$renderer, spread_props([{ Group: Group_canvas, Line: Line_canvas, Circle: Circle_canvas }, props]));
}
function Axis_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Axis_base($$renderer, spread_props([{ Group: Group_canvas, Line: Line_canvas, Text: Text_canvas, Rule: Rule_canvas }, props]));
}
function Line_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...rest } = $$props;
    const c = new LineState(() => rest);
    c.chartCtx.registerComponent({
      name: "Line",
      kind: "mark",
      markInfo: () => lineMarkInfo(rest, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
        const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        const { angle, length } = pointsToAngleAndLength({ x: item.x1, y: item.y1 }, { x: item.x2, y: item.y2 });
        $$renderer2.push(`<div${attr_class(clsx(clsx$1("lc-line", resolvedClass)))}${attr_style(rest.style, {
          position: "absolute",
          left: `${stringify(item.x1)}px`,
          top: `${stringify(item.y1)}px`,
          width: `${stringify(length)}px`,
          height: `${stringify(resolvedStrokeWidth ?? 1)}px`,
          transform: `translateY(-50%) rotate(${stringify(angle)}deg)`,
          "transform-origin": "0 50%",
          opacity: resolvedOpacity,
          background: c.dashArrayResolved ? dashArrayToGradient(c.dashArrayResolved, resolvedStroke ?? "var(--stroke-color)") : void 0,
          "background-color": c.dashArrayResolved ? void 0 : resolvedStroke
        })}></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      const { angle, length } = pointsToAngleAndLength({ x: c.motionX1, y: c.motionY1 }, { x: c.motionX2, y: c.motionY2 });
      $$renderer2.push(`<div${attr_class(clsx(clsx$1("lc-line", c.staticClassName)))}${attr_style(rest.style, {
        position: "absolute",
        left: `${stringify(c.motionX1)}px`,
        top: `${stringify(c.motionY1)}px`,
        width: `${stringify(length)}px`,
        height: c.staticHeight,
        transform: `translateY(-50%) rotate(${stringify(angle)}deg)`,
        "transform-origin": "0 50%",
        opacity: c.staticOpacity,
        background: c.dashArrayResolved ? dashArrayToGradient(c.dashArrayResolved, c.staticStroke ?? "var(--stroke-color)") : void 0,
        "background-color": c.dashArrayResolved ? void 0 : c.staticStroke
      })}></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Text_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...rest } = $$props;
    const c = new TextState(() => rest);
    const cancelView = derived(() => c.viewportMatrix ? matrixToString(c.viewportMatrix) : "");
    c.chartCtx.registerComponent({
      name: "Text",
      kind: "mark",
      markInfo: () => textMarkInfo(rest, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const text = c.resolveTextValue(item.d);
        const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
        const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        const textAnchor = rest.textAnchor ?? "start";
        const verticalAnchor = rest.verticalAnchor ?? "end";
        const translateX = textAnchor === "middle" ? "-50%" : textAnchor === "end" ? "-100%" : "0%";
        const translateY = verticalAnchor === "middle" ? "-50%" : verticalAnchor === "end" ? "-100%" : "0%";
        $$renderer2.push(`<div${attr_class(clsx(["lc-text", resolvedClass]))}${attr_style("", {
          position: "absolute",
          left: `${stringify(getPixelValue(rest.dx ?? 0) + item.x)}px`,
          top: `${stringify(getPixelValue(rest.dy ?? 0) + item.y)}px`,
          transform: `translate(${translateX}, ${translateY}) ${stringify(cancelView())} rotate(${stringify(rest.rotate ?? 0)}deg)`,
          "transform-origin": `${verticalAnchor === "middle" ? "center" : verticalAnchor === "end" ? "bottom" : "top"} ${textAnchor === "middle" ? "center" : textAnchor === "end" ? "right" : "left"}`,
          "white-space": "pre-wrap",
          "line-height": rest.lineHeight ?? "1em",
          "font-size": typeof rest.fontSize === "number" ? `${rest.fontSize}px` : rest.fontSize,
          color: resolvedFill,
          opacity: resolvedOpacity ?? resolvedFillOpacity
        })}>${escape_html(text)}</div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      const textAnchor = rest.textAnchor ?? "start";
      const verticalAnchor = rest.verticalAnchor ?? "end";
      const translateX = textAnchor === "middle" ? "-50%" : textAnchor === "end" ? "-100%" : "0%";
      const translateY = verticalAnchor === "middle" ? "-50%" : verticalAnchor === "end" ? "-100%" : "0%";
      $$renderer2.push(`<div${attr_class(clsx(["lc-text", c.staticClassName]))}${attr_style("", {
        position: "absolute",
        left: `${stringify((typeof rest.dx === "number" ? rest.dx : 0) + (typeof c.motionX === "number" ? c.motionX : 0))}px`,
        top: `${stringify((typeof rest.dy === "number" ? rest.dy : 0) + (typeof c.motionY === "number" ? c.motionY : 0))}px`,
        transform: `translate(${translateX}, ${translateY}) ${stringify(cancelView())} rotate(${stringify(rest.rotate ?? 0)}deg)`,
        "transform-origin": `${verticalAnchor === "middle" ? "center" : verticalAnchor === "end" ? "bottom" : "top"} ${textAnchor === "middle" ? "center" : textAnchor === "end" ? "right" : "left"}`,
        "white-space": "pre-wrap",
        "line-height": rest.lineHeight ?? "1em",
        "font-size": typeof rest.fontSize === "number" ? `${rest.fontSize}px` : rest.fontSize,
        color: c.staticFill,
        opacity: c.staticOpacity ?? c.staticFillOpacity
      })}>`);
      if (rest.segments) {
        $$renderer2.push(`<!--[0--><!--[-->`);
        const each_array_1 = ensure_array_like(rest.segments);
        for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
          let segment = each_array_1[$$index_1];
          $$renderer2.push(`<span${attr_class(clsx(segment.class))}>${escape_html(segment.value)}</span>`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(c.textValue)}`);
      }
      $$renderer2.push(`<!--]--></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Circle_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, $$slots, $$events, ...props } = $$props;
    const c = new CircleState(() => props);
    const rest = derived(() => exclude_from_object(props, ["z", "viewport"]));
    const cancelView = derived(() => c.viewportMatrix ? matrixToString(c.viewportMatrix) : "");
    const staticBorderWidth = derived(() => typeof rest().strokeWidth === "number" ? `${rest().strokeWidth}px` : typeof rest().stroke === "string" ? "1px" : void 0);
    c.chartCtx.registerComponent({
      name: "Circle",
      kind: "mark",
      markInfo: () => circleMarkInfo(rest(), c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedFill = resolveColorProp(rest().fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest().stroke, item.d, c.chartCtx.cScale);
        const resolvedStrokeWidth = resolveStyleProp(rest().strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest().opacity, item.d);
        const resolvedClass = resolveStyleProp(rest().class, item.d);
        const resolvedBorderWidth = resolvedStrokeWidth != null ? `${resolvedStrokeWidth}px` : resolvedStroke != null ? "1px" : void 0;
        $$renderer2.push(`<div${attributes({ ...rest(), class: clsx(clsx$1("lc-circle", resolvedClass)) }, void 0, void 0, {
          position: "absolute",
          left: `${stringify(item.cx)}px`,
          top: `${stringify(item.cy)}px`,
          width: `${stringify(item.r * 2)}px`,
          height: `${stringify(item.r * 2)}px`,
          "border-radius": "50%",
          background: resolvedFill,
          "background-origin": "border-box",
          opacity: resolvedOpacity,
          "border-width": resolvedBorderWidth,
          "border-color": resolvedStroke,
          "border-style": c.dashArrayResolved ? "dashed" : "solid",
          transform: `translate(-50%, -50%) ${stringify(cancelView())}`
        })}></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push(`<!--[-1--><div${attributes(
        {
          ...rest(),
          class: clsx(clsx$1("lc-circle", c.staticClassName))
        },
        void 0,
        void 0,
        {
          position: "absolute",
          left: `${stringify(c.motionCx)}px`,
          top: `${stringify(c.motionCy)}px`,
          width: `${stringify(c.motionR * 2)}px`,
          height: `${stringify(c.motionR * 2)}px`,
          "border-radius": "50%",
          background: c.staticFill,
          "background-origin": "border-box",
          opacity: c.staticOpacity,
          "border-width": staticBorderWidth(),
          "border-color": c.staticStroke,
          "border-style": c.dashArrayResolved ? "dashed" : "solid",
          transform: `translate(-50%, -50%) ${stringify(cancelView())}`
        }
      )}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Rule_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Rule_base($$renderer, spread_props([{ Group: Group_html, Line: Line_html, Circle: Circle_html }, props]));
}
function Axis_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Axis_base($$renderer, spread_props([{ Group: Group_html, Line: Line_html, Text: Text_html, Rule: Rule_html }, props]));
}
function Axis($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Axis_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Axis_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Axis_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function FacetAxis($$renderer) {
  FacetAxis_base($$renderer, { Axis, Group });
}
function ChartChildren_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const context = getChartContext();
    const settings = getSettings();
    let {
      Layer: Layer2,
      Axis: Axis2,
      Grid: Grid2,
      Rule: Rule2,
      Highlight: Highlight2,
      ChartClipPath: ChartClipPath2,
      Points: PointsProp,
      Labels: LabelsProp,
      ChartAnnotations: ChartAnnotationsProp,
      FacetAxis: FacetAxis$1 = FacetAxis,
      props = {},
      children: childrenProp,
      belowContext,
      grid = true,
      belowMarks,
      marks,
      aboveMarks,
      axis = true,
      rule = true,
      points = false,
      labels = false,
      highlight = true,
      aboveContext,
      legend,
      tooltip,
      tooltipContext,
      annotations = []
    } = $$props;
    let snippetProps = derived(() => ({ context }));
    let layer = derived(() => settings.layer);
    let layerTypeProps = derived(() => layer() === "canvas" || layer() === "webgl" ? props.canvas : props.svg);
    if (childrenProp) {
      $$renderer2.push("<!--[0-->");
      childrenProp($$renderer2, snippetProps());
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
      belowContext?.($$renderer2, snippetProps());
      $$renderer2.push(`<!----> `);
      {
        let children = function($$renderer3, { facet }) {
          const layerProps = { context, facet };
          if (FacetAxis$1) {
            $$renderer3.push("<!--[-->");
            FacetAxis$1($$renderer3, {});
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
          $$renderer3.push(` `);
          if (typeof grid === "function") {
            $$renderer3.push("<!--[0-->");
            grid($$renderer3, layerProps);
            $$renderer3.push(`<!---->`);
          } else if (grid) {
            $$renderer3.push("<!--[1-->");
            if (Grid2) {
              $$renderer3.push("<!--[-->");
              Grid2($$renderer3, spread_props([
                {
                  x: context.valueAxis === "x" || context.radial,
                  y: context.valueAxis === "y" || context.radial
                },
                getObjectOrNull(grid),
                props.grid
              ]));
              $$renderer3.push("<!--]-->");
            } else {
              $$renderer3.push("<!--[!-->");
              $$renderer3.push("<!--]-->");
            }
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (ChartClipPath2) {
            $$renderer3.push("<!--[-->");
            ChartClipPath2($$renderer3, {
              disabled: !context.props.brush && context.transformState?.mode !== "domain",
              children: ($$renderer4) => {
                if (annotations.length > 0) {
                  $$renderer4.push("<!--[0-->");
                  await_block($$renderer4, ChartAnnotationsProp ?? import("./ChartAnnotations.js").then((m) => m.default), () => {
                  }, (ChartAnnotations) => {
                    if (ChartAnnotations) {
                      $$renderer4.push("<!--[-->");
                      ChartAnnotations($$renderer4, { annotations, layer: "below" });
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                  });
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]--> `);
                belowMarks?.($$renderer4, layerProps);
                $$renderer4.push(`<!----> `);
                marks?.($$renderer4, layerProps);
                $$renderer4.push(`<!----> `);
                aboveMarks?.($$renderer4, layerProps);
                $$renderer4.push(`<!---->`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
          $$renderer3.push(` `);
          if (typeof axis === "function") {
            $$renderer3.push("<!--[0-->");
            axis($$renderer3, layerProps);
            $$renderer3.push(`<!----> `);
            if (typeof rule === "function") {
              $$renderer3.push("<!--[0-->");
              rule($$renderer3, layerProps);
              $$renderer3.push(`<!---->`);
            } else if (rule) {
              $$renderer3.push("<!--[1-->");
              if (Rule2) {
                $$renderer3.push("<!--[-->");
                Rule2($$renderer3, spread_props([
                  {
                    x: context.valueAxis === "x" ? 0 : false,
                    y: context.valueAxis === "y" ? 0 : false
                  },
                  getObjectOrNull(rule),
                  props.rule
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          } else if (axis) {
            $$renderer3.push("<!--[1-->");
            if (axis !== "x") {
              $$renderer3.push("<!--[0-->");
              if (Axis2) {
                $$renderer3.push("<!--[-->");
                Axis2($$renderer3, spread_props([
                  { placement: context.radial ? "radius" : "left" },
                  getObjectOrNull(axis),
                  props.yAxis
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--> `);
            if (axis !== "y") {
              $$renderer3.push("<!--[0-->");
              if (Axis2) {
                $$renderer3.push("<!--[-->");
                Axis2($$renderer3, spread_props([
                  { placement: context.radial ? "angle" : "bottom" },
                  getObjectOrNull(axis),
                  props.xAxis
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]--> `);
            if (typeof rule === "function") {
              $$renderer3.push("<!--[0-->");
              rule($$renderer3, layerProps);
              $$renderer3.push(`<!---->`);
            } else if (rule) {
              $$renderer3.push("<!--[1-->");
              if (Rule2) {
                $$renderer3.push("<!--[-->");
                Rule2($$renderer3, spread_props([
                  {
                    x: context.valueAxis === "x" ? 0 : false,
                    y: context.valueAxis === "y" ? 0 : false
                  },
                  getObjectOrNull(rule),
                  props.rule
                ]));
                $$renderer3.push("<!--]-->");
              } else {
                $$renderer3.push("<!--[!-->");
                $$renderer3.push("<!--]-->");
              }
            } else {
              $$renderer3.push("<!--[-1-->");
            }
            $$renderer3.push(`<!--]-->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          if (ChartClipPath2) {
            $$renderer3.push("<!--[-->");
            ChartClipPath2($$renderer3, {
              disabled: !context.props.brush && context.transformState?.mode !== "domain",
              full: true,
              children: ($$renderer4) => {
                if (typeof points === "function") {
                  $$renderer4.push("<!--[0-->");
                  points($$renderer4, layerProps);
                  $$renderer4.push(`<!---->`);
                } else if (points) {
                  $$renderer4.push("<!--[1-->");
                  await_block($$renderer4, PointsProp ?? import("./Points.js").then((m) => m.default), () => {
                  }, (Points) => {
                    $$renderer4.push(`<!--[-->`);
                    const each_array = ensure_array_like(context.series.visibleSeries);
                    for (let i = 0, $$length = each_array.length; i < $$length; i++) {
                      let s = each_array[i];
                      if (Points) {
                        $$renderer4.push("<!--[-->");
                        Points($$renderer4, spread_props([
                          {
                            seriesKey: s.key,
                            stroke: "var(--color-surface-100, light-dark(white, black))"
                          },
                          getObjectOrNull(points),
                          props.points
                        ]));
                        $$renderer4.push("<!--]-->");
                      } else {
                        $$renderer4.push("<!--[!-->");
                        $$renderer4.push("<!--]-->");
                      }
                    }
                    $$renderer4.push(`<!--]-->`);
                  });
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]--> `);
                if (typeof labels === "function") {
                  $$renderer4.push("<!--[0-->");
                  labels($$renderer4, layerProps);
                  $$renderer4.push(`<!---->`);
                } else if (labels) {
                  $$renderer4.push("<!--[1-->");
                  await_block($$renderer4, LabelsProp ?? import("./Labels.js").then((m) => m.default), () => {
                  }, (Labels) => {
                    const labelSeriesKey = typeof labels === "object" ? labels.seriesKey : void 0;
                    $$renderer4.push(`<!--[-->`);
                    const each_array_1 = ensure_array_like(context.series.visibleSeries.filter((s) => !labelSeriesKey || s.key === labelSeriesKey));
                    for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
                      let s = each_array_1[i];
                      if (Labels) {
                        $$renderer4.push("<!--[-->");
                        Labels($$renderer4, spread_props([{ seriesKey: s.key }, getObjectOrNull(labels), props.labels]));
                        $$renderer4.push("<!--]-->");
                      } else {
                        $$renderer4.push("<!--[!-->");
                        $$renderer4.push("<!--]-->");
                      }
                    }
                    $$renderer4.push(`<!--]-->`);
                  });
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]--> `);
                if (typeof highlight === "function") {
                  $$renderer4.push("<!--[0-->");
                  highlight($$renderer4, layerProps);
                  $$renderer4.push(`<!---->`);
                } else if (highlight) {
                  $$renderer4.push("<!--[1-->");
                  if (Highlight2) {
                    $$renderer4.push("<!--[-->");
                    Highlight2($$renderer4, spread_props([
                      typeof highlight === "object" ? highlight : {},
                      props.highlight
                    ]));
                    $$renderer4.push("<!--]-->");
                  } else {
                    $$renderer4.push("<!--[!-->");
                    $$renderer4.push("<!--]-->");
                  }
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]--> `);
                if (annotations.length > 0) {
                  $$renderer4.push("<!--[0-->");
                  await_block($$renderer4, ChartAnnotationsProp ?? import("./ChartAnnotations.js").then((m) => m.default), () => {
                  }, (ChartAnnotations) => {
                    if (ChartAnnotations) {
                      $$renderer4.push("<!--[-->");
                      ChartAnnotations($$renderer4, { annotations, layer: "above" });
                      $$renderer4.push("<!--]-->");
                    } else {
                      $$renderer4.push("<!--[!-->");
                      $$renderer4.push("<!--]-->");
                    }
                  });
                  $$renderer4.push(`<!--]-->`);
                } else {
                  $$renderer4.push("<!--[-1-->");
                }
                $$renderer4.push(`<!--]-->`);
              },
              $$slots: { default: true }
            });
            $$renderer3.push("<!--]-->");
          } else {
            $$renderer3.push("<!--[!-->");
            $$renderer3.push("<!--]-->");
          }
        };
        if (Layer2) {
          $$renderer2.push("<!--[-->");
          Layer2($$renderer2, spread_props([
            { type: layer(), center: context.radial },
            asAny(layerTypeProps()),
            { debug: settings.debug, children, $$slots: { default: true } }
          ]));
          $$renderer2.push("<!--]-->");
        } else {
          $$renderer2.push("<!--[!-->");
          $$renderer2.push("<!--]-->");
        }
      }
      $$renderer2.push(` `);
      aboveContext?.($$renderer2, snippetProps());
      $$renderer2.push(`<!----> `);
      if (typeof legend === "function") {
        $$renderer2.push("<!--[0-->");
        legend($$renderer2, snippetProps());
        $$renderer2.push(`<!---->`);
      } else if (legend) {
        $$renderer2.push("<!--[1-->");
        await_block($$renderer2, import("./Legend.js"), () => {
        }, ({ default: Legend }) => {
          if (Legend) {
            $$renderer2.push("<!--[-->");
            Legend($$renderer2, spread_props([
              { placement: "bottom" },
              getObjectOrNull(legend),
              props.legend
            ]));
            $$renderer2.push("<!--]-->");
          } else {
            $$renderer2.push("<!--[!-->");
            $$renderer2.push("<!--]-->");
          }
        });
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> `);
      if (typeof tooltip === "function") {
        $$renderer2.push("<!--[0-->");
        tooltip($$renderer2, snippetProps());
        $$renderer2.push(`<!---->`);
      } else if (tooltipContext) {
        $$renderer2.push("<!--[1-->");
        await_block($$renderer2, import("./DefaultTooltip.js"), () => {
        }, ({ default: DefaultTooltip }) => {
          if (DefaultTooltip) {
            $$renderer2.push("<!--[-->");
            DefaultTooltip($$renderer2, { tooltipProps: props.tooltip, canHaveTotal: true });
            $$renderer2.push("<!--]-->");
          } else {
            $$renderer2.push("<!--[!-->");
            $$renderer2.push("<!--]-->");
          }
        });
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      canvasContext: canvasContextProp = void 0,
      ssrCapture,
      ssrCaptureCallback,
      willReadFrequently = false,
      debug = false,
      zIndex = 0,
      pointerEvents = true,
      fallback: fallback2,
      center = false,
      ignoreTransform = false,
      disableHitCanvas = false,
      class: className,
      children: childrenProp,
      onclick,
      ondblclick,
      onpointerenter,
      onpointermove,
      onpointerleave,
      onpointerdown,
      ontouchmove,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    let context = void 0;
    const ctx = getChartContext();
    const rootNode = ctx.registerComponent({ name: "Canvas", kind: "group" });
    let pendingInvalidation = false;
    if (typeof window !== "undefined") {
      const { dark } = new MediaQueryPresets();
    }
    function update() {
      return;
    }
    function createCanvasContext() {
      function register(_component) {
        return () => {
        };
      }
      function invalidate() {
        if (pendingInvalidation) return;
        if (typeof requestAnimationFrame === "undefined") return;
        pendingInvalidation = true;
        requestAnimationFrame(update);
      }
      function getRootNode() {
        return rootNode;
      }
      return { register, invalidate, getRootNode };
    }
    function captureSSR() {
      if (typeof window !== "undefined") return "";
      if (!ssrCapture && !ssrCaptureCallback) return "";
      const captured = { chartState: ctx, rootNode };
      if (ssrCapture) {
        Object.assign(ssrCapture, captured);
      }
      ssrCaptureCallback?.(captured);
      return "";
    }
    const canvasContext = createCanvasContext();
    setCanvasContext(canvasContext);
    setLayerContext("canvas");
    setLayerIsometric(() => ignoreTransform ? null : ctx.isometricMatrix);
    $$renderer2.push(`<canvas${attributes(
      {
        class: clsx(
          // A 3D view (`perspective`) has nothing for a flat layer to draw through
          ["lc-layout-canvas", className]
        ),
        ...// Prevent touch from interfering with pointer if over data
        restProps
      },
      "svelte-11d0ekt",
      { disablePointerEvents: pointerEvents === false },
      { "z-index": zIndex }
    )}>`);
    if (fallback2) {
      $$renderer2.push("<!--[0-->");
      if (typeof fallback2 === "function") {
        $$renderer2.push("<!--[0-->");
        fallback2($$renderer2);
        $$renderer2.push(`<!---->`);
      } else {
        $$renderer2.push(`<!--[-1-->${escape_html(fallback2)}`);
      }
      $$renderer2.push(`<!--]-->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></canvas> <canvas${attr_class("lc-hit-canvas svelte-11d0ekt", void 0, { "debug": debug })}></canvas> `);
    {
      let children = function($$renderer3, { facet }) {
        childrenProp?.($$renderer3, { ref, canvasContext: context, facet });
        $$renderer3.push(`<!---->`);
      };
      Facet($$renderer2, { children });
    }
    $$renderer2.push(`<!----> ${escape_html(captureSSR())}`);
    bind_props($$props, { ref: refProp, canvasContext: canvasContextProp });
  });
}
function Html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      zIndex = 0,
      pointerEvents = true,
      role,
      "aria-label": label,
      "aria-labelledby": labelledBy,
      "aria-describedby": describedBy,
      center = false,
      ignoreTransform = false,
      clip,
      class: className,
      children: childrenProp,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const roleVal = derived(() => role || (label || labelledBy || describedBy ? "figure" : void 0));
    const ctx = getChartContext();
    const matrix = derived(() => ctx.layerMatrix({ ignoreTransform, center }));
    const transform = derived(() => matrix() ? matrixToString(matrix()) : void 0);
    setLayerContext("html");
    setLayerIsometric(() => ignoreTransform ? null : ctx.isometricMatrix);
    const clipped = derived(() => clip ?? (ctx.props.transform?.mode ?? "none") !== "none");
    const clipPath = derived(() => {
      if (!clipped()) return void 0;
      const inverse = matrix() ? invertMatrix(matrix()) : { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
      if (!inverse) return void 0;
      const left = -ctx.padding.left;
      const top = -ctx.padding.top;
      const right = left + ctx.containerWidth;
      const bottom = top + ctx.containerHeight;
      const corners = [
        { x: left, y: top },
        { x: right, y: top },
        { x: right, y: bottom },
        { x: left, y: bottom }
      ].map((corner) => applyMatrix(inverse, corner));
      return `polygon(${corners.map(({ x: x2, y: y2 }) => `${x2}px ${y2}px`).join(", ")})`;
    });
    $$renderer2.push(`<div${attributes(
      {
        class: clsx(["lc-layout-html", className]),
        role: roleVal(),
        "aria-label": label,
        "aria-labelledby": labelledBy,
        "aria-describedby": describedBy,
        ...restProps
      },
      "svelte-199ogec",
      { disablePointerEvents: pointerEvents === false },
      {
        transform,
        "transform-origin": "top left",
        "clip-path": clipPath(),
        "z-index": zIndex,
        top: `${stringify(ctx.padding.top)}px`,
        bottom: `${stringify(ctx.padding.bottom)}px`,
        left: `${stringify(ctx.padding.left)}px`,
        right: `${stringify(ctx.padding.right)}px`
      }
    )}>`);
    {
      let children = function($$renderer3, { facet }) {
        childrenProp?.($$renderer3, { ref, facet });
        $$renderer3.push(`<!---->`);
      };
      Facet($$renderer2, { children });
    }
    $$renderer2.push(`<!----></div>`);
    bind_props($$props, { ref: refProp });
  });
}
function Frame_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Rect,
      ref: refProp = void 0,
      full = false,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let ref = void 0;
    const ctx = getChartContext();
    const layerIsometric = getLayerIsometric();
    const walls = derived(() => {
      if (!layerIsometric() || ctx.props.z == null || ctx.zDepth <= 0) return [];
      return ctx.isometric.backWalls({ width: ctx.width, height: ctx.height }, layerIsometric()).map(({ from, to }) => ({
        x: Math.min(from.x, to.x),
        y: Math.min(from.y, to.y),
        width: Math.abs(to.x - from.x),
        height: Math.abs(to.y - from.y)
      }));
    });
    const wallProps = derived(() => extractLayerProps(restProps, "lc-frame lc-frame-wall"));
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      $$renderer3.push(`<!--[-->`);
      const each_array = ensure_array_like(walls());
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let wall = each_array[$$index];
        if (Rect) {
          $$renderer3.push("<!--[-->");
          Rect($$renderer3, spread_props([wall, { z: ctx.zDepth, shade: false }, wallProps()]));
          $$renderer3.push("<!--]-->");
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push("<!--]-->");
        }
      }
      $$renderer3.push(`<!--]--> `);
      if (Rect) {
        $$renderer3.push("<!--[-->");
        Rect($$renderer3, spread_props([
          {
            x: full && ctx.padding?.left ? -ctx.padding.left : 0,
            y: full && ctx.padding?.top ? -ctx.padding.top : 0,
            width: ctx.width + (full ? (ctx.padding?.left ?? 0) + (ctx.padding?.right ?? 0) : 0),
            height: ctx.height + (full ? (ctx.padding?.top ?? 0) + (ctx.padding?.bottom ?? 0) : 0)
          },
          extractLayerProps(restProps, "lc-frame"),
          {
            get ref() {
              return ref;
            },
            set ref($$value) {
              ref = $$value;
              $$settled = false;
            }
          }
        ]));
        $$renderer3.push("<!--]-->");
      } else {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push("<!--]-->");
      }
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp });
  });
}
function resolveInsets(insets) {
  const all = insets?.all ?? 0;
  const x2 = insets?.x ?? all;
  const y2 = insets?.y ?? all;
  const left = insets?.left ?? x2;
  const right = insets?.right ?? x2;
  const top = insets?.top ?? y2;
  const bottom = insets?.bottom ?? y2;
  return { left, right, bottom, top };
}
function createDimensionGetter(ctx, getOptions) {
  const options = derived(() => getOptions?.());
  return (item) => {
    const insets = resolveInsets(options()?.insets);
    const xDomainMinMax = ctx.xScale.domain();
    const yDomainMinMax = ctx.yScale.domain();
    const _x = accessor(options()?.x ?? ctx.x);
    const _y = accessor(options()?.y ?? ctx.y);
    const _x1 = accessor(options()?.x1 ?? ctx.x1);
    const _y1 = accessor(options()?.y1 ?? ctx.y1);
    const hasX1 = (options()?.x1 ?? ctx.config.x1) != null;
    const hasY1 = (options()?.y1 ?? ctx.config.y1) != null;
    if (isScaleBand(ctx.yScale)) {
      const y2 = firstValue(ctx.yScale(_y(item)) ?? 0) + (hasY1 && ctx.y1Scale ? ctx.y1Scale(_y1(item)) : 0) + insets.top;
      const height = Math.max(0, ctx.yScale.bandwidth ? (hasY1 && ctx.y1Scale ? ctx.y1Scale.bandwidth?.() ?? 0 : ctx.yScale.bandwidth()) - insets.bottom - insets.top : 0);
      const xValue = _x(item);
      let left = 0;
      let right = 0;
      if (Array.isArray(xValue)) {
        left = min$1(xValue);
        right = max$1(xValue);
      } else if (xValue == null) {
        left = 0;
        right = 0;
      } else if (xValue > 0) {
        left = max$1([0, xDomainMinMax[0]]);
        right = xValue;
      } else {
        left = xValue;
        right = min$1([0, xDomainMinMax[1]]);
      }
      const x2 = ctx.xScale(left) + insets.left;
      const width = Math.max(0, ctx.xScale(right) - ctx.xScale(left) - insets.left - insets.right);
      return { x: x2, y: y2, width, height };
    } else if (isScaleBand(ctx.xScale)) {
      const x2 = firstValue(ctx.xScale(_x(item))) + (hasX1 && ctx.x1Scale ? ctx.x1Scale(_x1(item)) : 0) + insets.left;
      const width = Math.max(0, ctx.xScale.bandwidth ? (hasX1 && ctx.x1Scale ? ctx.x1Scale.bandwidth?.() ?? 0 : ctx.xScale.bandwidth()) - insets.left - insets.right : 0);
      const yValue = _y(item);
      let top = 0;
      let bottom = 0;
      if (Array.isArray(yValue)) {
        top = max$1(yValue);
        bottom = min$1(yValue);
      } else if (yValue == null) {
        top = 0;
        bottom = 0;
      } else if (yValue > 0) {
        top = yValue;
        bottom = max$1([0, yDomainMinMax[0]]);
      } else {
        top = min$1([0, yDomainMinMax[1]]);
        bottom = yValue;
      }
      if (ctx.yRange[0] < ctx.yRange[1]) {
        [top, bottom] = [bottom, top];
      }
      const y2 = ctx.yScale(top) + insets.top;
      const height = ctx.yScale(bottom) - ctx.yScale(top) - insets.bottom - insets.top;
      return { x: x2, y: y2, width, height };
    } else if (ctx.xInterval) {
      const xValue = _x(item);
      const start = ctx.xInterval.floor(xValue);
      const end = ctx.xInterval.offset(start);
      const xStart = ctx.xScale(start);
      const xEnd = ctx.xScale(end);
      const x2 = Math.min(xStart, xEnd) + insets.left;
      const width = Math.abs(xEnd - xStart) - insets.left - insets.right;
      const yValue = _y(item);
      let top = 0;
      let bottom = 0;
      if (Array.isArray(yValue)) {
        top = max$1(yValue);
        bottom = min$1(yValue);
      } else if (yValue == null) {
        top = 0;
        bottom = 0;
      } else if (yValue > 0) {
        top = yValue;
        bottom = max$1([0, yDomainMinMax[0]]);
      } else {
        top = min$1([0, yDomainMinMax[1]]);
        bottom = yValue;
      }
      const y2 = ctx.yScale(top) + insets.top;
      const height = ctx.yScale(bottom) - ctx.yScale(top) - insets.bottom - insets.top;
      return { x: x2, y: y2, width, height };
    } else if (ctx.yInterval) {
      const yValue = _y(item);
      const start = ctx.yInterval.floor(yValue);
      const end = ctx.yInterval.offset(start);
      const yStart = ctx.yScale(start);
      const yEnd = ctx.yScale(end);
      const y2 = Math.min(yStart, yEnd) + insets.top;
      const height = Math.abs(yEnd - yStart) - insets.top - insets.bottom;
      const xValue = _x(item);
      let left = 0;
      let right = 0;
      if (Array.isArray(xValue)) {
        left = min$1(xValue);
        right = max$1(xValue);
      } else if (xValue == null) {
        left = 0;
        right = 0;
      } else if (xValue > 0) {
        left = max$1([0, xDomainMinMax[0]]);
        right = xValue;
      } else {
        left = xValue;
        right = min$1([0, xDomainMinMax[1]]);
      }
      const x2 = ctx.xScale(left) + insets.left;
      const width = ctx.xScale(right) - x2 - insets.right;
      return { x: x2, y: y2, width, height };
    }
  };
}
function firstValue(value2) {
  return Array.isArray(value2) ? value2[0] : value2;
}
function resolveCorners(corners, width, height) {
  let tl = 0;
  let tr = 0;
  let br = 0;
  let bl = 0;
  if (typeof corners === "number") {
    tl = tr = br = bl = corners;
  } else if (Array.isArray(corners)) {
    [tl, tr, br, bl] = corners;
  } else if (corners) {
    tl = corners.topLeft ?? 0;
    tr = corners.topRight ?? 0;
    br = corners.bottomRight ?? 0;
    bl = corners.bottomLeft ?? 0;
  }
  const max2 = Math.min(width, height) / 2;
  return [
    Math.min(Math.max(0, tl), max2),
    Math.min(Math.max(0, tr), max2),
    Math.min(Math.max(0, br), max2),
    Math.min(Math.max(0, bl), max2)
  ];
}
function cornersUniform([tl, tr, br, bl]) {
  return tl === tr && tr === br && br === bl;
}
const defaultKey = (_, i) => i;
function rectMarkInfo(props, dataMode) {
  if (!dataMode) return {};
  return {
    data: props.data,
    x: typeof props.x === "string" ? props.x : void 0,
    y: typeof props.y === "string" ? props.y : void 0,
    color: typeof props.fill === "string" ? props.fill : typeof props.stroke === "string" ? props.stroke : void 0
  };
}
class RectState {
  #getProps = () => ({});
  /**
   * Memoized props. `#getProps()` allocates a fresh object (it spreads `rest`),
   * so calling it once per derived meant ~30 allocations per instance per update.
   */
  #props = derived(() => this.#getProps());
  // Contexts
  chartCtx = getChartContext();
  markData = getMarkData();
  geo = getGeoContext();
  #layerIsometric = getLayerIsometric();
  #extruded = derived(
    /** Whether the rects stand up as boxes: data mode, with a height, in a layer drawing the floor */
    () => {
      if (!this.dataMode || !this.#layerIsometric()) return false;
      const lift = this.chartCtx.isometricLift;
      if (!lift || lift.x === 0 && lift.y === 0) return false;
      return (this.#props().z != null || this.chartCtx.props.z != null) && this.#drawsBoxes();
    }
  );
  get extruded() {
    return this.#extruded();
  }
  set extruded($$value) {
    return this.#extruded($$value);
  }
  #layer = "svg";
  #drawsBoxes = derived(() => {
    const iso = this.chartCtx.isometric;
    if (!iso) return false;
    const renderer = {
      svg: iso.RectBoxSvg,
      html: iso.RectBoxHtml,
      canvas: iso.renderBoxFaces
    }[this.#layer];
    if (!renderer) missingRenderer(this.#layer);
    return !!renderer;
  });
  /** `faces` with their shading dropped when `shade` is off */
  #shaded(faces) {
    return this.#props().shade === false ? faces.map((face) => ({ ...face, shade: 0 })) : faces;
  }
  #pixelFaces = derived(
    /** In pixel mode, the faces of the box `z` stands the rect up into, or `null` when flat */
    () => {
      const z = this.#props().z;
      if (this.dataMode || typeof z !== "number" && !Array.isArray(z)) return null;
      const m = this.#layerIsometric();
      const lift = this.chartCtx.isometricLift;
      if (!m || !lift || lift.x === 0 && lift.y === 0 || !this.#drawsBoxes()) return null;
      const box = {
        x: this.motionX,
        y: this.motionY,
        width: this.motionWidth,
        height: this.motionHeight,
        z0: this.#motionZ.current[0],
        z1: this.#motionZ.current[1]
      };
      if (box.z1 <= box.z0 && box.z0 === 0) return null;
      return this.#shaded(this.chartCtx.isometric.boxFaces(box, lift, m));
    }
  );
  get pixelFaces() {
    return this.#pixelFaces();
  }
  set pixelFaces($$value) {
    return this.#pixelFaces($$value);
  }
  #paintDepth = derived(() => {
    const m = this.#layerIsometric();
    if (!this.pixelFaces || !m) return void 0;
    return m.b * (this.motionX + this.motionWidth / 2) + m.d * (this.motionY + this.motionHeight / 2);
  });
  get paintDepth() {
    return this.#paintDepth();
  }
  set paintDepth($$value) {
    return this.#paintDepth($$value);
  }
  #resolveZ(d) {
    const [z0, z1] = this.chartCtx.heightOf(d, this.#props().z);
    return { z0, z1 };
  }
  #hasEdgeProps = derived(() => hasAnyDataProp(this.#props().x0, this.#props().y0, this.#props().x1, this.#props().y1));
  get hasEdgeProps() {
    return this.#hasEdgeProps();
  }
  set hasEdgeProps($$value) {
    return this.#hasEdgeProps($$value);
  }
  #dataMode = derived(() => hasAnyDataProp(this.#props().x, this.#props().y, this.#props().width, this.#props().height) || this.hasEdgeProps);
  get dataMode() {
    return this.#dataMode();
  }
  set dataMode($$value) {
    return this.#dataMode($$value);
  }
  #resolvedData = derived(() => this.dataMode ? this.markData(this.#props().data) : []);
  #resolvedItems = derived(() => {
    if (!this.dataMode) return [];
    const props = this.#props();
    const keyFn = props.key ?? defaultKey;
    const items = this.#resolvedData().map((d, i) => {
      const key = keyFn(d, i);
      const resolved = this.#resolveRect(d);
      const animated = this.#dataMotionMap?.get(key);
      return {
        d,
        key,
        x: animated?.x ?? resolved.x,
        y: animated?.y ?? resolved.y,
        width: animated?.width ?? resolved.width,
        height: animated?.height ?? resolved.height,
        z0: animated?.z0 ?? resolved.z0 ?? 0,
        z1: animated?.z1 ?? resolved.z1 ?? 0,
        faces: null
      };
    });
    const m = this.#layerIsometric();
    const lift = this.chartCtx.isometricLift;
    if (!this.extruded || !m || !lift) return items;
    for (const item of items) item.faces = this.#shaded(this.chartCtx.isometric.boxFaces(item, lift, m));
    const depth = (item) => m.b * (item.x + item.width / 2) + m.d * (item.y + item.height / 2);
    return items.sort((a, b) => depth(a) - depth(b) || a.z0 - b.z0);
  });
  get resolvedItems() {
    return this.#resolvedItems();
  }
  set resolvedItems($$value) {
    return this.#resolvedItems($$value);
  }
  #resolveRect(d) {
    return this.extruded ? { ...this.#resolveFootprint(d), ...this.#resolveZ(d) } : this.#resolveFootprint(d);
  }
  #resolveFootprint(d) {
    const props = this.#props();
    const resolvedInsets = resolveInsets(props.insets);
    if (this.hasEdgeProps) {
      let rx0, rx1p, ry0, ry1p;
      if (this.geo.projection) {
        [rx0, ry0] = resolveGeoDataPair(props.x0, props.y0, d, this.geo.projection);
        [rx1p, ry1p] = resolveGeoDataPair(props.x1, props.y1, d, this.geo.projection);
      } else {
        rx0 = resolveDataProp(props.x0, d, this.chartCtx.xScale, 0);
        rx1p = resolveDataProp(props.x1, d, this.chartCtx.xScale, 0);
        ry0 = resolveDataProp(props.y0, d, this.chartCtx.yScale, 0);
        ry1p = resolveDataProp(props.y1, d, this.chartCtx.yScale, 0);
      }
      const left = Math.min(rx0, rx1p) + resolvedInsets.left;
      const right = Math.max(rx0, rx1p) - resolvedInsets.right;
      const top = Math.min(ry0, ry1p) + resolvedInsets.top;
      const bottom = Math.max(ry0, ry1p) - resolvedInsets.bottom;
      return {
        x: left,
        y: top,
        width: Math.max(0, right - left),
        height: Math.max(0, bottom - top)
      };
    } else {
      let resolvedX, resolvedY;
      if (this.geo.projection) {
        [resolvedX, resolvedY] = resolveGeoDataPair(props.x, props.y, d, this.geo.projection);
      } else {
        resolvedX = resolveDataProp(props.x, d, this.chartCtx.xScale, 0);
        resolvedY = resolveDataProp(props.y, d, this.chartCtx.yScale, 0);
      }
      return {
        x: resolvedX + resolvedInsets.left,
        y: resolvedY + resolvedInsets.top,
        width: Math.max(0, resolveDataProp(props.width, d, void 0, 0) - resolvedInsets.left - resolvedInsets.right),
        height: Math.max(0, resolveDataProp(props.height, d, void 0, 0) - resolvedInsets.top - resolvedInsets.bottom)
      };
    }
  }
  #dashArrayResolved = derived(() => parseDashArray(this.#props().dashArray));
  get dashArrayResolved() {
    return this.#dashArrayResolved();
  }
  set dashArrayResolved($$value) {
    return this.#dashArrayResolved($$value);
  }
  #dashArrayAttr = derived(() => this.dashArrayResolved ? this.dashArrayResolved.join(" ") : void 0);
  get dashArrayAttr() {
    return this.#dashArrayAttr();
  }
  set dashArrayAttr($$value) {
    return this.#dashArrayAttr($$value);
  }
  #cornersUniformValue = derived(() => {
    const corners = this.#props().corners;
    if (corners === void 0) return void 0;
    if (typeof corners === "number") return corners;
    const resolved = resolveCorners(corners, Infinity, Infinity);
    return cornersUniform(resolved) ? resolved[0] : void 0;
  });
  get cornersUniformValue() {
    return this.#cornersUniformValue();
  }
  set cornersUniformValue($$value) {
    return this.#cornersUniformValue($$value);
  }
  #cornersNonUniform = derived(() => this.#props().corners !== void 0 && this.cornersUniformValue === void 0);
  get cornersNonUniform() {
    return this.#cornersNonUniform();
  }
  set cornersNonUniform($$value) {
    return this.#cornersNonUniform($$value);
  }
  #rx = derived(() => Number(this.#props().rx ?? this.#props().ry ?? this.cornersUniformValue) || 0);
  get rx() {
    return this.#rx();
  }
  set rx($$value) {
    return this.#rx($$value);
  }
  #ry = derived(() => Number(this.#props().ry ?? this.#props().rx ?? this.cornersUniformValue) || 0);
  get ry() {
    return this.#ry();
  }
  set ry($$value) {
    return this.#ry($$value);
  }
  #dataMotionMap = null;
  #motionX;
  #motionY;
  #motionWidth;
  #motionHeight;
  #motionZ;
  get motionX() {
    return this.#motionX.current;
  }
  get motionY() {
    return this.#motionY.current;
  }
  get motionWidth() {
    return this.#motionWidth.current;
  }
  get motionHeight() {
    return this.#motionHeight.current;
  }
  // Resolved per-corner radii (clamped to current bounds)
  resolveCorners(width, height) {
    const corners = this.#props().corners;
    if (corners === void 0) return void 0;
    return resolveCorners(corners, width, height);
  }
  roundedRectPath(x2, y2, width, height) {
    const corners = this.resolveCorners(width, height);
    if (!corners || !this.cornersNonUniform) return void 0;
    return roundedRectPath(x2, y2, width, height, corners);
  }
  borderRadius(width, height) {
    const corners = this.resolveCorners(width, height);
    return corners ? corners.map((c) => `${c}px`).join(" ") : void 0;
  }
  #resolvedCorners = derived(() => {
    return this.resolveCorners(this.motionWidth, this.motionHeight);
  });
  get resolvedCorners() {
    return this.#resolvedCorners();
  }
  set resolvedCorners($$value) {
    return this.#resolvedCorners($$value);
  }
  #borderRadiusStyle = derived(() => this.resolvedCorners ? this.resolvedCorners.map((c) => `${c}px`).join(" ") : void 0);
  get borderRadiusStyle() {
    return this.#borderRadiusStyle();
  }
  set borderRadiusStyle($$value) {
    return this.#borderRadiusStyle($$value);
  }
  #pixelPathData = derived(() => {
    if (this.resolvedCorners && this.cornersNonUniform) {
      return roundedRectPath(this.motionX, this.motionY, this.motionWidth, this.motionHeight, this.resolvedCorners);
    }
    return void 0;
  });
  get pixelPathData() {
    return this.#pixelPathData();
  }
  set pixelPathData($$value) {
    return this.#pixelPathData($$value);
  }
  #staticFill = derived(() => typeof this.#props().fill === "string" ? this.#props().fill : void 0);
  get staticFill() {
    return this.#staticFill();
  }
  set staticFill($$value) {
    return this.#staticFill($$value);
  }
  #staticFillOpacity = derived(() => typeof this.#props().fillOpacity === "number" ? this.#props().fillOpacity : void 0);
  get staticFillOpacity() {
    return this.#staticFillOpacity();
  }
  set staticFillOpacity($$value) {
    return this.#staticFillOpacity($$value);
  }
  #staticStroke = derived(() => typeof this.#props().stroke === "string" ? this.#props().stroke : void 0);
  get staticStroke() {
    return this.#staticStroke();
  }
  set staticStroke($$value) {
    return this.#staticStroke($$value);
  }
  #staticStrokeOpacity = derived(() => typeof this.#props().strokeOpacity === "number" ? this.#props().strokeOpacity : void 0);
  get staticStrokeOpacity() {
    return this.#staticStrokeOpacity();
  }
  set staticStrokeOpacity($$value) {
    return this.#staticStrokeOpacity($$value);
  }
  #staticStrokeWidth = derived(() => typeof this.#props().strokeWidth === "number" ? this.#props().strokeWidth : void 0);
  get staticStrokeWidth() {
    return this.#staticStrokeWidth();
  }
  set staticStrokeWidth($$value) {
    return this.#staticStrokeWidth($$value);
  }
  #staticOpacity = derived(() => typeof this.#props().opacity === "number" ? this.#props().opacity : void 0);
  get staticOpacity() {
    return this.#staticOpacity();
  }
  set staticOpacity($$value) {
    return this.#staticOpacity($$value);
  }
  #staticClassName = derived(() => typeof this.#props().class === "string" ? this.#props().class : void 0);
  get staticClassName() {
    return this.#staticClassName();
  }
  set staticClassName($$value) {
    return this.#staticClassName($$value);
  }
  #staticBorderWidth = derived(() => {
    const props = this.#props();
    if (typeof props.strokeWidth === "number") return `${props.strokeWidth}px`;
    if (typeof props.stroke === "string") return "1px";
    return void 0;
  });
  get staticBorderWidth() {
    return this.#staticBorderWidth();
  }
  set staticBorderWidth($$value) {
    return this.#staticBorderWidth($$value);
  }
  constructor(getProps, layer) {
    this.#getProps = getProps;
    this.#layer = layer;
    const initial = getProps();
    const initialX = initial.initialX ?? (typeof initial.x === "number" ? initial.x : 0);
    const initialY = initial.initialY ?? (typeof initial.y === "number" ? initial.y : 0);
    const initialWidth = initial.initialWidth ?? (typeof initial.width === "number" ? initial.width : 0);
    const initialHeight = initial.initialHeight ?? (typeof initial.height === "number" ? initial.height : 0);
    const motion = initial.motion;
    this.#motionX = createMotion(initialX, () => typeof this.#props().x === "number" ? this.#props().x : 0, motion === void 0 ? void 0 : parseMotionProp(motion, "x"));
    this.#motionY = createMotion(initialY, () => typeof this.#props().y === "number" ? this.#props().y : 0, motion === void 0 ? void 0 : parseMotionProp(motion, "y"));
    this.#motionWidth = createMotion(initialWidth, () => typeof this.#props().width === "number" ? this.#props().width : 0, motion === void 0 ? void 0 : parseMotionProp(motion, "width"));
    this.#motionHeight = createMotion(initialHeight, () => typeof this.#props().height === "number" ? this.#props().height : 0, motion === void 0 ? void 0 : parseMotionProp(motion, "height"));
    const pixelZ = () => {
      const z = this.#props().z;
      return Array.isArray(z) ? z : [0, typeof z === "number" ? z : 0];
    };
    this.#motionZ = createMotion(pixelZ(), pixelZ, motion === void 0 ? void 0 : parseMotionProp(motion, "z"));
    this.#dataMotionMap = createDataMotionMap(motion);
    if (this.#dataMotionMap) {
      this.#dataMotionMap;
    }
  }
}
function Rect_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      ref: refProp = void 0,
      // Pull out props that collide with `<rect>` SVG attribute names so
      // `{...rest}` spread doesn't override our explicit values.
      x: x2,
      y: y2,
      width,
      height,
      rx: rxProp,
      ry: ryProp,
      // Not SVG attributes — consumed by `RectState`
      z,
      shade,
      children,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new RectState(
      () => ({
        x: x2,
        y: y2,
        width,
        height,
        rx: rxProp,
        ry: ryProp,
        z,
        shade,
        ...rest
      }),
      "svg"
    );
    c.chartCtx.registerComponent({
      name: "Rect",
      kind: "mark",
      markInfo: () => rectMarkInfo({ x: x2, y: y2, ...rest }, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
        const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
        const resolvedStrokeOpacity = resolveStyleProp(rest.strokeOpacity, item.d);
        const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        const pathData = c.roundedRectPath(item.x, item.y, item.width, item.height);
        if (item.faces) {
          $$renderer2.push("<!--[0-->");
          const RectBox = c.chartCtx.isometric.RectBoxSvg;
          if (RectBox) {
            $$renderer2.push("<!--[-->");
            RectBox($$renderer2, {
              faces: item.faces,
              attrs: rest,
              dashArray: c.dashArrayAttr,
              style: {
                fill: resolvedFill,
                fillOpacity: resolvedFillOpacity,
                stroke: resolvedStroke,
                strokeOpacity: resolvedStrokeOpacity,
                strokeWidth: resolvedStrokeWidth,
                opacity: resolvedOpacity,
                class: resolvedClass
              }
            });
            $$renderer2.push("<!--]-->");
          } else {
            $$renderer2.push("<!--[!-->");
            $$renderer2.push("<!--]-->");
          }
        } else if (pathData) {
          $$renderer2.push(`<!--[1--><path${attributes(
            {
              ...rest,
              d: pathData,
              fill: resolvedFill,
              "fill-opacity": resolvedFillOpacity,
              stroke: resolvedStroke,
              "stroke-opacity": resolvedStrokeOpacity,
              "stroke-width": resolvedStrokeWidth,
              opacity: resolvedOpacity,
              "stroke-dasharray": c.dashArrayAttr,
              class: clsx(clsx$1("lc-rect", resolvedClass))
            },
            void 0,
            void 0,
            void 0,
            3
          )}></path>`);
        } else {
          $$renderer2.push(`<!--[-1--><rect${attributes(
            {
              ...rest,
              x: item.x,
              y: item.y,
              width: item.width,
              height: item.height,
              fill: resolvedFill,
              "fill-opacity": resolvedFillOpacity,
              stroke: resolvedStroke,
              "stroke-opacity": resolvedStrokeOpacity,
              "stroke-width": resolvedStrokeWidth,
              opacity: resolvedOpacity,
              rx: c.rx,
              ry: c.ry,
              "stroke-dasharray": c.dashArrayAttr,
              class: clsx(clsx$1("lc-rect", resolvedClass))
            },
            void 0,
            void 0,
            void 0,
            3
          )}></rect>`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    } else if (c.pixelFaces) {
      $$renderer2.push("<!--[1-->");
      const RectBox = c.chartCtx.isometric.RectBoxSvg;
      if (RectBox) {
        $$renderer2.push("<!--[-->");
        RectBox($$renderer2, {
          faces: c.pixelFaces,
          attrs: rest,
          dashArray: c.dashArrayAttr,
          style: {
            fill: c.staticFill,
            fillOpacity: c.staticFillOpacity,
            stroke: c.staticStroke,
            strokeOpacity: c.staticStrokeOpacity,
            strokeWidth: c.staticStrokeWidth,
            opacity: c.staticOpacity,
            class: c.staticClassName
          }
        });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    } else if (c.pixelPathData) {
      $$renderer2.push(`<!--[2--><path${attributes(
        {
          ...rest,
          d: c.pixelPathData,
          fill: c.staticFill,
          "fill-opacity": c.staticFillOpacity,
          stroke: c.staticStroke,
          "stroke-opacity": c.staticStrokeOpacity,
          "stroke-width": c.staticStrokeWidth,
          opacity: c.staticOpacity,
          "stroke-dasharray": c.dashArrayAttr,
          class: clsx(clsx$1("lc-rect", c.staticClassName))
        },
        void 0,
        void 0,
        void 0,
        3
      )}></path>`);
    } else {
      $$renderer2.push(`<!--[-1--><rect${attributes(
        {
          ...rest,
          x: c.motionX,
          y: c.motionY,
          width: c.motionWidth,
          height: c.motionHeight,
          fill: c.staticFill,
          "fill-opacity": c.staticFillOpacity,
          stroke: c.staticStroke,
          "stroke-opacity": c.staticStrokeOpacity,
          "stroke-width": c.staticStrokeWidth,
          opacity: c.staticOpacity,
          rx: c.rx,
          ry: c.ry,
          "stroke-dasharray": c.dashArrayAttr,
          class: clsx(clsx$1("lc-rect", c.staticClassName))
        },
        void 0,
        void 0,
        void 0,
        3
      )}></rect>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Frame_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Frame_base($$renderer, spread_props([{ Rect: Rect_svg }, props]));
}
function Rect_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref: _ref = void 0, $$slots, $$events, ...rest } = $$props;
    const c = new RectState(() => rest, "canvas");
    function getStyleOptions(styleOverrides, itemFill, itemStroke, itemFillOpacity, itemStrokeOpacity, itemStrokeWidth, itemOpacity, itemClass) {
      return styleOverrides ? merge(
        {
          styles: { strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth }
        },
        styleOverrides
      ) : {
        // Use raw `rest.fill` / `rest.stroke` (not `staticFill`) so canvas
        // accepts non-string values like `CanvasPattern` / `CanvasGradient`
        // produced by `<Pattern>` / `<LinearGradient>`. `staticFill` is
        // string-only for the SVG/HTML pixel-mode templates.
        styles: {
          fill: itemFill ?? rest.fill,
          fillOpacity: itemFillOpacity ?? c.staticFillOpacity,
          stroke: itemStroke ?? rest.stroke,
          strokeOpacity: itemStrokeOpacity ?? c.staticStrokeOpacity,
          strokeWidth: itemStrokeWidth ?? c.staticStrokeWidth,
          opacity: itemOpacity ?? c.staticOpacity
        },
        classes: clsx$1("lc-rect", itemClass ?? c.staticClassName),
        style: [
          rest.style,
          c.dashArrayAttr ? `stroke-dasharray: ${c.dashArrayAttr}` : void 0
        ].filter(Boolean).join("; ") || void 0
      };
    }
    function render2(ctx, styleOverrides) {
      if (c.dataMode) {
        for (const item of c.resolvedItems) {
          const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
          const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
          const resolvedFillOpacity = resolveStyleProp(rest.fillOpacity, item.d);
          const resolvedStrokeOpacity = resolveStyleProp(rest.strokeOpacity, item.d);
          const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
          const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
          const resolvedClass = resolveStyleProp(rest.class, item.d);
          const styleOpts = getStyleOptions(styleOverrides, resolvedFill, resolvedStroke, resolvedFillOpacity, resolvedStrokeOpacity, resolvedStrokeWidth, resolvedOpacity, resolvedClass);
          if (item.faces) {
            c.chartCtx.isometric.renderBoxFaces(ctx, item.faces, styleOpts, styleOverrides);
            continue;
          }
          renderRect(
            ctx,
            {
              x: item.x,
              y: item.y,
              width: item.width,
              height: item.height,
              rx: c.rx,
              ry: c.ry,
              corners: c.resolveCorners(item.width, item.height)
            },
            styleOpts
          );
        }
      } else if (c.pixelFaces) {
        c.chartCtx.isometric.renderBoxFaces(ctx, c.pixelFaces, getStyleOptions(styleOverrides), styleOverrides);
      } else {
        const styleOpts = getStyleOptions(styleOverrides);
        renderRect(
          ctx,
          {
            x: c.motionX,
            y: c.motionY,
            width: c.motionWidth,
            height: c.motionHeight,
            rx: c.rx,
            ry: c.ry,
            corners: c.resolvedCorners
          },
          styleOpts
        );
      }
    }
    const fillKey = createKey(() => rest.fill);
    const strokeKey = createKey(() => rest.stroke);
    c.chartCtx.registerComponent({
      name: "Rect",
      kind: "mark",
      markInfo: () => rectMarkInfo(rest, c.dataMode),
      canvasRender: {
        render: render2,
        depth: () => c.paintDepth,
        events: {
          click: rest.onclick,
          dblclick: rest.ondblclick,
          pointerdown: rest.onpointerdown,
          pointerenter: rest.onpointerenter,
          pointermove: rest.onpointermove,
          pointerleave: rest.onpointerleave,
          pointerover: rest.onpointerover,
          pointerout: rest.onpointerout
        },
        deps: () => [
          c.dataMode,
          c.dataMode ? c.resolvedItems : null,
          c.pixelFaces,
          c.motionX,
          c.motionY,
          c.motionWidth,
          c.motionHeight,
          fillKey.current,
          strokeKey.current,
          rest.fillOpacity,
          rest.strokeOpacity,
          rest.strokeWidth,
          rest.opacity,
          rest.class,
          rest.style,
          c.rx,
          c.ry,
          c.resolvedCorners,
          c.dashArrayAttr
        ]
      }
    });
    bind_props($$props, { ref: _ref });
  });
}
function Frame_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Frame_base($$renderer, spread_props([{ Rect: Rect_canvas }, props]));
}
function Rect_html($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { children, ref: refProp = void 0, $$slots, $$events, ...rest } = $$props;
    const c = new RectState(() => rest, "html");
    const htmlRest = derived(() => {
      const { z: _z, shade: _shade, ...attrs } = rest;
      return attrs;
    });
    c.chartCtx.registerComponent({
      name: "Rect",
      kind: "mark",
      markInfo: () => rectMarkInfo(rest, c.dataMode)
    });
    if (c.dataMode) {
      $$renderer2.push(`<!--[0--><!--[-->`);
      const each_array = ensure_array_like(c.resolvedItems);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let item = each_array[$$index];
        const resolvedFill = resolveColorProp(rest.fill, item.d, c.chartCtx.cScale);
        const resolvedStroke = resolveColorProp(rest.stroke, item.d, c.chartCtx.cScale);
        const resolvedStrokeWidth = resolveStyleProp(rest.strokeWidth, item.d);
        const resolvedOpacity = resolveStyleProp(rest.opacity, item.d);
        const resolvedClass = resolveStyleProp(rest.class, item.d);
        const resolvedBorderWidth = resolvedStrokeWidth != null ? `${resolvedStrokeWidth}px` : resolvedStroke != null ? "1px" : void 0;
        if (item.faces) {
          $$renderer2.push("<!--[0-->");
          const RectBox = c.chartCtx.isometric.RectBoxHtml;
          if (RectBox) {
            $$renderer2.push("<!--[-->");
            RectBox($$renderer2, {
              faces: item.faces,
              fill: resolvedFill,
              opacity: resolvedOpacity,
              class: resolvedClass,
              attrs: htmlRest()
            });
            $$renderer2.push("<!--]-->");
          } else {
            $$renderer2.push("<!--[!-->");
            $$renderer2.push("<!--]-->");
          }
        } else {
          $$renderer2.push(`<!--[-1--><div${attributes({ ...htmlRest(), class: clsx(clsx$1("lc-rect", resolvedClass)) }, void 0, void 0, {
            position: "absolute",
            left: `${stringify(item.x)}px`,
            top: `${stringify(item.y)}px`,
            width: `${stringify(item.width)}px`,
            height: `${stringify(item.height)}px`,
            background: resolvedFill,
            "background-origin": "border-box",
            opacity: resolvedOpacity,
            "border-width": resolvedBorderWidth,
            "border-style": c.dashArrayResolved ? "dashed" : "solid",
            "border-color": resolvedStroke,
            "border-radius": c.borderRadius(item.width, item.height) ?? `${c.rx}px`
          })}></div>`);
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!--]-->`);
    } else if (c.pixelFaces) {
      $$renderer2.push("<!--[1-->");
      const RectBox = c.chartCtx.isometric.RectBoxHtml;
      if (RectBox) {
        $$renderer2.push("<!--[-->");
        RectBox($$renderer2, {
          faces: c.pixelFaces,
          fill: c.staticFill,
          opacity: c.staticOpacity,
          class: c.staticClassName,
          attrs: htmlRest()
        });
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    } else {
      $$renderer2.push(`<!--[-1--><div${attributes(
        {
          ...htmlRest(),
          class: clsx(clsx$1("lc-rect", c.staticClassName))
        },
        void 0,
        void 0,
        {
          position: "absolute",
          left: `${stringify(c.motionX)}px`,
          top: `${stringify(c.motionY)}px`,
          width: `${stringify(c.motionWidth)}px`,
          height: `${stringify(c.motionHeight)}px`,
          background: c.staticFill,
          "background-origin": "border-box",
          opacity: c.staticOpacity,
          "border-width": c.staticBorderWidth,
          "border-style": c.dashArrayResolved ? "dashed" : "solid",
          "border-color": c.staticStroke,
          "border-radius": c.borderRadiusStyle ?? `${c.rx}px`
        }
      )}>`);
      children?.($$renderer2);
      $$renderer2.push(`<!----></div>`);
    }
    $$renderer2.push(`<!--]-->`);
    bind_props($$props, { ref: refProp });
  });
}
function Frame_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Frame_base($$renderer, spread_props([{ Rect: Rect_html }, props]));
}
function Frame($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Frame_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Frame_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Frame_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Layer($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      type,
      children: childrenProp,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    let settings = getSettings();
    let requested = derived(() => type ?? settings.layer);
    let layer = derived(() => requested() === "webgl" ? "canvas" : requested());
    if (layer() === "canvas") {
      $$renderer2.push("<!--[0-->");
      {
        let children = function($$renderer3, props) {
          if (settings.debug) {
            $$renderer3.push("<!--[0-->");
            Frame($$renderer3, { class: "lc-debug-frame" });
            $$renderer3.push(`<!----> `);
            Frame($$renderer3, { class: "lc-debug-frame", full: true });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          childrenProp?.($$renderer3, props);
          $$renderer3.push(`<!---->`);
        };
        Canvas($$renderer2, spread_props([restProps, { children, $$slots: { default: true } }]));
      }
    } else if (layer() === "svg") {
      $$renderer2.push("<!--[1-->");
      {
        let children = function($$renderer3, props) {
          if (settings.debug) {
            $$renderer3.push("<!--[0-->");
            Frame($$renderer3, { class: "lc-debug-frame" });
            $$renderer3.push(`<!----> `);
            Frame($$renderer3, { class: "lc-debug-frame", full: true });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          childrenProp?.($$renderer3, props);
          $$renderer3.push(`<!---->`);
        };
        Svg($$renderer2, spread_props([restProps, { children, $$slots: { default: true } }]));
      }
    } else if (layer() === "html") {
      $$renderer2.push("<!--[2-->");
      {
        let children = function($$renderer3, props) {
          if (settings.debug) {
            $$renderer3.push("<!--[0-->");
            Frame($$renderer3, { class: "lc-debug-frame" });
            $$renderer3.push(`<!----> `);
            Frame($$renderer3, { class: "lc-debug-frame", full: true });
            $$renderer3.push(`<!---->`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> `);
          childrenProp?.($$renderer3, props);
          $$renderer3.push(`<!---->`);
        };
        Html($$renderer2, spread_props([restProps, { children, $$slots: { default: true } }]));
      }
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
class GridState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  ctx = getChartContext();
  constructor(getProps) {
    this.#getProps = getProps;
    this.ctx.registerComponent({ name: "Grid", kind: "composite-mark" });
  }
  #yTicks = derived(() => this.#props().yTicks ?? (!isScaleBand(this.ctx.yScale) ? 4 : void 0));
  get yTicks() {
    return this.#yTicks();
  }
  set yTicks($$value) {
    return this.#yTicks($$value);
  }
  #tweenConfig = derived(() => extractTweenConfig(this.#props().motion));
  get tweenConfig() {
    return this.#tweenConfig();
  }
  set tweenConfig($$value) {
    return this.#tweenConfig($$value);
  }
  #defaultTransitionIn = derived(() => this.#props().transitionIn ?? this.tweenConfig?.options ? fade : () => ({}));
  get defaultTransitionIn() {
    return this.#defaultTransitionIn();
  }
  set defaultTransitionIn($$value) {
    return this.#defaultTransitionIn($$value);
  }
  defaultTransitionInParams = { easing: cubicIn };
  #xTickVals = derived(() => autoTickVals(this.ctx.xScale, this.#props().xTicks));
  get xTickVals() {
    return this.#xTickVals();
  }
  set xTickVals($$value) {
    return this.#xTickVals($$value);
  }
  #yTickVals = derived(() => autoTickVals(this.ctx.yScale, this.yTicks));
  get yTickVals() {
    return this.#yTickVals();
  }
  set yTickVals($$value) {
    return this.#yTickVals($$value);
  }
  #zTickVals = derived(() => autoTickVals(this.ctx.zScale, this.#props().zTicks ?? 4));
  get zTickVals() {
    return this.#zTickVals();
  }
  set zTickVals($$value) {
    return this.#zTickVals($$value);
  }
  #xBandOffset = derived(() => {
    const bandAlign = this.#props().bandAlign ?? "center";
    if (!isScaleBand(this.ctx.xScale)) return 0;
    return bandAlign === "between" ? -(this.ctx.xScale.padding() * this.ctx.xScale.step()) / 2 : this.ctx.xScale.step() / 2 - this.ctx.xScale.padding() * this.ctx.xScale.step() / 2;
  });
  get xBandOffset() {
    return this.#xBandOffset();
  }
  set xBandOffset($$value) {
    return this.#xBandOffset($$value);
  }
  #yBandOffset = derived(() => {
    const bandAlign = this.#props().bandAlign ?? "center";
    if (!isScaleBand(this.ctx.yScale)) return 0;
    return bandAlign === "between" ? -(this.ctx.yScale.padding() * this.ctx.yScale.step()) / 2 : this.ctx.yScale.step() / 2 - this.ctx.yScale.padding() * this.ctx.yScale.step() / 2;
  });
  get yBandOffset() {
    return this.#yBandOffset();
  }
  set yBandOffset($$value) {
    return this.#yBandOffset($$value);
  }
}
function Grid_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Group: Group2,
      Line,
      Circle,
      Rule: Rule2,
      x: x2 = false,
      y: y2 = false,
      z = false,
      xTicks,
      yTicks,
      zTicks,
      bandAlign = "center",
      radialY = "circle",
      stroke,
      motion,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      classes = {},
      class: className,
      ref: refProp = void 0,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const c = new GridState(() => ({
      x: x2,
      y: y2,
      z,
      xTicks,
      yTicks,
      zTicks,
      bandAlign,
      radialY,
      stroke,
      motion,
      transitionIn: transitionInProp,
      transitionInParams: transitionInParamsProp,
      classes
    }));
    let ref = void 0;
    const transitionIn = derived(() => transitionInProp ?? c.defaultTransitionIn);
    const transitionInParams = derived(() => transitionInParamsProp ?? c.defaultTransitionInParams);
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (Group2) {
        $$renderer3.push("<!--[-->");
        Group2($$renderer3, spread_props([
          { class: clsx$1("lc-grid", classes.root, className) },
          restProps,
          {
            get ref() {
              return ref;
            },
            set ref($$value) {
              ref = $$value;
              $$settled = false;
            },
            children: ($$renderer4) => {
              if (x2) {
                $$renderer4.push("<!--[0-->");
                const splineProps = extractLayerProps(x2, "lc-grid-x-line");
                if (Group2) {
                  $$renderer4.push("<!--[-->");
                  Group2($$renderer4, {
                    transitionIn: transitionIn(),
                    transitionInParams: transitionInParams(),
                    class: "lc-grid-x",
                    children: ($$renderer5) => {
                      $$renderer5.push(`<!--[-->`);
                      const each_array = ensure_array_like(c.xTickVals);
                      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
                        let tick = each_array[$$index];
                        if (c.ctx.radial) {
                          $$renderer5.push("<!--[0-->");
                          const [x1, y1] = pointRadial(c.ctx.xScale(tick), c.ctx.yRange[0]);
                          const [x22, y22] = pointRadial(c.ctx.xScale(tick), c.ctx.yRange[1]);
                          if (Line) {
                            $$renderer5.push("<!--[-->");
                            Line($$renderer5, spread_props([
                              { x1, y1, x2: x22, y2: y22, stroke, motion: c.tweenConfig },
                              splineProps,
                              {
                                class: clsx$1("lc-grid-x-radial-line", classes.line, splineProps?.class)
                              }
                            ]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        } else {
                          $$renderer5.push("<!--[-1-->");
                          if (Rule2) {
                            $$renderer5.push("<!--[-->");
                            Rule2($$renderer5, spread_props([
                              { x: tick, xOffset: c.xBandOffset, stroke, motion },
                              splineProps,
                              {
                                class: clsx$1("lc-grid-x-rule", classes.line, splineProps?.class)
                              }
                            ]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        }
                        $$renderer5.push(`<!--]-->`);
                      }
                      $$renderer5.push(`<!--]--> `);
                      if (isScaleBand(c.ctx.xScale) && bandAlign === "between" && !c.ctx.radial && c.xTickVals.length) {
                        $$renderer5.push("<!--[0-->");
                        if (Rule2) {
                          $$renderer5.push("<!--[-->");
                          Rule2($$renderer5, spread_props([
                            {
                              x: c.xTickVals[c.xTickVals.length - 1],
                              xOffset: c.ctx.xScale.step() + c.xBandOffset,
                              stroke,
                              motion
                            },
                            splineProps,
                            {
                              class: clsx$1("lc-grid-x-end-rule", classes.line, splineProps?.class)
                            }
                          ]));
                          $$renderer5.push("<!--]-->");
                        } else {
                          $$renderer5.push("<!--[!-->");
                          $$renderer5.push("<!--]-->");
                        }
                      } else {
                        $$renderer5.push("<!--[-1-->");
                      }
                      $$renderer5.push(`<!--]-->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer4.push("<!--]-->");
                } else {
                  $$renderer4.push("<!--[!-->");
                  $$renderer4.push("<!--]-->");
                }
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]--> `);
              if (y2) {
                $$renderer4.push("<!--[0-->");
                const splineProps = extractLayerProps(y2, "lc-grid-y-line");
                if (Group2) {
                  $$renderer4.push("<!--[-->");
                  Group2($$renderer4, {
                    transitionIn: transitionIn(),
                    transitionInParams: transitionInParams(),
                    class: "lc-grid-y",
                    children: ($$renderer5) => {
                      $$renderer5.push(`<!--[-->`);
                      const each_array_1 = ensure_array_like(c.yTickVals);
                      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
                        let tick = each_array_1[$$index_1];
                        if (c.ctx.radial) {
                          $$renderer5.push("<!--[0-->");
                          if (radialY === "circle") {
                            $$renderer5.push("<!--[0-->");
                            if (Circle) {
                              $$renderer5.push("<!--[-->");
                              Circle($$renderer5, spread_props([
                                { r: c.ctx.yScale(tick) + c.yBandOffset, stroke, motion },
                                splineProps,
                                {
                                  class: clsx$1("lc-grid-y-radial-circle", classes.line, splineProps?.class)
                                }
                              ]));
                              $$renderer5.push("<!--]-->");
                            } else {
                              $$renderer5.push("<!--[!-->");
                              $$renderer5.push("<!--]-->");
                            }
                          } else {
                            $$renderer5.push("<!--[-1-->");
                            await_block($$renderer5, import("./Spline.js"), () => {
                            }, ({ default: Spline }) => {
                              if (Spline) {
                                $$renderer5.push("<!--[-->");
                                Spline($$renderer5, spread_props([
                                  {
                                    data: c.xTickVals.map((tx) => ({ x: tx, y: tick })),
                                    x: "x",
                                    y: "y",
                                    stroke,
                                    motion: c.tweenConfig,
                                    curve: linearClosed
                                  },
                                  splineProps,
                                  {
                                    class: clsx$1("lc-grid-y-radial-line", classes.line, splineProps?.class)
                                  }
                                ]));
                                $$renderer5.push("<!--]-->");
                              } else {
                                $$renderer5.push("<!--[!-->");
                                $$renderer5.push("<!--]-->");
                              }
                            });
                            $$renderer5.push(`<!--]-->`);
                          }
                          $$renderer5.push(`<!--]-->`);
                        } else {
                          $$renderer5.push("<!--[-1-->");
                          if (Line) {
                            $$renderer5.push("<!--[-->");
                            Line($$renderer5, spread_props([
                              {
                                x1: c.ctx.xRange[0],
                                y1: c.ctx.yScale(tick) + c.yBandOffset,
                                x2: c.ctx.xRange[1],
                                y2: c.ctx.yScale(tick) + c.yBandOffset,
                                stroke,
                                motion
                              },
                              splineProps,
                              {
                                class: clsx$1("lc-grid-y-rule", classes.line, splineProps?.class)
                              }
                            ]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        }
                        $$renderer5.push(`<!--]-->`);
                      }
                      $$renderer5.push(`<!--]--> `);
                      if (isScaleBand(c.ctx.yScale) && bandAlign === "between" && c.yTickVals.length) {
                        $$renderer5.push("<!--[0-->");
                        if (c.ctx.radial) {
                          $$renderer5.push("<!--[0-->");
                          if (Circle) {
                            $$renderer5.push("<!--[-->");
                            Circle($$renderer5, spread_props([
                              {
                                r: c.ctx.yScale(c.yTickVals[c.yTickVals.length - 1]) + c.ctx.yScale.step() + c.yBandOffset,
                                stroke,
                                motion
                              },
                              splineProps,
                              {
                                class: clsx$1("lc-grid-y-radial-circle", classes.line, splineProps?.class)
                              }
                            ]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        } else {
                          $$renderer5.push("<!--[-1-->");
                          const yEnd = c.ctx.yScale(c.yTickVals[c.yTickVals.length - 1]) + c.ctx.yScale.step() + c.yBandOffset;
                          if (Line) {
                            $$renderer5.push("<!--[-->");
                            Line($$renderer5, spread_props([
                              {
                                x1: c.ctx.xRange[0],
                                y1: yEnd,
                                x2: c.ctx.xRange[1],
                                y2: yEnd,
                                stroke,
                                motion
                              },
                              splineProps,
                              {
                                class: clsx$1("lc-grid-y-end-rule", classes.line, splineProps?.class)
                              }
                            ]));
                            $$renderer5.push("<!--]-->");
                          } else {
                            $$renderer5.push("<!--[!-->");
                            $$renderer5.push("<!--]-->");
                          }
                        }
                        $$renderer5.push(`<!--]-->`);
                      } else {
                        $$renderer5.push("<!--[-1-->");
                      }
                      $$renderer5.push(`<!--]-->`);
                    },
                    $$slots: { default: true }
                  });
                  $$renderer4.push("<!--]-->");
                } else {
                  $$renderer4.push("<!--[!-->");
                  $$renderer4.push("<!--]-->");
                }
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]--> `);
              if (z && c.ctx.isometric) {
                $$renderer4.push("<!--[0-->");
                const GridWalls = c.ctx.isometric.GridWalls;
                if (GridWalls) {
                  $$renderer4.push("<!--[-->");
                  GridWalls($$renderer4, {
                    Group: Group2,
                    Line,
                    grid: c,
                    x: x2,
                    y: y2,
                    z,
                    stroke,
                    lineClass: classes.line,
                    transitionIn: transitionIn(),
                    transitionInParams: transitionInParams()
                  });
                  $$renderer4.push("<!--]-->");
                } else {
                  $$renderer4.push("<!--[!-->");
                  $$renderer4.push("<!--]-->");
                }
              } else {
                $$renderer4.push("<!--[-1-->");
              }
              $$renderer4.push(`<!--]-->`);
            },
            $$slots: { default: true }
          }
        ]));
        $$renderer3.push("<!--]-->");
      } else {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push("<!--]-->");
      }
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp });
  });
}
function Grid_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Grid_base($$renderer, spread_props([{ Group: Group_svg, Line: Line_svg, Circle: Circle_svg, Rule: Rule_svg }, props]));
}
function Grid_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Grid_base($$renderer, spread_props([{ Group: Group_canvas, Line: Line_canvas, Circle: Circle_canvas, Rule: Rule_canvas }, props]));
}
function Grid_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Grid_base($$renderer, spread_props([{ Group: Group_html, Line: Line_html, Circle: Circle_html, Rule: Rule_html }, props]));
}
function Grid($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Grid_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Grid_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Grid_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function Rule($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Rule_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Rule_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Rule_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
class HighlightState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  ctx = getChartContext();
  #facetPanel = getFacetPanel();
  constructor(getProps) {
    this.#getProps = getProps;
  }
  #x = derived(() => accessor(this.#props().x ?? this.ctx.x));
  get x() {
    return this.#x();
  }
  set x($$value) {
    return this.#x($$value);
  }
  #y = derived(() => accessor(this.#props().y ?? this.ctx.y));
  get y() {
    return this.#y();
  }
  set y($$value) {
    return this.#y($$value);
  }
  #highlightData = derived(() => this.#props().data ?? this.ctx.tooltip.data);
  get highlightData() {
    return this.#highlightData();
  }
  set highlightData($$value) {
    return this.#highlightData($$value);
  }
  #layerIsometric = getLayerIsometric();
  #lift = derived(() => {
    const lift = this.ctx.isometricLift;
    const height = this.#height();
    if (!lift || height == null) return null;
    return { x: lift.x * height, y: lift.y * height };
  });
  get lift() {
    return this.#lift();
  }
  set lift($$value) {
    return this.#lift($$value);
  }
  #height = derived(() => {
    const z = this.#props().z ?? this.ctx.props.z;
    if (!this.#layerIsometric() || !this.ctx.isometricLift || z == null) return null;
    if (this.highlightData == null) return null;
    const own = this.#props().z;
    return this.ctx.heightOf(this.highlightData, own == null ? void 0 : accessor(own))[1];
  });
  #inPanel = derived(() => this.#facetPanel?.().has(this.highlightData) ?? true);
  get inPanel() {
    return this.#inPanel();
  }
  set inPanel($$value) {
    return this.#inPanel($$value);
  }
  #xValue = derived(() => this.x(this.highlightData));
  get xValue() {
    return this.#xValue();
  }
  set xValue($$value) {
    return this.#xValue($$value);
  }
  #xCoord = derived(() => Array.isArray(this.xValue) ? this.xValue.map((v) => this.ctx.xScale(v)) : this.ctx.xScale(this.xValue));
  get xCoord() {
    return this.#xCoord();
  }
  set xCoord($$value) {
    return this.#xCoord($$value);
  }
  #xOffset = derived(() => isScaleBand(this.ctx.xScale) && !this.ctx.radial ? this.ctx.xScale.bandwidth() / 2 : 0);
  get xOffset() {
    return this.#xOffset();
  }
  set xOffset($$value) {
    return this.#xOffset($$value);
  }
  #xCoordScalar = derived(() => Array.isArray(this.xCoord) ? (this.xCoord[0] + this.xCoord[this.xCoord.length - 1]) / 2 : this.xCoord);
  get xCoordScalar() {
    return this.#xCoordScalar();
  }
  set xCoordScalar($$value) {
    return this.#xCoordScalar($$value);
  }
  #yValue = derived(() => this.y(this.highlightData));
  get yValue() {
    return this.#yValue();
  }
  set yValue($$value) {
    return this.#yValue($$value);
  }
  #yCoord = derived(() => Array.isArray(this.yValue) ? this.yValue.map((v) => this.ctx.yScale(v)) : this.ctx.yScale(this.yValue));
  get yCoord() {
    return this.#yCoord();
  }
  set yCoord($$value) {
    return this.#yCoord($$value);
  }
  #yOffset = derived(() => isScaleBand(this.ctx.yScale) && !this.ctx.radial ? this.ctx.yScale.bandwidth() / 2 : 0);
  get yOffset() {
    return this.#yOffset();
  }
  set yOffset($$value) {
    return this.#yOffset($$value);
  }
  #yCoordScalar = derived(() => Array.isArray(this.yCoord) ? (this.yCoord[0] + this.yCoord[this.yCoord.length - 1]) / 2 : this.yCoord);
  get yCoordScalar() {
    return this.#yCoordScalar();
  }
  set yCoordScalar($$value) {
    return this.#yCoordScalar($$value);
  }
  #axis = derived(() => {
    const axisProp = this.#props().axis;
    return axisProp == null ? isScaleBand(this.ctx.yScale) || isScaleTime(this.ctx.yScale) || this.ctx.valueAxis === "x" ? "y" : "x" : axisProp;
  });
  get axis() {
    return this.#axis();
  }
  set axis($$value) {
    return this.#axis($$value);
  }
  getPointRadius(d) {
    const rProp = this.#props().r;
    if (!rProp || !d) return void 0;
    if (rProp === true) {
      return this.ctx.config.r ? this.ctx.rGet(d) : void 0;
    }
    const value2 = accessor(rProp)(d);
    return value2 != null ? this.ctx.rScale(value2) : void 0;
  }
  #lines = derived(
    /**
     * The row's position traced on the grid: across the plot at its `x` / `y`, and on an `isometric`
     * chart with a `z`, also up and across each back wall.
     */
    () => {
      const floor = this.#flatLines();
      const at = this.#isometricAt();
      return at ? [
        ...floor,
        ...this.ctx.isometric.highlightWallLines(at, this.axis)
      ] : floor;
    }
  );
  get lines() {
    return this.#lines();
  }
  set lines($$value) {
    return this.#lines($$value);
  }
  #shadows = derived(() => {
    const at = this.#isometricAt();
    if (!at) return [];
    const shadowsProp = this.#props().shadows;
    const r = (typeof shadowsProp === "object" ? shadowsProp.r : void 0) ?? 6;
    return this.ctx.isometric.highlightShadows(at, r);
  });
  get shadows() {
    return this.#shadows();
  }
  set shadows($$value) {
    return this.#shadows($$value);
  }
  #isometricAt = derived(() => {
    const m = this.#layerIsometric();
    const lift = this.ctx.isometricLift;
    const height = this.#height();
    const depth = this.ctx.zDepth;
    if (!m || !lift || height == null || depth <= 0) return null;
    if (this.xCoordScalar == null || this.yCoordScalar == null) return null;
    return {
      x: this.xCoordScalar + this.xOffset,
      y: this.yCoordScalar + this.yOffset,
      height,
      depth,
      lift,
      floor: { width: this.ctx.width, height: this.ctx.height },
      m
    };
  });
  #flatLines = derived(() => {
    let tmpLines = [];
    if (!this.highlightData) return tmpLines;
    if (!this.inPanel && !this.#props().facetAll) return tmpLines;
    const axis = this.axis;
    if (axis === "x" || axis === "both") {
      if (Array.isArray(this.xCoord)) {
        tmpLines = [
          ...tmpLines,
          ...this.xCoord.filter(notNull).map((xItem) => ({
            x1: xItem + this.xOffset,
            y1: min$1(this.ctx.yRange),
            x2: xItem + this.xOffset,
            y2: max$1(this.ctx.yRange)
          }))
        ];
      } else if (this.xCoord != null) {
        tmpLines = [
          ...tmpLines,
          {
            x1: this.xCoord + this.xOffset,
            y1: min$1(this.ctx.yRange),
            x2: this.xCoord + this.xOffset,
            y2: max$1(this.ctx.yRange)
          }
        ];
      }
    }
    if (axis === "y" || axis === "both") {
      if (Array.isArray(this.yCoord)) {
        tmpLines = [
          ...tmpLines,
          ...this.yCoord.filter(notNull).map((yItem) => ({
            x1: min$1(this.ctx.xRange),
            y1: yItem + this.yOffset,
            x2: max$1(this.ctx.xRange),
            y2: yItem + this.yOffset
          }))
        ];
      } else if (this.yCoord != null) {
        tmpLines = [
          ...tmpLines,
          {
            x1: min$1(this.ctx.xRange),
            y1: this.yCoord + this.yOffset,
            x2: max$1(this.ctx.xRange),
            y2: this.yCoord + this.yOffset
          }
        ];
      }
    }
    if (this.ctx.radial) {
      tmpLines = tmpLines.map((l) => {
        const [x1, y1] = pointRadial(l.x1, l.y1);
        const [x2, y2] = pointRadial(l.x2, l.y2);
        return { ...l, x1, y1, x2, y2 };
      });
    }
    return tmpLines;
  });
  #area = derived(() => {
    const tmpArea = { x: 0, y: 0, width: 0, height: 0 };
    if (!this.highlightData) return tmpArea;
    if (this.ctx.facetBand) {
      return {
        x: min$1(this.ctx.xRange),
        y: min$1(this.ctx.yRange),
        width: max$1(this.ctx.xRange) - min$1(this.ctx.xRange),
        height: max$1(this.ctx.yRange) - min$1(this.ctx.yRange)
      };
    }
    const axis = this.axis;
    if (axis === "x" || axis === "both") {
      if (Array.isArray(this.xCoord)) {
        tmpArea.x = min$1(this.xCoord);
        tmpArea.width = max$1(this.xCoord) - min$1(this.xCoord);
      } else if (isScaleBand(this.ctx.xScale)) {
        tmpArea.x = this.xCoord - this.ctx.xScale.padding() * this.ctx.xScale.step() / 2;
        tmpArea.width = this.ctx.xScale.step();
      } else if (this.ctx.xInterval) {
        const start = this.ctx.xInterval.floor(this.xValue);
        const end = this.ctx.xInterval.offset(start);
        const xStart = this.ctx.xScale(start);
        const xEnd = this.ctx.xScale(end);
        tmpArea.x = Math.min(xStart, xEnd);
        tmpArea.width = Math.abs(xEnd - xStart);
      } else {
        const index = this.ctx.flatData.findIndex((d) => Number(this.x(d)) === Number(this.x(this.highlightData)));
        const isLastPoint = index + 1 === this.ctx.flatData.length;
        const nextDataPoint = isLastPoint ? max$1(this.ctx.xDomain) : this.x(this.ctx.flatData[index + 1]);
        tmpArea.x = this.xCoord;
        tmpArea.width = (this.ctx.xScale(nextDataPoint) ?? 0) - (this.xCoord ?? 0);
      }
      if (axis === "x") {
        tmpArea.y = min$1(this.ctx.yRange);
        tmpArea.height = max$1(this.ctx.yRange) - min$1(this.ctx.yRange);
      }
    }
    if (axis === "y" || axis === "both") {
      if (Array.isArray(this.yCoord)) {
        tmpArea.y = min$1(this.yCoord);
        tmpArea.height = max$1(this.yCoord) - min$1(this.yCoord);
      } else if (isScaleBand(this.ctx.yScale)) {
        tmpArea.y = this.yCoord - this.ctx.yScale.padding() * this.ctx.yScale.step() / 2;
        tmpArea.height = this.ctx.yScale.step();
      } else if (this.ctx.yInterval) {
        const start = this.ctx.yInterval.floor(this.yValue);
        const end = this.ctx.yInterval.offset(start);
        const yStart = this.ctx.yScale(start);
        const yEnd = this.ctx.yScale(end);
        tmpArea.y = Math.min(yStart, yEnd);
        tmpArea.height = Math.abs(yEnd - yStart);
      } else {
        const index = this.ctx.flatData.findIndex((d) => Number(this.y(d)) === Number(this.y(this.highlightData)));
        const isLastPoint = index + 1 === this.ctx.flatData.length;
        const nextDataPoint = isLastPoint ? max$1(this.ctx.yDomain) : this.y(this.ctx.flatData[index + 1]);
        tmpArea.y = this.yCoord;
        tmpArea.height = (this.ctx.yScale(nextDataPoint) ?? 0) - (this.yCoord ?? 0);
      }
      if (axis === "y") {
        tmpArea.width = max$1(this.ctx.xRange);
      }
    }
    return tmpArea;
  });
  get area() {
    return this.#area();
  }
  set area($$value) {
    return this.#area($$value);
  }
  #pointFill(seriesInfo) {
    if (this.ctx.cChannel && this.ctx.series.isDefaultSeries) {
      return this.ctx.cGet(this.highlightData) ?? seriesInfo.color ?? "";
    }
    return seriesInfo.color ?? "";
  }
  /**
   * The row this panel marks when the hovered one belongs to another — `facetAll` only.
   *
   * Resolved by position rather than copied, so each panel shows *its* value there, and a panel
   * with no row at that position shows nothing.
   */
  #facetMatch = derived(() => {
    const panel = this.#facetPanel?.();
    if (!this.#props().facetAll || !panel || !this.highlightData) return null;
    const match = panelDatum(this.ctx, panel, this.highlightData);
    if (match == null) return null;
    const x2 = this.x(match);
    const y2 = this.y(match);
    return {
      x: this.ctx.xScale(x2) + this.xOffset,
      y: this.ctx.yScale(y2) + this.yOffset,
      fill: this.ctx.cChannel ? this.ctx.cGet(match) : null,
      data: { x: x2, y: y2 },
      seriesKey: void 0
    };
  });
  #points = derived(() => {
    let tmpPoints = [];
    if (!this.highlightData) return tmpPoints;
    if (!this.inPanel) return this.#facetMatch() ? [this.#facetMatch()] : tmpPoints;
    const props = this.#props();
    const valueIsPosition = this.ctx.valueAxis !== "z";
    if (valueIsPosition && props.data === void 0 && this.ctx.cGroups && this.ctx.series.isDefaultSeries && !isSinglePointMode(this.ctx.tooltip.mode)) {
      const value2 = this.ctx.valueAxis === "y" ? this.ctx.y : this.ctx.x;
      const source = this.#facetPanel?.().data ?? chartDataArray(this.ctx.flatData);
      const rows = source.filter((d) => isEqualValue(this.x(d), this.xValue));
      const spans = rows.some((row) => Array.isArray(value2(row)));
      if (!spans) return rows.map((row) => {
        const seriesValue = value2(row);
        return {
          x: this.ctx.valueAxis === "x" ? this.ctx.xScale(seriesValue) + this.xOffset : this.xCoordScalar + this.xOffset,
          y: this.ctx.valueAxis === "x" ? this.yCoordScalar + this.yOffset : this.ctx.yScale(seriesValue) + this.yOffset,
          fill: this.ctx.cChannel ? this.ctx.cGet(row) : null,
          data: { x: this.xValue, y: seriesValue },
          seriesKey: this.ctx.cKey(row) ?? void 0
        };
      }).filter(notNull);
    }
    if (valueIsPosition && props.data === void 0 && this.ctx.tooltip.series.length > 0) {
      tmpPoints = this.ctx.tooltip.series.flatMap((seriesInfo) => {
        if (!seriesInfo.visible) return [];
        let pointX;
        let pointY;
        let dataX;
        let dataY;
        if (this.ctx.isStacked) {
          const matchingData = this.ctx.flatData.find((d) => this.x(d) === this.xValue);
          const stackValue2 = matchingData ? this.ctx.series.getStackValue(seriesInfo.key, matchingData) : null;
          const stackedY1 = stackValue2 ? this.ctx.series.stackLayout === "stackDiverging" && stackValue2[1] <= 0 ? stackValue2[0] : stackValue2[1] : 0;
          if (this.ctx.valueAxis === "x") {
            pointX = this.ctx.xScale(stackedY1) + this.xOffset;
            pointY = this.yCoordScalar + this.yOffset;
            dataX = stackedY1;
            dataY = this.yValue;
          } else {
            pointX = this.xCoordScalar + this.xOffset;
            pointY = this.ctx.yScale(stackedY1) + this.yOffset;
            dataX = this.xValue;
            dataY = stackedY1;
          }
        } else {
          const seriesValue = seriesInfo.value;
          if (seriesValue == null) {
            return [];
          }
          if (Array.isArray(seriesValue)) {
            if (this.ctx.valueAxis === "x") {
              return seriesValue.map((sv) => ({
                x: this.ctx.xScale(sv) + this.xOffset,
                y: this.yCoordScalar + this.yOffset,
                fill: this.#pointFill(seriesInfo),
                data: { x: sv, y: this.yValue },
                seriesKey: seriesInfo.key
              }));
            } else {
              return seriesValue.map((sv) => ({
                x: this.xCoordScalar + this.xOffset,
                y: this.ctx.yScale(sv) + this.yOffset,
                fill: this.#pointFill(seriesInfo),
                data: { x: this.xValue, y: sv },
                seriesKey: seriesInfo.key
              }));
            }
          }
          if (this.ctx.valueAxis === "x") {
            pointX = this.ctx.xScale(seriesValue) + this.xOffset;
            pointY = this.yCoordScalar + this.yOffset;
            dataX = seriesValue;
            dataY = this.yValue;
          } else {
            pointX = this.xCoordScalar + this.xOffset;
            pointY = this.ctx.yScale(seriesValue) + this.yOffset;
            dataX = this.xValue;
            dataY = seriesValue;
          }
        }
        return {
          x: pointX,
          y: pointY,
          fill: this.#pointFill(seriesInfo),
          data: { x: dataX, y: dataY },
          seriesKey: seriesInfo.key
        };
      }).filter(notNull);
    } else if (Array.isArray(this.xCoord)) {
      if (Array.isArray(this.highlightData)) {
        const highlightSeriesPoint = this.highlightData;
        if (Array.isArray(this.ctx.data)) {
          const seriesPointsData = this.ctx.data.map((series) => ({
            series,
            point: series.find((d) => this.y(d) === this.y(highlightSeriesPoint))
          })).filter((d) => d.point);
          tmpPoints = seriesPointsData.map((seriesPoint) => {
            const fill = this.ctx.cChannel ? this.ctx.cGet(seriesPoint.series) : null;
            return {
              x: this.ctx.xScale(seriesPoint.point[1]) + this.xOffset,
              y: this.yCoordScalar + this.yOffset,
              fill,
              data: { x: seriesPoint.point[1], y: this.yValue },
              seriesKey: void 0
            };
          }).filter(notNull);
        }
      } else {
        tmpPoints = this.xCoord.map((xItem, i) => {
          if (xItem == null) return null;
          const _key = this.ctx.config.x?.[i];
          const fill = this.ctx.cChannel ? this.ctx.cGet({ ...this.highlightData, $key: _key }) : null;
          return {
            x: xItem + this.xOffset,
            y: this.yCoordScalar + this.yOffset,
            fill,
            data: { x: this.xValue, y: this.yValue },
            seriesKey: _key
          };
        }).filter(notNull);
      }
    } else if (Array.isArray(this.yCoord)) {
      if (Array.isArray(this.highlightData)) {
        const highlightSeriesPoint = this.highlightData;
        if (Array.isArray(this.ctx.data)) {
          const seriesPointsData = this.ctx.data.map((series) => ({
            series,
            point: series.find((d) => this.x(d) === this.x(highlightSeriesPoint))
          })).filter((d) => d.point);
          tmpPoints = seriesPointsData.map((seriesPoint) => {
            const fill = this.ctx.cChannel ? this.ctx.cGet(seriesPoint.series) : null;
            return {
              x: this.xCoord + this.xOffset,
              y: this.ctx.yScale(seriesPoint.point[1]) + this.yOffset,
              fill,
              data: { x: this.xValue, y: seriesPoint.point[1] },
              seriesKey: void 0
            };
          }).filter(notNull);
        }
      } else {
        tmpPoints = this.yCoord.map((yItem, i) => {
          if (yItem == null) return null;
          const _key = this.ctx.config.y[i];
          const fill = this.ctx.cChannel ? this.ctx.cGet({ ...this.highlightData, $key: _key }) : null;
          return {
            x: this.xCoord + this.xOffset,
            y: yItem + this.yOffset,
            fill,
            data: { x: this.xValue, y: this.yValue },
            seriesKey: _key
          };
        }).filter(notNull);
      }
    } else if (this.xCoord != null && this.yCoord != null) {
      const fill = this.ctx.cChannel ? this.ctx.cGet(this.highlightData) : null;
      tmpPoints = [
        {
          x: this.xCoord + this.xOffset,
          y: this.yCoord + this.yOffset,
          fill,
          data: { x: this.xValue, y: this.yValue },
          seriesKey: void 0
        }
      ];
    } else {
      tmpPoints = [];
    }
    if (this.ctx.radial) {
      tmpPoints = tmpPoints.map((p) => {
        const [x2, y2] = pointRadial(p.x, p.y);
        return { ...p, x: x2, y: y2 };
      });
    }
    if (props.r) {
      const pointR = this.getPointRadius(this.highlightData);
      if (pointR != null) {
        tmpPoints = tmpPoints.map((p) => ({ ...p, r: pointR }));
      }
    }
    const lift = this.lift;
    if (lift) {
      tmpPoints = tmpPoints.map((p) => ({ ...p, x: p.x + lift.x, y: p.y + lift.y }));
    }
    return tmpPoints;
  });
  get points() {
    return this.#points();
  }
  set points($$value) {
    return this.#points($$value);
  }
}
function Highlight_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Circle,
      Path: Path2,
      Line,
      Rect,
      Arc: Arc2,
      points = false,
      lines: linesProp = false,
      shadows = false,
      area = false,
      bar = false,
      opacity,
      motion: motionProp,
      onAreaClick,
      onBarClick,
      onPointClick,
      onPointEnter,
      onPointLeave,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    getChartContext();
    const motion = derived(() => motionProp ?? "spring");
    const c = new HighlightState(() => ({
      ...rest,
      points,
      lines: linesProp,
      shadows,
      area,
      bar,
      opacity,
      motion: motion()
    }));
    if (c.highlightData) {
      $$renderer2.push(`<!--[0--><!---->`);
      {
        if (area && c.inPanel) {
          $$renderer2.push("<!--[0-->");
          if (typeof area === "function") {
            $$renderer2.push("<!--[0-->");
            area($$renderer2, { area: c.area });
            $$renderer2.push(`<!---->`);
          } else if (c.ctx.radial) {
            $$renderer2.push("<!--[1-->");
            if (Arc2) {
              $$renderer2.push("<!--[-->");
              Arc2($$renderer2, {
                motion: motion() === "spring" ? "spring" : void 0,
                startAngle: c.area.x,
                endAngle: c.area.x + c.area.width,
                innerRadius: c.area.y,
                outerRadius: c.area.y + c.area.height,
                opacity,
                class: "lc-highlight-area",
                onclick: onAreaClick && ((e) => onAreaClick(e, { data: c.highlightData }))
              });
              $$renderer2.push("<!--]-->");
            } else {
              $$renderer2.push("<!--[!-->");
              $$renderer2.push("<!--]-->");
            }
          } else {
            $$renderer2.push("<!--[-1-->");
            if (Rect) {
              $$renderer2.push("<!--[-->");
              Rect($$renderer2, spread_props([
                {
                  motion: motion() === "spring" ? "spring" : void 0,
                  opacity
                },
                c.area,
                extractLayerProps(area, "lc-highlight-area"),
                {
                  onclick: onAreaClick && ((e) => onAreaClick(e, { data: c.highlightData }))
                }
              ]));
              $$renderer2.push("<!--]-->");
            } else {
              $$renderer2.push("<!--[!-->");
              $$renderer2.push("<!--]-->");
            }
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!----> `);
      if (bar && c.inPanel) {
        $$renderer2.push("<!--[0-->");
        if (typeof bar === "function") {
          $$renderer2.push("<!--[0-->");
          bar($$renderer2);
          $$renderer2.push(`<!---->`);
        } else {
          $$renderer2.push("<!--[-1-->");
          await_block($$renderer2, import("./Bar.js"), () => {
          }, ({ default: Bar }) => {
            if (Bar) {
              $$renderer2.push("<!--[-->");
              Bar($$renderer2, spread_props([
                {
                  motion: motion() === "spring" ? "spring" : void 0,
                  data: c.highlightData,
                  opacity
                },
                extractLayerProps(bar, "lc-highlight-bar"),
                {
                  onclick: onBarClick && ((e) => onBarClick(e, { data: c.highlightData }))
                }
              ]));
              $$renderer2.push("<!--]-->");
            } else {
              $$renderer2.push("<!--[!-->");
              $$renderer2.push("<!--]-->");
            }
          });
          $$renderer2.push(`<!--]-->`);
        }
        $$renderer2.push(`<!--]-->`);
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]--> <!---->`);
      {
        if (linesProp) {
          $$renderer2.push("<!--[0-->");
          if (typeof linesProp === "function") {
            $$renderer2.push("<!--[0-->");
            linesProp($$renderer2, { lines: c.lines });
            $$renderer2.push(`<!---->`);
          } else {
            $$renderer2.push(`<!--[-1--><!--[-->`);
            const each_array = ensure_array_like(c.lines);
            for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
              let line2 = each_array[$$index];
              if (Line) {
                $$renderer2.push("<!--[-->");
                Line($$renderer2, spread_props([
                  {
                    motion: motion() === "spring" ? "spring" : void 0,
                    x1: line2.x1,
                    y1: line2.y1,
                    x2: line2.x2,
                    y2: line2.y2,
                    dashArray: [2, 2],
                    opacity
                  },
                  extractLayerProps(linesProp, "lc-highlight-line")
                ]));
                $$renderer2.push("<!--]-->");
              } else {
                $$renderer2.push("<!--[!-->");
                $$renderer2.push("<!--]-->");
              }
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (shadows && c.shadows.length) {
          $$renderer2.push("<!--[0-->");
          const { r: _r, ...shadowProps } = typeof shadows === "object" ? shadows : {};
          const HighlightShadows = c.ctx.isometric.HighlightShadows;
          if (HighlightShadows) {
            $$renderer2.push("<!--[-->");
            HighlightShadows($$renderer2, { Path: Path2, Rect, shadows: c.shadows, opacity, props: shadowProps });
            $$renderer2.push("<!--]-->");
          } else {
            $$renderer2.push("<!--[!-->");
            $$renderer2.push("<!--]-->");
          }
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]--> `);
        if (points) {
          $$renderer2.push("<!--[0-->");
          if (typeof points === "function") {
            $$renderer2.push("<!--[0-->");
            points($$renderer2, { points: c.points });
            $$renderer2.push(`<!---->`);
          } else {
            $$renderer2.push(`<!--[-1--><!--[-->`);
            const each_array_1 = ensure_array_like(c.points);
            for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
              let point2 = each_array_1[$$index_1];
              const pointOpacity = opacity ?? (point2.seriesKey ? c.ctx.series.isHighlighted(point2.seriesKey, true) ? 1 : 0.1 : void 0);
              if (Circle) {
                $$renderer2.push("<!--[-->");
                Circle($$renderer2, spread_props([
                  {
                    motion: motion() === "spring" ? "spring" : void 0,
                    cx: point2.x,
                    cy: point2.y,
                    fill: point2.fill,
                    r: point2.r ?? 4,
                    strokeWidth: point2.r ? 2 : 6,
                    opacity: pointOpacity,
                    viewport: c.lift != null
                  },
                  extractLayerProps(points, "lc-highlight-point"),
                  {
                    onpointerdown: onPointClick && ((e) => {
                      e.stopPropagation();
                    }),
                    onclick: onPointClick && ((e) => onPointClick(e, { point: point2, data: c.highlightData })),
                    onpointerenter: (e) => {
                      if (onPointClick) {
                        asAny(e.target).style.cursor = "pointer";
                      }
                      if (point2.seriesKey) {
                        c.ctx.series.highlightKey = point2.seriesKey;
                      }
                      onPointEnter?.(e, { point: point2, data: c.highlightData });
                    },
                    onpointerleave: (e) => {
                      if (onPointClick) {
                        asAny(e.target).style.cursor = "default";
                      }
                      if (point2.seriesKey) {
                        c.ctx.series.highlightKey = null;
                      }
                      onPointLeave?.(e, { point: point2, data: c.highlightData });
                    }
                  }
                ]));
                $$renderer2.push("<!--]-->");
              } else {
                $$renderer2.push("<!--[!-->");
                $$renderer2.push("<!--]-->");
              }
            }
            $$renderer2.push(`<!--]-->`);
          }
          $$renderer2.push(`<!--]-->`);
        } else {
          $$renderer2.push("<!--[-1-->");
        }
        $$renderer2.push(`<!--]-->`);
      }
      $$renderer2.push(`<!---->`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function ownKeys(object2, enumerableOnly) {
  var keys2 = Object.keys(object2);
  if (Object.getOwnPropertySymbols) {
    var symbols = Object.getOwnPropertySymbols(object2);
    if (enumerableOnly) {
      symbols = symbols.filter(function(sym) {
        return Object.getOwnPropertyDescriptor(object2, sym).enumerable;
      });
    }
    keys2.push.apply(keys2, symbols);
  }
  return keys2;
}
function _objectSpread2(target) {
  for (var i = 1; i < arguments.length; i++) {
    var source = arguments[i] != null ? arguments[i] : {};
    if (i % 2) {
      ownKeys(Object(source), true).forEach(function(key) {
        _defineProperty(target, key, source[key]);
      });
    } else if (Object.getOwnPropertyDescriptors) {
      Object.defineProperties(target, Object.getOwnPropertyDescriptors(source));
    } else {
      ownKeys(Object(source)).forEach(function(key) {
        Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key));
      });
    }
  }
  return target;
}
function _typeof(obj) {
  "@babel/helpers - typeof";
  if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
    _typeof = function(obj2) {
      return typeof obj2;
    };
  } else {
    _typeof = function(obj2) {
      return obj2 && typeof Symbol === "function" && obj2.constructor === Symbol && obj2 !== Symbol.prototype ? "symbol" : typeof obj2;
    };
  }
  return _typeof(obj);
}
function _defineProperty(obj, key, value2) {
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value2,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value2;
  }
  return obj;
}
function _extends() {
  _extends = Object.assign || function(target) {
    for (var i = 1; i < arguments.length; i++) {
      var source = arguments[i];
      for (var key in source) {
        if (Object.prototype.hasOwnProperty.call(source, key)) {
          target[key] = source[key];
        }
      }
    }
    return target;
  };
  return _extends.apply(this, arguments);
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
function _createForOfIteratorHelper(o, allowArrayLike) {
  var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
  if (!it) {
    if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike) {
      if (it) o = it;
      var i = 0;
      var F = function() {
      };
      return {
        s: F,
        n: function() {
          if (i >= o.length) return {
            done: true
          };
          return {
            done: false,
            value: o[i++]
          };
        },
        e: function(e) {
          throw e;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var normalCompletion = true, didErr = false, err;
  return {
    s: function() {
      it = it.call(o);
    },
    n: function() {
      var step2 = it.next();
      normalCompletion = step2.done;
      return step2;
    },
    e: function(e) {
      didErr = true;
      err = e;
    },
    f: function() {
      try {
        if (!normalCompletion && it.return != null) it.return();
      } finally {
        if (didErr) throw err;
      }
    }
  };
}
function decasteljau(points, t) {
  var left = [];
  var right = [];
  function decasteljauRecurse(points2, t4) {
    if (points2.length === 1) {
      left.push(points2[0]);
      right.push(points2[0]);
    } else {
      var newPoints = Array(points2.length - 1);
      for (var i = 0; i < newPoints.length; i++) {
        if (i === 0) {
          left.push(points2[0]);
        }
        if (i === newPoints.length - 1) {
          right.push(points2[i + 1]);
        }
        newPoints[i] = [(1 - t4) * points2[i][0] + t4 * points2[i + 1][0], (1 - t4) * points2[i][1] + t4 * points2[i + 1][1]];
      }
      decasteljauRecurse(newPoints, t4);
    }
  }
  if (points.length) {
    decasteljauRecurse(points, t);
  }
  return {
    left,
    right: right.reverse()
  };
}
function pointsToCommand(points) {
  var command = {};
  if (points.length === 4) {
    command.x2 = points[2][0];
    command.y2 = points[2][1];
  }
  if (points.length >= 3) {
    command.x1 = points[1][0];
    command.y1 = points[1][1];
  }
  command.x = points[points.length - 1][0];
  command.y = points[points.length - 1][1];
  if (points.length === 4) {
    command.type = "C";
  } else if (points.length === 3) {
    command.type = "Q";
  } else {
    command.type = "L";
  }
  return command;
}
function splitCurveAsPoints(points, segmentCount) {
  segmentCount = segmentCount || 2;
  var segments = [];
  var remainingCurve = points;
  var tIncrement = 1 / segmentCount;
  for (var i = 0; i < segmentCount - 1; i++) {
    var tRelative = tIncrement / (1 - tIncrement * i);
    var split = decasteljau(remainingCurve, tRelative);
    segments.push(split.left);
    remainingCurve = split.right;
  }
  segments.push(remainingCurve);
  return segments;
}
function splitCurve(commandStart, commandEnd, segmentCount) {
  var points = [[commandStart.x, commandStart.y]];
  if (commandEnd.x1 != null) {
    points.push([commandEnd.x1, commandEnd.y1]);
  }
  if (commandEnd.x2 != null) {
    points.push([commandEnd.x2, commandEnd.y2]);
  }
  points.push([commandEnd.x, commandEnd.y]);
  return splitCurveAsPoints(points, segmentCount).map(pointsToCommand);
}
var commandTokenRegex = /[MLCSTQAHVZmlcstqahv]|-?[\d.e+-]+/g;
var typeMap = {
  M: ["x", "y"],
  L: ["x", "y"],
  H: ["x"],
  V: ["y"],
  C: ["x1", "y1", "x2", "y2", "x", "y"],
  S: ["x2", "y2", "x", "y"],
  Q: ["x1", "y1", "x", "y"],
  T: ["x", "y"],
  A: ["rx", "ry", "xAxisRotation", "largeArcFlag", "sweepFlag", "x", "y"],
  Z: []
};
Object.keys(typeMap).forEach(function(key) {
  typeMap[key.toLowerCase()] = typeMap[key];
});
function arrayOfLength(length, value2) {
  var array2 = Array(length);
  for (var i = 0; i < length; i++) {
    array2[i] = value2;
  }
  return array2;
}
function commandToString(command) {
  return "".concat(command.type).concat(typeMap[command.type].map(function(p) {
    return command[p];
  }).join(","));
}
function convertToSameType(aCommand, bCommand) {
  var conversionMap = {
    x1: "x",
    y1: "y",
    x2: "x",
    y2: "y"
  };
  var readFromBKeys = ["xAxisRotation", "largeArcFlag", "sweepFlag"];
  if (aCommand.type !== bCommand.type && bCommand.type.toUpperCase() !== "M") {
    var aConverted = {};
    Object.keys(bCommand).forEach(function(bKey) {
      var bValue = bCommand[bKey];
      var aValue = aCommand[bKey];
      if (aValue === void 0) {
        if (readFromBKeys.includes(bKey)) {
          aValue = bValue;
        } else {
          if (aValue === void 0 && conversionMap[bKey]) {
            aValue = aCommand[conversionMap[bKey]];
          }
          if (aValue === void 0) {
            aValue = 0;
          }
        }
      }
      aConverted[bKey] = aValue;
    });
    aConverted.type = bCommand.type;
    aCommand = aConverted;
  }
  return aCommand;
}
function splitSegment(commandStart, commandEnd, segmentCount) {
  var segments = [];
  if (commandEnd.type === "L" || commandEnd.type === "Q" || commandEnd.type === "C") {
    segments = segments.concat(splitCurve(commandStart, commandEnd, segmentCount));
  } else {
    var copyCommand = _extends({}, commandStart);
    if (copyCommand.type === "M") {
      copyCommand.type = "L";
    }
    segments = segments.concat(arrayOfLength(segmentCount - 1).map(function() {
      return copyCommand;
    }));
    segments.push(commandEnd);
  }
  return segments;
}
function extend(commandsToExtend, referenceCommands, excludeSegment) {
  var numSegmentsToExtend = commandsToExtend.length - 1;
  var numReferenceSegments = referenceCommands.length - 1;
  var segmentRatio = numSegmentsToExtend / numReferenceSegments;
  var countPointsPerSegment = arrayOfLength(numReferenceSegments).reduce(function(accum, d, i) {
    var insertIndex = Math.floor(segmentRatio * i);
    if (excludeSegment && insertIndex < commandsToExtend.length - 1 && excludeSegment(commandsToExtend[insertIndex], commandsToExtend[insertIndex + 1])) {
      var addToPriorSegment = segmentRatio * i % 1 < 0.5;
      if (accum[insertIndex]) {
        if (addToPriorSegment) {
          if (insertIndex > 0) {
            insertIndex -= 1;
          } else if (insertIndex < commandsToExtend.length - 1) {
            insertIndex += 1;
          }
        } else if (insertIndex < commandsToExtend.length - 1) {
          insertIndex += 1;
        } else if (insertIndex > 0) {
          insertIndex -= 1;
        }
      }
    }
    accum[insertIndex] = (accum[insertIndex] || 0) + 1;
    return accum;
  }, []);
  var extended = countPointsPerSegment.reduce(function(extended2, segmentCount, i) {
    if (i === commandsToExtend.length - 1) {
      var lastCommandCopies = arrayOfLength(segmentCount, _extends({}, commandsToExtend[commandsToExtend.length - 1]));
      if (lastCommandCopies[0].type === "M") {
        lastCommandCopies.forEach(function(d) {
          d.type = "L";
        });
      }
      return extended2.concat(lastCommandCopies);
    }
    return extended2.concat(splitSegment(commandsToExtend[i], commandsToExtend[i + 1], segmentCount));
  }, []);
  extended.unshift(commandsToExtend[0]);
  return extended;
}
function pathCommandsFromString(d) {
  var tokens = (d || "").match(commandTokenRegex) || [];
  var commands = [];
  var commandArgs;
  var command;
  for (var i = 0; i < tokens.length; ++i) {
    commandArgs = typeMap[tokens[i]];
    if (commandArgs) {
      command = {
        type: tokens[i]
      };
      for (var a = 0; a < commandArgs.length; ++a) {
        command[commandArgs[a]] = +tokens[i + a + 1];
      }
      i += commandArgs.length;
      commands.push(command);
    }
  }
  return commands;
}
function interpolatePathCommands(aCommandsInput, bCommandsInput, interpolateOptions) {
  var aCommands = aCommandsInput == null ? [] : aCommandsInput.slice();
  var bCommands = bCommandsInput == null ? [] : bCommandsInput.slice();
  var _ref = _typeof(interpolateOptions) === "object" ? interpolateOptions : {
    excludeSegment: interpolateOptions,
    snapEndsToInput: true
  }, excludeSegment = _ref.excludeSegment, snapEndsToInput = _ref.snapEndsToInput;
  if (!aCommands.length && !bCommands.length) {
    return function nullInterpolator() {
      return [];
    };
  }
  var addZ = (aCommands.length === 0 || aCommands[aCommands.length - 1].type === "Z") && (bCommands.length === 0 || bCommands[bCommands.length - 1].type === "Z");
  if (aCommands.length > 0 && aCommands[aCommands.length - 1].type === "Z") {
    aCommands.pop();
  }
  if (bCommands.length > 0 && bCommands[bCommands.length - 1].type === "Z") {
    bCommands.pop();
  }
  if (!aCommands.length) {
    aCommands.push(bCommands[0]);
  } else if (!bCommands.length) {
    bCommands.push(aCommands[0]);
  }
  var numPointsToExtend = Math.abs(bCommands.length - aCommands.length);
  if (numPointsToExtend !== 0) {
    if (bCommands.length > aCommands.length) {
      aCommands = extend(aCommands, bCommands, excludeSegment);
    } else if (bCommands.length < aCommands.length) {
      bCommands = extend(bCommands, aCommands, excludeSegment);
    }
  }
  aCommands = aCommands.map(function(aCommand, i) {
    return convertToSameType(aCommand, bCommands[i]);
  });
  var interpolatedCommands = aCommands.map(function(aCommand) {
    return _objectSpread2({}, aCommand);
  });
  if (addZ) {
    interpolatedCommands.push({
      type: "Z"
    });
    aCommands.push({
      type: "Z"
    });
  }
  return function pathCommandInterpolator(t) {
    if (t === 1 && snapEndsToInput) {
      return bCommandsInput == null ? [] : bCommandsInput;
    }
    if (t === 0) {
      return aCommands;
    }
    for (var i = 0; i < interpolatedCommands.length; ++i) {
      var aCommand = aCommands[i];
      var bCommand = bCommands[i];
      var interpolatedCommand = interpolatedCommands[i];
      var _iterator = _createForOfIteratorHelper(typeMap[interpolatedCommand.type]), _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done; ) {
          var arg = _step.value;
          interpolatedCommand[arg] = (1 - t) * aCommand[arg] + t * bCommand[arg];
          if (arg === "largeArcFlag" || arg === "sweepFlag") {
            interpolatedCommand[arg] = Math.round(interpolatedCommand[arg]);
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return interpolatedCommands;
  };
}
function interpolatePath(a, b, interpolateOptions) {
  var aCommands = pathCommandsFromString(a);
  var bCommands = pathCommandsFromString(b);
  var _ref2 = _typeof(interpolateOptions) === "object" ? interpolateOptions : {
    excludeSegment: interpolateOptions,
    snapEndsToInput: true
  }, excludeSegment = _ref2.excludeSegment, snapEndsToInput = _ref2.snapEndsToInput;
  if (!aCommands.length && !bCommands.length) {
    return function nullInterpolator() {
      return "";
    };
  }
  var commandInterpolator = interpolatePathCommands(aCommands, bCommands, {
    excludeSegment,
    snapEndsToInput
  });
  return function pathStringInterpolator(t) {
    if (t === 1 && snapEndsToInput) {
      return b == null ? "" : b;
    }
    var interpolatedCommands = commandInterpolator(t);
    var interpolatedString = "";
    var _iterator2 = _createForOfIteratorHelper(interpolatedCommands), _step2;
    try {
      for (_iterator2.s(); !(_step2 = _iterator2.n()).done; ) {
        var interpolatedCommand = _step2.value;
        interpolatedString += commandToString(interpolatedCommand);
      }
    } catch (err) {
      _iterator2.e(err);
    } finally {
      _iterator2.f();
    }
    return interpolatedString;
  };
}
function resolvePathData(v) {
  return typeof v === "function" ? v() : v;
}
class PathState {
  // Hot-path getter: reads only `pathData` (or invokes the function-getter form).
  // Kept separate from the full-props getter so that the `<path d=...>` template
  // updater does not subscribe to every Path prop on every read — critical for
  // mark-heavy scenes (force-simulation graphs with hundreds of links updating
  // per tick) where pre-fix each tween read re-evaluated all 15+ props.
  #getPathData;
  // Contexts
  chartCtx = getChartContext();
  // Path data tween source — the actual `d` attribute / canvas render input
  #tweenedState;
  get tweenedPathData() {
    return this.#tweenedState.current;
  }
  // Re-key trigger for draw transitions
  drawKey = /* @__PURE__ */ Symbol();
  /**
   * @param getPathData  Hot-path getter — reads only `pathData`. Kept separate from
   *                     `getProps` so the `<path d=...>` updater (and the canvas
   *                     `tweenedPathData` consumer) does not subscribe to every
   *                     Path prop on every tick.
   * @param getProps     Full-props getter — used for one-time / cold-path config
   *                     (motion, draw).
   */
  constructor(getPathData, getProps = () => ({})) {
    this.#getPathData = () => resolvePathData(getPathData());
    const initial = getProps();
    const extractedTween = extractTweenConfig(initial.motion);
    const tweenedOptions = extractedTween ? {
      type: extractedTween.type,
      options: { interpolate: interpolatePath, ...extractedTween.options }
    } : void 0;
    const defaultPathData = (() => {
      if (!tweenedOptions) {
        return "";
      }
      const resolved = resolvePathData(getPathData());
      if (resolved && this.chartCtx.geoState?.projection) return resolved;
      if (resolved) {
        return flattenPathData(resolved, Math.min(this.chartCtx.yScale(0) ?? this.chartCtx.yRange[0], this.chartCtx.yRange[0]));
      }
      return "";
    })();
    this.#tweenedState = createMotion(defaultPathData, this.#getPathData, tweenedOptions);
  }
}
class PathExtrusion {
  #chartCtx = getChartContext();
  #layerIsometric = getLayerIsometric();
  #getProps;
  #getPathData;
  #motionZ;
  #raised = derived(
    /** The shape's top offset and sides (see `extrudePath`), or `null` when it lies flat */
    () => {
      const { z, fill } = this.#getProps();
      if (z == null) return null;
      const m = this.#layerIsometric();
      const lift = this.#chartCtx.isometricLift;
      if (!m || !lift || lift.x === 0 && lift.y === 0) return null;
      return this.#chartCtx.isometric.extrudePath(this.#getPathData(), this.#motionZ.current, lift, m, fill !== "none");
    }
  );
  get raised() {
    return this.#raised();
  }
  set raised($$value) {
    return this.#raised($$value);
  }
  constructor(getPathData, getProps, motion) {
    this.#getPathData = getPathData;
    this.#getProps = getProps;
    const heights = () => {
      const z = this.#getProps().z;
      return Array.isArray(z) ? z : [0, z ?? 0];
    };
    this.#motionZ = createMotion(heights(), heights, motion === void 0 ? void 0 : parseMotionProp(motion));
  }
  /** `transform` raised by the shift, for the top */
  transform(transform) {
    const shift = this.raised?.shift;
    if (!shift) return transform;
    return `translate(${shift.x},${shift.y})${transform ? ` ${transform}` : ""}`;
  }
}
function Path_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const uid = props_id($$renderer2);
    let {
      pathRef = void 0,
      marker,
      markerStart: markerStartProp,
      markerMid: markerMidProp,
      markerEnd: markerEndProp,
      startContent,
      endContent,
      draw,
      motion,
      // Raised by `PathExtruded` (see `Path`), not an SVG attribute
      z: _z,
      // Extracted out of `rest` so the `<path>` element's `{...rest}`
      // spread doesn't re-evaluate on every frame in mark-heavy scenes
      // (force-simulation graphs with hundreds of links updating per tick).
      // - `pathData`: changes every frame
      // - `class`: parents typically pass `clsx(...)` which produces a new
      //   string reference per parent render
      // - styling props: explicit on the <path> element below, no need to
      //   leak them through the spread
      pathData: _pathData,
      class: classProp,
      fill: fillProp,
      fillOpacity: fillOpacityProp,
      stroke: strokeProp,
      strokeOpacity: strokeOpacityProp,
      strokeWidth: strokeWidthProp,
      opacity: opacityProp,
      $$slots,
      $$events,
      ...rest
    } = $$props;
    const c = new PathState(() => _pathData, () => ({ draw, motion }));
    const markerStart = derived(() => markerStartProp ?? marker);
    const markerMid = derived(() => markerMidProp ?? marker);
    const markerEnd = derived(() => markerEndProp ?? marker);
    const markerStartId = derived(() => markerStart() ? createId("marker-start", uid) : "");
    const markerMidId = derived(() => markerMid() ? createId("marker-mid", uid) : "");
    const markerEndId = derived(() => markerEnd() ? createId("marker-end", uid) : "");
    let staticEndPoint = void 0;
    const pathClass = derived(() => clsx$1("lc-path", classProp));
    const endPointDuration = derived(() => {
      if (typeof draw === "object" && draw.duration !== void 0 && typeof draw.duration !== "function") {
        return draw.duration;
      }
      return 800;
    });
    const endPoint = draw && endContent ? createControlledMotion(void 0, {
      type: "tween",
      duration: () => endPointDuration(),
      easing: typeof draw === "object" && draw.easing ? draw.easing : cubicInOut,
      interpolate() {
        return (t) => {
          const totalLength = pathRef?.getTotalLength() ?? 0;
          const point2 = pathRef?.getPointAtLength(totalLength * t);
          return point2;
        };
      }
    }) : null;
    const currentEndPoint = derived(() => endPoint ? endPoint.current : staticEndPoint);
    $$renderer2.push(`<!---->`);
    {
      $$renderer2.push(`<path${attributes(
        {
          ...rest,
          d: c.tweenedPathData,
          fill: fillProp,
          "fill-opacity": fillOpacityProp,
          stroke: strokeProp,
          "stroke-opacity": strokeOpacityProp,
          "stroke-width": strokeWidthProp,
          opacity: opacityProp,
          class: clsx(pathClass()),
          "marker-start": markerStartId() ? `url(#${markerStartId()})` : void 0,
          "marker-mid": markerMidId() ? `url(#${markerMidId()})` : void 0,
          "marker-end": markerEndId() ? `url(#${markerEndId()})` : void 0
        },
        void 0,
        void 0,
        void 0,
        3
      )}></path>`);
      if (markerStart()) {
        $$renderer2.push("<!--[0-->");
        MarkerWrapper($$renderer2, { id: markerStartId(), marker: markerStart() });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      if (markerMid()) {
        $$renderer2.push("<!--[0-->");
        MarkerWrapper($$renderer2, { id: markerMidId(), marker: markerMid() });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      if (markerEnd()) {
        $$renderer2.push("<!--[0-->");
        MarkerWrapper($$renderer2, { id: markerEndId(), marker: markerEnd() });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
      if (endContent && currentEndPoint()) {
        $$renderer2.push("<!--[0-->");
        Group($$renderer2, {
          x: currentEndPoint().x,
          y: currentEndPoint().y,
          class: "lc-path-g-end",
          children: ($$renderer3) => {
            endContent($$renderer3, {
              point: currentEndPoint(),
              value: {
                x: c.chartCtx.xScale?.invert?.(currentEndPoint().x),
                y: c.chartCtx.yScale?.invert?.(currentEndPoint().y)
              }
            });
            $$renderer3.push(`<!---->`);
          },
          $$slots: { default: true }
        });
      } else {
        $$renderer2.push("<!--[-1-->");
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!---->`);
    bind_props($$props, { pathRef });
  });
}
function extractOutsideArc(arcPath) {
  const matches = arcPath.match(/(^.+?)(L|Z)/);
  if (!matches || !matches[1]) return arcPath;
  return matches[1];
}
function normalizeAngle(angle) {
  return (angle % 360 + 360) % 360;
}
function getArcPathMiddle(props) {
  const centerRadius = derived(() => (props.innerRadius() + props.outerRadius()) / 2);
  const cornerAngleOffset = derived(() => {
    if (props.cornerRadius() <= 0 || centerRadius() <= 0) return 0;
    const effectiveCornerRadius = Math.min(props.cornerRadius(), centerRadius());
    return effectiveCornerRadius * 0.5 / centerRadius();
  });
  const effectiveStartAngle = derived(() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset();
    }
    return props.startAngle() + cornerAngleOffset();
  });
  const effectiveEndAngle = derived(() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset();
    }
    return props.endAngle() - cornerAngleOffset();
  });
  const path2 = derived(() => extractOutsideArc(arc().outerRadius(centerRadius()).innerRadius(centerRadius() - 0.5).startAngle(effectiveStartAngle()).endAngle(effectiveEndAngle())() ?? ""));
  return {
    get current() {
      return path2();
    }
  };
}
function getArcPathInner(props) {
  const cornerAngleOffset = derived(() => {
    if (props.cornerRadius() <= 0 || props.innerRadius() <= 0) return 0;
    if (props.cornerRadius() >= props.innerRadius()) return Math.PI / 4;
    return props.cornerRadius() * 0.5 / props.innerRadius();
  });
  const effectiveStartAngle = derived(() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset();
    }
    return props.startAngle() + cornerAngleOffset();
  });
  const effectiveEndAngle = derived(() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset();
    }
    return props.endAngle() - cornerAngleOffset();
  });
  const path2 = derived(() => extractOutsideArc(arc().innerRadius(props.innerRadius()).outerRadius(props.innerRadius() + 0.5).startAngle(effectiveStartAngle()).endAngle(effectiveEndAngle())() ?? ""));
  return {
    get current() {
      return path2();
    }
  };
}
function getArcPathOuter(props) {
  const cornerAngleOffset = derived(() => {
    if (props.cornerRadius() <= 0 || props.outerRadius() <= 0) return 0;
    return props.cornerRadius() * 0.5 / props.outerRadius();
  });
  const effectiveStartAngle = derived(() => {
    if (props.invertCorner()) {
      return props.startAngle() - cornerAngleOffset();
    }
    return props.startAngle() + cornerAngleOffset();
  });
  const effectiveEndAngle = derived(() => {
    if (props.invertCorner()) {
      return props.endAngle() + cornerAngleOffset();
    }
    return props.endAngle() - cornerAngleOffset();
  });
  const path2 = derived(() => extractOutsideArc(arc().innerRadius(props.outerRadius() - 0.5).outerRadius(props.outerRadius()).startAngle(effectiveStartAngle()).endAngle(effectiveEndAngle())() ?? ""));
  return {
    get current() {
      return path2();
    }
  };
}
function pointOnCircle(radius, angle) {
  const adjustedAngle = angle - Math.PI / 2;
  return [
    radius * Math.cos(adjustedAngle),
    radius * Math.sin(adjustedAngle)
  ];
}
function createArcTextProps(props, opts = {}, position) {
  const effectiveStartAngleRadians = derived(() => {
    const start = props.startAngle();
    const end = props.endAngle();
    const offset = opts.startOffset;
    if (offset) {
      try {
        const percentage = parseFloat(offset.slice(0, -1)) / 100;
        if (!isNaN(percentage) && percentage >= 0 && percentage <= 1) {
          const span = end - start;
          return start + span * percentage;
        } else {
          console.warn("Invalid percentage for startOffset:", offset);
        }
      } catch (e) {
        console.warn("Could not parse startOffset percentage:", offset, e);
      }
    }
    return start;
  });
  const effectiveStartDegrees = derived(() => radiansToDegrees(effectiveStartAngleRadians()));
  const normalizedStartDegrees = derived(() => normalizeAngle(effectiveStartDegrees()));
  const startDegrees = derived(() => radiansToDegrees(props.startAngle()));
  const endDegrees = derived(() => radiansToDegrees(props.endAngle()));
  const isClockwise = derived(() => startDegrees() < endDegrees());
  const isTopCw = derived(() => isClockwise() && (normalizedStartDegrees() >= 270 || normalizedStartDegrees() <= 90));
  const isTopCcw = derived(() => !isClockwise() && (normalizedStartDegrees() > 270 || normalizedStartDegrees() <= 90));
  const isBottomCw = derived(() => isClockwise() && normalizedStartDegrees() < 270 && normalizedStartDegrees() >= 90);
  const isBottomCcw = derived(() => !isClockwise() && normalizedStartDegrees() <= 270 && normalizedStartDegrees() > 90);
  const reverseText = derived(() => isTopCcw() || isBottomCw());
  const pathGenProps = {
    ...props,
    startAngle: () => reverseText() ? props.endAngle() : props.startAngle(),
    endAngle: () => reverseText() ? props.startAngle() : props.endAngle(),
    invertCorner: () => isBottomCw() || isBottomCcw()
  };
  const innerPath = getArcPathInner(pathGenProps);
  const middlePath = getArcPathMiddle(pathGenProps);
  const outerPath = getArcPathOuter(pathGenProps);
  const innerDominantBaseline = derived(() => {
    if (isBottomCw() || isBottomCcw()) return "auto";
    if (isTopCw() || isTopCcw()) return "hanging";
    return "auto";
  });
  const outerDominantBaseline = derived(() => {
    if (isBottomCw() || isBottomCcw()) return "hanging";
    return void 0;
  });
  const sharedProps = derived(() => {
    if (opts.startOffset != null) {
      return { startOffset: opts.startOffset, textAnchor: "start" };
    }
    return { startOffset: "50%", textAnchor: "middle" };
  });
  const radialPositionProps = derived(() => {
    if (position !== "outer-radial") return {};
    const midAngle = (props.startAngle() + props.endAngle()) / 2;
    const basePadding = opts.radialOffset ?? opts.outerPadding ?? 23;
    const midAngleDegrees = normalizeAngle(radiansToDegrees(midAngle));
    let textAnchor = "middle";
    let effectivePadding = basePadding;
    const isBottomZone = midAngleDegrees > 45 && midAngleDegrees < 135;
    const isTopZone = midAngleDegrees > 225 && midAngleDegrees < 315;
    const isRightZone = midAngleDegrees <= 45 || midAngleDegrees >= 315;
    const isLeftZone = midAngleDegrees >= 135 && midAngleDegrees <= 225;
    const positionRadius = props.outerRadius() + effectivePadding;
    const [x2, y2] = pointOnCircle(positionRadius, midAngle);
    if (isRightZone) {
      textAnchor = "start";
      if (midAngleDegrees > 350 || midAngleDegrees < 10) textAnchor = "start";
    } else if (isLeftZone) {
      textAnchor = "end";
      if (midAngleDegrees > 170 && midAngleDegrees < 190) textAnchor = "end";
    } else if (isBottomZone) {
      textAnchor = "middle";
    } else if (isTopZone) {
      textAnchor = "middle";
    }
    return { x: x2, y: y2, textAnchor, dominantBaseline: "middle" };
  });
  const current = derived(() => {
    if (position === "inner") {
      return {
        path: innerPath.current,
        ...sharedProps(),
        dominantBaseline: innerDominantBaseline()
      };
    } else if (position === "outer") {
      return {
        path: outerPath.current,
        ...sharedProps(),
        dominantBaseline: outerDominantBaseline()
      };
    } else if (position === "middle") {
      return {
        path: middlePath.current,
        ...sharedProps(),
        dominantBaseline: "middle"
      };
    } else if (position === "centroid") {
      const centroid = props.centroid();
      return {
        x: centroid[0],
        y: centroid[1],
        textAnchor: "middle",
        verticalAnchor: "middle"
      };
    } else {
      return radialPositionProps();
    }
  });
  return {
    get current() {
      return current();
    }
  };
}
function getOuterRadius(outerRadius, chartRadius) {
  if (!outerRadius) return chartRadius;
  if (outerRadius > 1) return outerRadius;
  if (outerRadius > 0) return chartRadius * outerRadius;
  if (outerRadius < 0) return chartRadius + outerRadius;
  return outerRadius;
}
class ArcState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  ctx = getChartContext();
  trackRef;
  #motionEndAngle;
  constructor(getProps) {
    this.#getProps = getProps;
    const initial = getProps();
    this.#motionEndAngle = createMotion(initial.initialValue ?? 0, () => this.#props().value ?? 0, initial.motion);
  }
  get motionEndAngleValue() {
    return this.#motionEndAngle.current;
  }
  #range = derived(() => this.#props().range ?? [0, 360]);
  get range() {
    return this.#range();
  }
  set range($$value) {
    return this.#range($$value);
  }
  #domain = derived(() => this.#props().domain ?? [0, 100]);
  get domain() {
    return this.#domain();
  }
  set domain($$value) {
    return this.#domain($$value);
  }
  #endAngle = derived(() => {
    const props = this.#props();
    return props.endAngle ?? degreesToRadians(this.ctx.config.xRange ? max$1(this.ctx.config.xRange) : max$1(this.range));
  });
  get endAngle() {
    return this.#endAngle();
  }
  set endAngle($$value) {
    return this.#endAngle($$value);
  }
  #scale = derived(() => linear().domain(this.domain).range(this.range));
  get scale() {
    return this.#scale();
  }
  set scale($$value) {
    return this.#scale($$value);
  }
  #chartRadius = derived(() => (Math.min(this.ctx.width, this.ctx.height) ?? 0) / 2);
  get chartRadius() {
    return this.#chartRadius();
  }
  set chartRadius($$value) {
    return this.#chartRadius($$value);
  }
  #outerRadius = derived(() => getOuterRadius(this.#props().outerRadius, this.chartRadius));
  get outerRadius() {
    return this.#outerRadius();
  }
  set outerRadius($$value) {
    return this.#outerRadius($$value);
  }
  #trackOuterRadius = derived(() => {
    const trackOuterRadiusProp = this.#props().trackOuterRadius;
    return trackOuterRadiusProp ? getOuterRadius(trackOuterRadiusProp, this.chartRadius) : this.outerRadius;
  });
  get trackOuterRadius() {
    return this.#trackOuterRadius();
  }
  set trackOuterRadius($$value) {
    return this.#trackOuterRadius($$value);
  }
  #getInnerRadius(innerRadius, outerRadius) {
    if (innerRadius == null) return Math.min(...this.ctx.yRange);
    if (innerRadius > 1) return innerRadius;
    if (innerRadius > 0) return outerRadius * innerRadius;
    if (innerRadius < 0) return outerRadius + innerRadius;
    return innerRadius;
  }
  #innerRadius = derived(() => this.#getInnerRadius(this.#props().innerRadius, this.outerRadius));
  get innerRadius() {
    return this.#innerRadius();
  }
  set innerRadius($$value) {
    return this.#innerRadius($$value);
  }
  #trackInnerRadius = derived(() => {
    const trackInnerRadiusProp = this.#props().trackInnerRadius;
    return trackInnerRadiusProp ? this.#getInnerRadius(trackInnerRadiusProp, this.trackOuterRadius) : this.innerRadius;
  });
  get trackInnerRadius() {
    return this.#trackInnerRadius();
  }
  set trackInnerRadius($$value) {
    return this.#trackInnerRadius($$value);
  }
  #startAngle = derived(() => this.#props().startAngle ?? degreesToRadians(this.range[0]));
  get startAngle() {
    return this.#startAngle();
  }
  set startAngle($$value) {
    return this.#startAngle($$value);
  }
  #trackStartAngle = derived(() => this.#props().trackStartAngle ?? this.#props().startAngle ?? degreesToRadians(this.range[0]));
  get trackStartAngle() {
    return this.#trackStartAngle();
  }
  set trackStartAngle($$value) {
    return this.#trackStartAngle($$value);
  }
  #trackEndAngle = derived(() => this.#props().trackEndAngle ?? this.#props().endAngle ?? degreesToRadians(this.range[1]));
  get trackEndAngle() {
    return this.#trackEndAngle();
  }
  set trackEndAngle($$value) {
    return this.#trackEndAngle($$value);
  }
  #trackCornerRadius = derived(() => this.#props().trackCornerRadius ?? this.#props().cornerRadius ?? 0);
  get trackCornerRadius() {
    return this.#trackCornerRadius();
  }
  set trackCornerRadius($$value) {
    return this.#trackCornerRadius($$value);
  }
  #trackPadAngle = derived(() => this.#props().trackPadAngle ?? this.#props().padAngle ?? 0);
  get trackPadAngle() {
    return this.#trackPadAngle();
  }
  set trackPadAngle($$value) {
    return this.#trackPadAngle($$value);
  }
  #arcEndAngle = derived(() => this.#props().endAngle ?? degreesToRadians(this.scale(this.motionEndAngleValue)));
  get arcEndAngle() {
    return this.#arcEndAngle();
  }
  set arcEndAngle($$value) {
    return this.#arcEndAngle($$value);
  }
  #arc = derived(() => {
    const props = this.#props();
    return arc().innerRadius(this.innerRadius).outerRadius(this.outerRadius).startAngle(this.startAngle).endAngle(this.arcEndAngle).cornerRadius(props.cornerRadius ?? 0).padAngle(props.padAngle ?? 0);
  });
  get arc() {
    return this.#arc();
  }
  set arc($$value) {
    return this.#arc($$value);
  }
  #trackArc = derived(() => arc().innerRadius(this.trackInnerRadius).outerRadius(this.trackOuterRadius).startAngle(this.trackStartAngle).endAngle(this.trackEndAngle).cornerRadius(this.trackCornerRadius).padAngle(this.trackPadAngle));
  get trackArc() {
    return this.#trackArc();
  }
  set trackArc($$value) {
    return this.#trackArc($$value);
  }
  #angle = derived(() => ((this.startAngle ?? 0) + (this.endAngle ?? 0)) / 2);
  get angle() {
    return this.#angle();
  }
  set angle($$value) {
    return this.#angle($$value);
  }
  #xOffset = derived(() => Math.sin(this.angle) * (this.#props().offset ?? 0));
  get xOffset() {
    return this.#xOffset();
  }
  set xOffset($$value) {
    return this.#xOffset($$value);
  }
  #yOffset = derived(() => -Math.cos(this.angle) * (this.#props().offset ?? 0));
  get yOffset() {
    return this.#yOffset();
  }
  set yOffset($$value) {
    return this.#yOffset($$value);
  }
  #trackArcCentroid = derived(() => {
    const centroid = this.trackArc.centroid();
    return [centroid[0] + this.xOffset, centroid[1] + this.yOffset];
  });
  get trackArcCentroid() {
    return this.#trackArcCentroid();
  }
  set trackArcCentroid($$value) {
    return this.#trackArcCentroid($$value);
  }
  #boundingBox = derived(() => this.trackRef ? this.trackRef.getBBox() : {});
  get boundingBox() {
    return this.#boundingBox();
  }
  set boundingBox($$value) {
    return this.#boundingBox($$value);
  }
  getTrackTextProps = (position, opts = {}) => {
    return createArcTextProps(
      {
        startAngle: () => this.trackStartAngle,
        endAngle: () => this.trackEndAngle,
        outerRadius: () => this.trackOuterRadius + (opts.outerPadding ?? 0),
        innerRadius: () => this.trackInnerRadius - (opts.innerPadding ?? 0),
        cornerRadius: () => this.trackCornerRadius,
        centroid: () => this.trackArcCentroid
      },
      opts,
      position
    ).current;
  };
  getArcTextProps = (position, opts = {}) => {
    return createArcTextProps(
      {
        startAngle: () => this.startAngle,
        endAngle: () => this.arcEndAngle,
        outerRadius: () => this.outerRadius + (opts.outerPadding ?? 0),
        innerRadius: () => this.innerRadius - (opts.innerPadding ?? 0),
        cornerRadius: () => this.#props().cornerRadius ?? 0,
        centroid: () => this.trackArcCentroid
      },
      opts,
      position
    ).current;
  };
}
function Arc_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Path: Path2,
      ref: refProp = void 0,
      trackRef: trackRefProp = void 0,
      // Override the `.lc-path` CSS stroke default so arcs don't get a visible outline
      stroke = "none",
      // Arc-specific config — extracted out of `...restProps` so it doesn't
      // leak onto `<Path>`. `motion` in particular would otherwise make Path
      // also tween the path-string on top of the end-angle tween that
      // `ArcState` already drives, producing visibly wrong arcs.
      motion,
      value: value2,
      initialValue,
      domain,
      range: range2,
      startAngle,
      endAngle,
      innerRadius,
      outerRadius,
      cornerRadius,
      padAngle,
      trackStartAngle,
      trackEndAngle,
      trackInnerRadius,
      trackOuterRadius,
      trackCornerRadius,
      trackPadAngle,
      offset,
      // Pointer / tooltip wiring
      data,
      tooltip,
      track = false,
      onpointerenter = () => {
      },
      onpointermove = () => {
      },
      onpointerleave = () => {
      },
      ontouchmove = () => {
      },
      children,
      class: className,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const c = new ArcState(() => ({
      motion,
      value: value2,
      initialValue,
      domain,
      range: range2,
      startAngle,
      endAngle,
      innerRadius,
      outerRadius,
      cornerRadius,
      padAngle,
      trackStartAngle,
      trackEndAngle,
      trackInnerRadius,
      trackOuterRadius,
      trackCornerRadius,
      trackPadAngle,
      offset
    }));
    let ref = void 0;
    const onPointerEnter = (e) => {
      onpointerenter?.(e);
      if (tooltip) c.ctx.tooltip.show(e, data);
    };
    const onPointerMove = (e) => {
      onpointermove?.(e);
      if (tooltip) c.ctx.tooltip.show(e, data);
    };
    const onPointerLeave = (e) => {
      onpointerleave?.(e);
      if (tooltip) c.ctx.tooltip.hide();
    };
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      if (track) {
        $$renderer3.push("<!--[0-->");
        var bind_get = () => c.trackRef;
        var bind_set = (v) => c.trackRef = v;
        if (Path2) {
          $$renderer3.push("<!--[-->");
          Path2($$renderer3, spread_props([
            {
              pathData: c.trackArc(),
              stroke: "none",
              get pathRef() {
                return bind_get();
              },
              set pathRef($$value) {
                bind_set($$value);
              }
            },
            extractLayerProps(track, "lc-arc-track")
          ]));
          $$renderer3.push("<!--]-->");
        } else {
          $$renderer3.push("<!--[!-->");
          $$renderer3.push("<!--]-->");
        }
      } else {
        $$renderer3.push("<!--[-1-->");
      }
      $$renderer3.push(`<!--]--> `);
      if (Path2) {
        $$renderer3.push("<!--[-->");
        Path2($$renderer3, spread_props([
          {
            pathData: c.arc(),
            transform: `translate(${stringify(c.xOffset)}, ${stringify(c.yOffset)})`,
            stroke
          },
          restProps,
          {
            class: clsx$1("lc-arc-line", className),
            onpointerenter: onPointerEnter,
            onpointermove: onPointerMove,
            onpointerleave: onPointerLeave,
            ontouchmove: (e) => {
              ontouchmove?.(e);
              if (tooltip) {
                e.preventDefault();
              }
            },
            get pathRef() {
              return ref;
            },
            set pathRef($$value) {
              ref = $$value;
              $$settled = false;
            }
          }
        ]));
        $$renderer3.push("<!--]-->");
      } else {
        $$renderer3.push("<!--[!-->");
        $$renderer3.push("<!--]-->");
      }
      $$renderer3.push(` `);
      children?.($$renderer3, {
        centroid: c.trackArcCentroid,
        boundingBox: c.boundingBox,
        value: c.motionEndAngleValue,
        startAngle: c.startAngle,
        endAngle: c.arcEndAngle,
        innerRadius: c.innerRadius,
        outerRadius: c.outerRadius,
        getTrackTextProps: c.getTrackTextProps,
        getArcTextProps: c.getArcTextProps
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref: refProp, trackRef: trackRefProp });
  });
}
function Arc_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const ctx = getChartContext();
    Arc_base($$renderer2, spread_props([
      { Path: props.z != null && ctx.isometric?.PathExtruded || Path_svg },
      props
    ]));
  });
}
function Highlight_svg($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Highlight_base($$renderer, spread_props([{ Circle: Circle_svg, Path: Path_svg, Line: Line_svg, Rect: Rect_svg, Arc: Arc_svg }, props]));
}
function Path_canvas($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { pathData, $$slots, $$events, ...rest } = $$props;
    const c = new PathState(() => pathData, () => rest);
    const extrusion = new PathExtrusion(() => c.tweenedPathData ?? "", () => rest, rest.motion);
    function render2(ctx, styleOverrides) {
      const raised = extrusion.raised;
      if (raised) {
        if (raised.sides) {
          renderPathData(ctx, raised.sides, styleOverrides ?? {
            // The shape's colour, but not its outline (see the svg layer)
            styles: {
              fill: rest.fill,
              fillOpacity: rest.fillOpacity,
              opacity: rest.opacity,
              stroke: "none"
            },
            classes: clsx$1("lc-path-side", rest.class)
          });
        }
        if (!styleOverrides) {
          renderExtrudedShades(ctx, raised.shades, typeof rest.opacity === "number" ? rest.opacity : 1);
        }
        ctx.save();
        ctx.translate(raised.shift.x, raised.shift.y);
      }
      renderPathData(ctx, c.tweenedPathData ?? "", styleOverrides ? merge({ styles: { strokeWidth: rest.strokeWidth } }, styleOverrides) : {
        styles: {
          fill: rest.fill,
          fillOpacity: rest.fillOpacity,
          stroke: rest.stroke,
          strokeOpacity: rest.strokeOpacity,
          strokeWidth: rest.strokeWidth,
          opacity: rest.opacity
        },
        classes: clsx$1("lc-path", rest.class),
        style: rest.style
      });
      if (raised) ctx.restore();
    }
    const fillKey = createKey(() => rest.fill);
    const strokeKey = createKey(() => rest.stroke);
    c.chartCtx.registerComponent({
      name: "Path",
      kind: "mark",
      canvasRender: {
        render: render2,
        events: {
          get click() {
            return rest.onclick;
          },
          get pointerenter() {
            return rest.onpointerenter;
          },
          get pointermove() {
            return rest.onpointermove;
          },
          get pointerleave() {
            return rest.onpointerleave;
          },
          get pointerdown() {
            return rest.onpointerdown;
          },
          get pointerover() {
            return rest.onpointerover;
          },
          get pointerout() {
            return rest.onpointerout;
          },
          get touchmove() {
            return rest.ontouchmove;
          }
        },
        deps: () => [
          fillKey.current,
          rest.fillOpacity,
          strokeKey.current,
          rest.strokeOpacity,
          rest.strokeWidth,
          rest.opacity,
          rest.class,
          c.tweenedPathData,
          extrusion.raised,
          rest.style
        ]
      }
    });
  });
}
function Arc_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Arc_base($$renderer, spread_props([{ Path: Path_canvas }, props]));
}
function Highlight_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Highlight_base($$renderer, spread_props([{ Circle: Circle_canvas, Path: Path_canvas, Line: Line_canvas, Rect: Rect_canvas, Arc: Arc_canvas }, props]));
}
function Highlight_html($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  Highlight_base($$renderer, spread_props([{ Circle: Circle_html, Line: Line_html, Rect: Rect_html, Arc: Arc_svg }, props]));
}
function Highlight($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Highlight_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Highlight_canvas($$renderer2, spread_props([props]));
    } else if (layerCtx === "html") {
      $$renderer2.push("<!--[2-->");
      Highlight_html($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function ChartChildren($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  ChartChildren_base($$renderer, spread_props([{ Layer, Axis, Grid, Rule, Highlight, ChartClipPath }, props]));
}
function Chart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref = void 0, context = void 0, $$slots, $$events, ...props } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Chart_base($$renderer3, spread_props([
        { ChartChildren },
        props,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          },
          get context() {
            return context;
          },
          set context($$value) {
            context = $$value;
            $$settled = false;
          }
        }
      ]));
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref, context });
  });
}
function Arc($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      Arc_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      Arc_canvas($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
const Arc$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Arc
}, Symbol.toStringTag, { value: "Module" }));
class ArcLabelState {
  #getProps = () => ({});
  /**
   * Memoized props — the component's props closure allocates a fresh object
   * (it spreads `rest`), so calling it once per derived meant one allocation
   * per derived per update. Read it once here instead.
   */
  #props = derived(() => this.#getProps());
  #layerIsometric = getLayerIsometric();
  #labelHeight = derived(
    /** The label's height: the slice's top, or the floor for a callout on a slice facing the viewer */
    () => {
      const { z, placement } = this.#props();
      if (z == null) return void 0;
      const m = this.#layerIsometric();
      if (!m || placement !== "callout") return z;
      const angle = this.midAngle - Math.PI / 2;
      return m.b * Math.cos(angle) + m.d * Math.sin(angle) > 0 ? 0 : z;
    }
  );
  get labelHeight() {
    return this.#labelHeight();
  }
  set labelHeight($$value) {
    return this.#labelHeight($$value);
  }
  constructor(getProps) {
    this.#getProps = getProps;
  }
  #midAngle = derived(() => {
    const { startAngle, endAngle } = this.#props();
    return startAngle != null && endAngle != null ? (startAngle + endAngle) / 2 : 0;
  });
  get midAngle() {
    return this.#midAngle();
  }
  set midAngle($$value) {
    return this.#midAngle($$value);
  }
  #offsetCentroid = derived(() => {
    const { centroid, offset = 0, startAngle, endAngle } = this.#props();
    if (!centroid) return centroid;
    if (!offset || startAngle == null || endAngle == null) return centroid;
    const angle = this.midAngle - Math.PI / 2;
    return [
      centroid[0] + Math.cos(angle) * offset,
      centroid[1] + Math.sin(angle) * offset
    ];
  });
  get offsetCentroid() {
    return this.#offsetCentroid();
  }
  set offsetCentroid($$value) {
    return this.#offsetCentroid($$value);
  }
  #effectiveOuterPadding = derived(() => {
    const props = this.#props();
    const base = props.outerPadding ?? 0;
    if (props.placement === "outer" || props.placement === "middle") {
      return base + (props.offset ?? 0);
    }
    return base;
  });
  get effectiveOuterPadding() {
    return this.#effectiveOuterPadding();
  }
  set effectiveOuterPadding($$value) {
    return this.#effectiveOuterPadding($$value);
  }
  #effectiveInnerPadding = derived(() => {
    const props = this.#props();
    if (props.placement === "inner" || props.placement === "middle") return props.offset ?? 0;
    return 0;
  });
  get effectiveInnerPadding() {
    return this.#effectiveInnerPadding();
  }
  set effectiveInnerPadding($$value) {
    return this.#effectiveInnerPadding($$value);
  }
  #effectiveCalloutLineLength = derived(() => (this.#props().calloutLineLength ?? 16) + (this.#props().offset ?? 0));
  get effectiveCalloutLineLength() {
    return this.#effectiveCalloutLineLength();
  }
  set effectiveCalloutLineLength($$value) {
    return this.#effectiveCalloutLineLength($$value);
  }
  #centroidRotation = derived(() => {
    const { startAngle, endAngle, placement } = this.#props();
    if (startAngle == null || endAngle == null) return 0;
    let deg = radiansToDegrees(this.midAngle);
    if (placement === "centroid-radial") {
      deg = deg - 90;
    } else if (placement !== "centroid-rotated") {
      return 0;
    }
    deg = (deg + 180) % 360 - 180;
    if (deg > 90) deg -= 180;
    else if (deg < -90) deg += 180;
    return deg;
  });
  get centroidRotation() {
    return this.#centroidRotation();
  }
  set centroidRotation($$value) {
    return this.#centroidRotation($$value);
  }
  #calloutGeometry = derived(() => {
    const {
      placement,
      startAngle,
      endAngle,
      outerRadius,
      calloutLabelOffset = 12,
      calloutPadding = 4
    } = this.#props();
    if (placement !== "callout" || startAngle == null || endAngle == null || outerRadius == null) {
      return null;
    }
    const angle = this.midAngle - Math.PI / 2;
    const cos2 = Math.cos(angle);
    const sin2 = Math.sin(angle);
    const x0 = cos2 * outerRadius;
    const y0 = sin2 * outerRadius;
    const bendRadius = outerRadius + this.effectiveCalloutLineLength;
    const x1 = cos2 * bendRadius;
    const y1 = sin2 * bendRadius;
    const m = this.#layerIsometric();
    const det = m ? m.a * m.d - m.b * m.c : 1;
    const level = m && det ? { x: m.d / det, y: -m.b / det } : { x: 1, y: 0 };
    const onRightSide = m ? m.a * cos2 + m.c * sin2 >= 0 : cos2 >= 0;
    const side = onRightSide ? 1 : -1;
    const x2 = x1 + level.x * calloutLabelOffset * side;
    const y2 = y1 + level.y * calloutLabelOffset * side;
    return {
      pathData: `M${x0},${y0}L${x1},${y1}L${x2},${y2}`,
      labelX: x2 + level.x * calloutPadding * side,
      labelY: y2 + level.y * calloutPadding * side,
      textAnchor: onRightSide ? "start" : "end"
    };
  });
  get calloutGeometry() {
    return this.#calloutGeometry();
  }
  set calloutGeometry($$value) {
    return this.#calloutGeometry($$value);
  }
  #arcTextProps = derived(() => {
    const props = this.#props();
    const {
      placement = "centroid",
      startOffset,
      outerPadding,
      getArcTextProps
    } = props;
    if (placement === "centroid") {
      if (this.offsetCentroid) {
        return {
          x: this.offsetCentroid[0],
          y: this.offsetCentroid[1],
          textAnchor: "middle",
          verticalAnchor: "middle"
        };
      }
      return getArcTextProps?.("centroid", { startOffset, outerPadding }) ?? {};
    }
    if (placement === "centroid-rotated" || placement === "centroid-radial") {
      if (this.offsetCentroid) {
        return {
          x: this.offsetCentroid[0],
          y: this.offsetCentroid[1],
          textAnchor: "middle",
          verticalAnchor: "middle",
          rotate: this.centroidRotation
        };
      }
      return getArcTextProps?.("centroid", { startOffset, outerPadding }) ?? {};
    }
    if (placement === "callout") {
      const g = this.calloutGeometry;
      if (g) {
        return {
          x: g.labelX,
          y: g.labelY,
          textAnchor: g.textAnchor,
          verticalAnchor: "middle"
        };
      }
      return {};
    }
    return getArcTextProps?.(placement, {
      startOffset,
      outerPadding: this.effectiveOuterPadding,
      innerPadding: this.effectiveInnerPadding
    }) ?? {};
  });
  get arcTextProps() {
    return this.#arcTextProps();
  }
  set arcTextProps($$value) {
    return this.#arcTextProps($$value);
  }
}
function ArcLabel_base($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      Path: Path2,
      Text,
      getArcTextProps,
      centroid,
      startAngle,
      endAngle,
      innerRadius,
      outerRadius,
      placement = "centroid",
      startOffset,
      outerPadding,
      calloutLineLength = 16,
      calloutLabelOffset = 12,
      calloutPadding = 4,
      line: line2,
      offset = 0,
      z,
      $$slots,
      $$events,
      ...restProps
    } = $$props;
    const c = new ArcLabelState(() => ({
      getArcTextProps,
      centroid,
      startAngle,
      endAngle,
      innerRadius,
      outerRadius,
      placement,
      startOffset,
      outerPadding,
      calloutLineLength,
      calloutLabelOffset,
      calloutPadding,
      line: line2,
      offset,
      z
    }));
    if (placement === "callout" && c.calloutGeometry) {
      $$renderer2.push("<!--[0-->");
      if (Path2) {
        $$renderer2.push("<!--[-->");
        Path2($$renderer2, spread_props([
          { pathData: c.calloutGeometry.pathData },
          line2,
          {
            z: c.labelHeight != null ? [c.labelHeight, c.labelHeight] : line2?.z
          }
        ]));
        $$renderer2.push("<!--]-->");
      } else {
        $$renderer2.push("<!--[!-->");
        $$renderer2.push("<!--]-->");
      }
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> `);
    if (Text) {
      $$renderer2.push("<!--[-->");
      Text($$renderer2, spread_props([c.arcTextProps, restProps, { z: c.labelHeight }]));
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
  });
}
function ArcLabel_svg($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { $$slots, $$events, ...props } = $$props;
    const ctx = getChartContext();
    ArcLabel_base($$renderer2, spread_props([
      {
        Path: props.z != null && ctx.isometric?.PathExtruded || Path_svg,
        Text: Text_svg
      },
      props
    ]));
  });
}
function ArcLabel_canvas($$renderer, $$props) {
  let { $$slots, $$events, ...props } = $$props;
  ArcLabel_base($$renderer, spread_props([{ Path: Path_canvas, Text: Text_canvas }, props]));
}
function ArcLabel($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const layerCtx = getLayerContext();
    let { $$slots, $$events, ...props } = $$props;
    if (layerCtx === "svg") {
      $$renderer2.push("<!--[0-->");
      ArcLabel_svg($$renderer2, spread_props([props]));
    } else if (layerCtx === "canvas") {
      $$renderer2.push("<!--[1-->");
      ArcLabel_canvas($$renderer2, spread_props([props]));
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function ArcChart($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { ref = void 0, context = void 0, $$slots, $$events, ...props } = $$props;
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      ArcChart_base($$renderer3, spread_props([
        { Chart, Arc, ArcLabel, Group },
        props,
        {
          get ref() {
            return ref;
          },
          set ref($$value) {
            ref = $$value;
            $$settled = false;
          },
          get context() {
            return context;
          },
          set context($$value) {
            context = $$value;
            $$settled = false;
          }
        }
      ]));
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
    bind_props($$props, { ref, context });
  });
}
function ActivityChart($$renderer, $$props) {
  let {
    steps = 0,
    maxSteps = 1e4,
    calories = 0,
    maxCalories = 500,
    distance = 0,
    maxDistance = 8
  } = $$props;
  const stats = derived(() => [
    {
      Icon: Footprints,
      label: "Pas",
      value: steps,
      max: maxSteps,
      color: "#ef4444"
    },
    {
      Icon: Flame,
      label: "Calories",
      value: calories,
      max: maxCalories,
      unit: "kcal",
      color: "#a3e635"
    },
    {
      Icon: Map_pin,
      label: "Distance",
      value: distance,
      max: maxDistance,
      unit: "km",
      color: "#22d3ee"
    }
  ]);
  const rings = [
    { key: "steps", value: 400, maxValue: 1e3, color: "#ef4444" },
    { key: "calories", value: 20, maxValue: 30, color: "#a3e635" },
    { key: "distance", value: 10, maxValue: 12, color: "#22d3ee" }
  ];
  $$renderer.push(`<section>`);
  ArcChart($$renderer, {
    key: "key",
    value: "value",
    series: rings.map((d) => {
      return { key: d.key, data: [d], maxValue: d.maxValue, color: d.color };
    }),
    outerRadius: -25,
    innerRadius: -20,
    cornerRadius: 10,
    labels: {
      placement: "middle",
      startOffset: "0%",
      value: "key",
      class: "fill-black pointer-events-none text-xs"
    },
    height: 180,
    class: "w-full mb-6"
  });
  $$renderer.push(`<!----> <div class="w-full flex items-center justify-center gap-6"><!--[-->`);
  const each_array = ensure_array_like(stats());
  for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
    let stat = each_array[$$index];
    $$renderer.push(`<div class="badge badge-md rounded-xl flex items-center gap-1 text-white border"${attr_style(`background-color: ${stringify(stat.color)}`)}${attr("aria-label", `${stat.label}: ${stat.value} / ${stat.max}${stat.unit ?? ""}`)}>`);
    if (stat.Icon) {
      $$renderer.push("<!--[-->");
      stat.Icon($$renderer, { class: "size-4 sm:size-5 text-white" });
      $$renderer.push("<!--]-->");
    } else {
      $$renderer.push("<!--[!-->");
      $$renderer.push("<!--]-->");
    }
    $$renderer.push(` <div class="text-base font-semibold text-white">${escape_html(stat.value.toLocaleString())}</div> <div class="text-[10px] text-white/80">${escape_html(stat.max.toLocaleString())}${escape_html(stat.unit ? ` ${stat.unit}` : "")}</div></div>`);
  }
  $$renderer.push(`<!--]--></div></section>`);
}
function Modal($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let {
      open = false,
      title = "",
      children,
      class: className = ""
    } = $$props;
    if (open) {
      $$renderer2.push(`<!--[0--><div class="fixed inset-0 z-50 flex items-center justify-center px-4" role="dialog" aria-modal="true" tabindex="-1"${attr("aria-labelledby", title ? "modal-title" : void 0)}><button type="button" tabindex="-1" class="absolute inset-0 h-full w-full cursor-default bg-base-100/25 backdrop-blur-sm transition-opacity duration-200" aria-label="Fermer la fenêtre"></button> <div${attr_class(``)}>`);
      Container($$renderer2, {
        class: `relative w-full max-w-lg max-h-[90vh] overflow-hidden glass rounded-2xl shadow-2xl ${stringify(className)}`,
        reveal: true,
        children: ($$renderer3) => {
          if (title) {
            $$renderer3.push(`<!--[0--><header class="flex items-center justify-between px-6 py-4 border-b border-base-200"><h2 id="modal-title" class="text-lg font-semibold text-base-content">${escape_html(title)}</h2> <button type="button" class="btn btn-ghost btn-circle btn-sm text-base-content/60 hover:text-base-content" aria-label="Fermer"><svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg></button></header>`);
          } else {
            $$renderer3.push("<!--[-1-->");
          }
          $$renderer3.push(`<!--]--> <div class="px-6 py-4 overflow-y-auto overscroll-contain touch-pan-y max-h-[calc(90vh-60px)]">`);
          children($$renderer3);
          $$renderer3.push(`<!----></div>`);
        }
      });
      $$renderer2.push(`<!----></div></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]-->`);
  });
}
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    const daily = (/* @__PURE__ */ new Date()).toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" });
    const rows = [
      {
        Icon: Droplet,
        label: "Glycémie",
        note: "Dernier relevé",
        chip: "bg-primary/15 text-primary"
      },
      {
        Icon: Pill,
        label: "Metformine",
        note: "Continue — appui",
        chip: "bg-success/15 text-success"
      },
      {
        Icon: Syringe,
        label: "Insuline",
        note: "Intervalle",
        chip: "bg-secondary/15 text-secondary"
      },
      {
        Icon: Calendar_days,
        label: "Consultation",
        note: "Dr House · jeudi 10:15",
        chip: "bg-info/15 text-info"
      },
      {
        Icon: Heart_pulse,
        label: "Tension",
        note: "La valeur d'hier",
        chip: "bg-error/15 text-error"
      },
      {
        Icon: Activity,
        label: "Activité",
        note: "6 842 pas aujourd'hui",
        chip: "bg-accent/15 text-accent"
      },
      {
        Icon: Scale,
        label: "Poids",
        note: "72,4 kg",
        chip: "bg-base-content/10 text-base-content/60"
      },
      {
        Icon: Bed_double,
        label: "Sommeil",
        note: "7 h 20",
        chip: "bg-info/15 text-info"
      },
      {
        Icon: Glass_water,
        label: "Hydratation",
        note: "thank",
        chip: "bg-info/15 text-info"
      }
    ];
    let showModal = false;
    let showBottomSheet = false;
    function closeBottomSheet() {
      showBottomSheet = false;
    }
    let showBlurredPage = false;
    function closeBlurredPage() {
      showBlurredPage = false;
    }
    Page($$renderer2, {
      title: "Accueil",
      maxWidth: "md",
      padding: "none",
      bottomNav: true,
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="space-y-1 py-6"><h1 class="text-2xl font-bold tracking-tight">Bonjour</h1> <p class="text-sm text-base-content/60">Votre journée, ${escape_html(daily)}</p></div> `);
        Container($$renderer3, {
          class: "px-2",
          reveal: true,
          delay: 100,
          children: ($$renderer4) => {
            ActivityChart($$renderer4, {
              steps: 6842,
              maxSteps: 1e4,
              calories: 327,
              maxCalories: 500,
              distance: 5.2,
              maxDistance: 8
            });
          }
        });
        $$renderer3.push(`<!----> `);
        Container($$renderer3, {
          class: "p-6 mt-6",
          reveal: true,
          delay: 200,
          children: ($$renderer4) => {
            $$renderer4.push(`<h3 class="text-lg font-semibold text-base-content mb-4">Test des composants</h3> <div class="space-y-3"><button class="btn btn-primary w-full justify-start gap-3">`);
            Layout_dashboard($$renderer4, { class: "w-5 h-5" });
            $$renderer4.push(`<!----> <span>Ouvrir la Modal (avec flou arrière-plan)</span></button> <button class="btn btn-secondary w-full justify-start gap-3">`);
            Square($$renderer4, { class: "w-5 h-5" });
            $$renderer4.push(`<!----> <span>Ouvrir le Bottom Sheet (draggable)</span></button> <button class="btn btn-accent w-full justify-start gap-3">`);
            Layout_dashboard($$renderer4, { class: "w-5 h-5" });
            $$renderer4.push(`<!----> <span>Ouvrir la BlurredPage (plein écran)</span></button></div>`);
          }
        });
        $$renderer3.push(`<!----> <div class="space-y-3 mt-6"><!--[-->`);
        const each_array = ensure_array_like(rows);
        for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
          let row = each_array[$$index];
          Container($$renderer3, {
            class: "p-4 flex items-center gap-4",
            reveal: true,
            delay: 300,
            children: ($$renderer4) => {
              $$renderer4.push(`<div${attr_class(`rounded-xl p-3 ${stringify(row.chip)}`)}>`);
              if (row.Icon) {
                $$renderer4.push("<!--[-->");
                row.Icon($$renderer4, { class: "w-5 h-5" });
                $$renderer4.push("<!--]-->");
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push("<!--]-->");
              }
              $$renderer4.push(`</div> <div class="flex-1 min-w-0"><p class="font-medium text-base-content truncate">${escape_html(row.label)}</p> <p class="text-sm text-base-content/60 truncate">${escape_html(row.note)}</p></div> `);
              Chevron_right($$renderer4, { class: "w-5 h-5 text-base-content/30 shrink-0" });
              $$renderer4.push(`<!---->`);
            }
          });
        }
        $$renderer3.push(`<!--]--></div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    Modal($$renderer2, {
      open: showModal,
      title: "Modal",
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="space-y-4"><p class="text-base-content/80">Ceci est une modal avec flou arrière-plan.</p> <button class="btn btn-primary w-full">Fermer</button></div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    SheetY($$renderer2, {
      open: showBottomSheet,
      title: "Bottom Sheet",
      onClose: closeBottomSheet,
      children: ($$renderer3) => {
        $$renderer3.push(`<div class="space-y-4"><p class="text-base-content/80">Ceci est un panneau déroulant depuis le bas (Bottom Sheet).
				Vous pouvez le faire glisser vers le haut pour l'agrandir ou vers le bas pour le fermer.</p> <div class="grid grid-cols-2 gap-3"><button class="btn btn-outline btn-sm">Option 1</button> <button class="btn btn-outline btn-sm">Option 2</button> <button class="btn btn-outline btn-sm">Option 3</button> <button class="btn btn-outline btn-sm">Option 4</button></div> <div class="pt-4 border-t border-base-200"><button class="btn btn-primary w-full">Fermer</button></div></div>`);
      }
    });
    $$renderer2.push(`<!----> `);
    {
      let header = function($$renderer3) {
        $$renderer3.push(`<h2 class="text-xl font-semibold">Shide Sheet</h2>`);
      };
      SheetX($$renderer2, {
        open: showBlurredPage,
        onClose: closeBlurredPage,
        header,
        children: ($$renderer3) => {
          $$renderer3.push(`<div class="space-y-4 p-6"><p class="text-base-content/80">Ceci est une page complète avec flou arrière-plan. Elle prend tout l'espace disponible.</p> <div class="space-y-3"><button class="btn btn-primary w-full">Action principale</button> <button class="btn btn-outline w-full">Action secondaire</button> <button class="btn btn-ghost w-full text-error">Action destructive</button></div> <div class="pt-4 border-t border-base-200"><button class="btn btn-primary w-full">Fermer la page</button></div></div>`);
        }
      });
    }
    $$renderer2.push(`<!---->`);
  });
}
export {
  lineRadial_default as $,
  Circle_canvas as A,
  Circle_html as B,
  ClipPath_svg as C,
  extractLayerProps as D,
  asAny as E,
  getComputedStyles as F,
  Group_svg as G,
  parsePercent as H,
  createLinearGradient as I,
  setBoxPaint as J,
  createPattern as K,
  Line_svg as L,
  Rect_canvas as M,
  Rect_html as N,
  createDimensionGetter as O,
  Path_svg as P,
  format$1 as Q,
  Rect_svg as R,
  getTextRect as S,
  Text_svg as T,
  occlude as U,
  getMarkData as V,
  getTextStyle as W,
  Group_html as X,
  stepBefore as Y,
  stepAfter as Z,
  step as _,
  ClipPath_canvas as a,
  linkRadial as a0,
  line as a1,
  extractTweenConfig as a2,
  createMotion as a3,
  interpolatePath as a4,
  resolveDataProp as a5,
  bumpX as a6,
  bumpY as a7,
  markLift as a8,
  resolveMaybeFn as a9,
  quantize as aa,
  value as ab,
  round as ac,
  range$1 as ad,
  quantile as ae,
  linear as af,
  band as ag,
  min$1 as ah,
  Tooltip as ai,
  TooltipItem as aj,
  TooltipList as ak,
  isSinglePointMode as al,
  chartDataArray as am,
  isEqualValue as an,
  createPathMotionMap as ao,
  colorPropGroupKey as ap,
  group as aq,
  resolveStyleProp as ar,
  resolveColorProp as as,
  resolveInsets as at,
  greatestAbs as au,
  Arc_svg as av,
  Arc_canvas as aw,
  Adder as ax,
  merge$1 as ay,
  _page as az,
  getGeoContext as b,
  createId as c,
  Path_canvas as d,
  extent as e,
  getLayerContext as f,
  getChartContext as g,
  getFacetPanel as h,
  getLayerIsometric as i,
  invertMatrix as j,
  pointRadial as k,
  linearClosed as l,
  max$1 as m,
  applyMatrix as n,
  accessor as o,
  path as p,
  greatest as q,
  Group_canvas as r,
  sum as s,
  Text_canvas as t,
  Line_canvas as u,
  Text_html as v,
  Line_html as w,
  getPixelValue as x,
  isScaleBand as y,
  Circle_svg as z
};
