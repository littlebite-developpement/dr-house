import { s as sanitize_props, a as spread_props, b as slot, c as attr, f as escape_html, d as attr_class, g as derived, e as ensure_array_like } from "../../../chunks/root.js";
import { R as RoutineBanner, H as Hello } from "../../../chunks/Hello.js";
import { I as Icon } from "../../../chunks/Icon.js";
import { P as Plus } from "../../../chunks/plus.js";
import { P as Page, S as SheetX } from "../../../chunks/Page.js";
import "@sveltejs/kit/internal";
import "../../../chunks/exports.js";
import "../../../chunks/utils.js";
import "@sveltejs/kit/internal/server";
import "../../../chunks/state.svelte.js";
import { G as Glass_water, P as Pill } from "../../../chunks/pill.js";
function Apple($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    ["path", { "d": "M12 6.528V3a1 1 0 0 1 1-1h0" }],
    [
      "path",
      {
        "d": "M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "apple" },
    $$sanitized_props,
    {
      /**
       * @component @name Apple
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgNi41MjhWM2ExIDEgMCAwIDEgMS0xaDAiIC8+CiAgPHBhdGggZD0iTTE4LjIzNyAyMUExNSAxNSAwIDAgMCAyMiAxMWE2IDYgMCAwIDAtMTAtNC40NzJBNiA2IDAgMCAwIDIgMTFhMTUuMSAxNS4xIDAgMCAwIDMuNzYzIDEwIDMgMyAwIDAgMCAzLjY0OC42NDggNS41IDUuNSAwIDAgMSA1LjE3OCAwQTMgMyAwIDAgMCAxOC4yMzcgMjEiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/apple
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
function Circle($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [["circle", { "cx": "12", "cy": "12", "r": "10" }]];
  Icon($$renderer, spread_props([
    { name: "circle" },
    $$sanitized_props,
    {
      /**
       * @component @name Circle
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8Y2lyY2xlIGN4PSIxMiIgY3k9IjEyIiByPSIxMCIgLz4KPC9zdmc+Cg==) - https://lucide.dev/icons/circle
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
function Dumbbell($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"
      }
    ],
    ["path", { "d": "m2.5 21.5 1.4-1.4" }],
    ["path", { "d": "m20.1 3.9 1.4-1.4" }],
    [
      "path",
      {
        "d": "M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"
      }
    ],
    ["path", { "d": "m9.6 14.4 4.8-4.8" }]
  ];
  Icon($$renderer, spread_props([
    { name: "dumbbell" },
    $$sanitized_props,
    {
      /**
       * @component @name Dumbbell
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTcuNTk2IDEyLjc2OGEyIDIgMCAxIDAgMi44MjktMi44MjlsLTEuNzY4LTEuNzY3YTIgMiAwIDAgMCAyLjgyOC0yLjgyOWwtMi44MjgtMi44MjhhMiAyIDAgMCAwLTIuODI5IDIuODI4bC0xLjc2Ny0xLjc2OGEyIDIgMCAxIDAtMi44MjkgMi44Mjl6IiAvPgogIDxwYXRoIGQ9Im0yLjUgMjEuNSAxLjQtMS40IiAvPgogIDxwYXRoIGQ9Im0yMC4xIDMuOSAxLjQtMS40IiAvPgogIDxwYXRoIGQ9Ik01LjM0MyAyMS40ODVhMiAyIDAgMSAwIDIuODI5LTIuODI4bDEuNzY3IDEuNzY4YTIgMiAwIDEgMCAyLjgyOS0yLjgyOWwtNi4zNjQtNi4zNjRhMiAyIDAgMSAwLTIuODI5IDIuODI5bDEuNzY4IDEuNzY3YTIgMiAwIDAgMC0yLjgyOCAyLjgyOXoiIC8+CiAgPHBhdGggZD0ibTkuNiAxNC40IDQuOC00LjgiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/dumbbell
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
function Notebook_pen($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"
      }
    ],
    ["path", { "d": "M2 6h4" }],
    ["path", { "d": "M2 10h4" }],
    ["path", { "d": "M2 14h4" }],
    ["path", { "d": "M2 18h4" }],
    [
      "path",
      {
        "d": "M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"
      }
    ]
  ];
  Icon($$renderer, spread_props([
    { name: "notebook-pen" },
    $$sanitized_props,
    {
      /**
       * @component @name NotebookPen
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTMuNCAySDZhMiAyIDAgMCAwLTIgMnYxNmEyIDIgMCAwIDAgMiAyaDEyYTIgMiAwIDAgMCAyLTJ2LTcuNCIgLz4KICA8cGF0aCBkPSJNMiA2aDQiIC8+CiAgPHBhdGggZD0iTTIgMTBoNCIgLz4KICA8cGF0aCBkPSJNMiAxNGg0IiAvPgogIDxwYXRoIGQ9Ik0yIDE4aDQiIC8+CiAgPHBhdGggZD0iTTIxLjM3OCA1LjYyNmExIDEgMCAxIDAtMy4wMDQtMy4wMDRsLTUuMDEgNS4wMTJhMiAyIDAgMCAwLS41MDYuODU0bC0uODM3IDIuODdhLjUuNSAwIDAgMCAuNjIuNjJsMi44Ny0uODM3YTIgMiAwIDAgMCAuODU0LS41MDZ6IiAvPgo8L3N2Zz4K) - https://lucide.dev/icons/notebook-pen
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
function QuickAction($$renderer, $$props) {
  let { label, Icon: Icon2 } = $$props;
  $$renderer.push(`<button type="button" class="flex flex-col items-center gap-2.5 transition active:scale-95 cursor-pointer hover:shadow-md hover:-translate-y-1 svelte-29e8tt"${attr("aria-label", label)}><span class="grid size-18 place-items-center rounded-full bg-base-content/15 text-base-content/70">`);
  if (Icon2) {
    $$renderer.push("<!--[-->");
    Icon2($$renderer, { size: 26, strokeWidth: 1.75 });
    $$renderer.push("<!--]-->");
  } else {
    $$renderer.push("<!--[!-->");
    $$renderer.push("<!--]-->");
  }
  $$renderer.push(`</span> <span class="text-[15px] leading-none text-primary">${escape_html(label)}</span></button>`);
}
function TaskItem($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { task, onclick } = $$props;
    const Icon2 = derived(() => task.Icon ?? Circle);
    $$renderer2.push(`<div class="flex items-center gap-3 cursor-pointer hover:shadow-sm hover:-translate-y-0.5 transition-shadow duration-200" role="button" tabindex="0"><span class="grid size-12 shrink-0 place-items-center rounded-lg bg-base-content/15 text-base-content/70">`);
    if (Icon2()) {
      $$renderer2.push("<!--[-->");
      Icon2()($$renderer2, { size: 20, strokeWidth: 1.75 });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
    $$renderer2.push(`</span> <div class="min-w-0"><p${attr_class(`truncate text-sm font-medium ${task.done ? "text-base-content/40 line-through" : ""}`)}>${escape_html(task.title)}</p> `);
    if (task.subtitle) {
      $$renderer2.push(`<!--[0--><p class="truncate text-xs text-base-content/55">${escape_html(task.subtitle)}</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div>`);
  });
}
function TasksSection($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { tasks, onSelectTask } = $$props;
    const left = derived(() => tasks.filter((_, i) => i % 2 === 0));
    const right = derived(() => tasks.filter((_, i) => i % 2 === 1));
    $$renderer2.push(`<section class="flex flex-1 flex-col pt-2"><header class="flex items-center justify-between pb-4"><h2 class="text-xl font-semibold text-primary">Tâches</h2> <button type="button" class="flex items-center gap-1 rounded-full bg-primary/20 px-3.5 py-1.5 text-sm font-medium text-primary transition active:scale-95 cursor-pointer hover:shadow-md hover:-translate-y-0.5">`);
    Plus($$renderer2, { size: 14, strokeWidth: 2.5 });
    $$renderer2.push(`<!----> Task</button></header> <div class="grid flex-1 grid-cols-2"><div class="space-y-3 pr-3"><!--[-->`);
    const each_array = ensure_array_like(left());
    for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
      let task = each_array[$$index];
      TaskItem($$renderer2, { task, onclick: () => onSelectTask?.(task) });
    }
    $$renderer2.push(`<!--]--></div> <div class="space-y-3 border-l border-base-content/15 pl-3"><!--[-->`);
    const each_array_1 = ensure_array_like(right());
    for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
      let task = each_array_1[$$index_1];
      TaskItem($$renderer2, { task, onclick: () => onSelectTask?.(task) });
    }
    $$renderer2.push(`<!--]--></div></div></section>`);
  });
}
function TaskDetails($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let { task } = $$props;
    const Icon2 = derived(() => task.Icon ?? Circle);
    const done = derived(() => task.done ?? false);
    $$renderer2.push(`<div class="flex flex-col gap-6"><div class="flex flex-col items-center gap-4 py-4 text-center"><span class="grid size-16 place-items-center rounded-2xl bg-base-content/15 text-base-content/70">`);
    if (Icon2()) {
      $$renderer2.push("<!--[-->");
      Icon2()($$renderer2, { size: 30, strokeWidth: 1.75 });
      $$renderer2.push("<!--]-->");
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push("<!--]-->");
    }
    $$renderer2.push(`</span> <div><h2 class="text-xl font-semibold text-base-content">${escape_html(task.title)}</h2> `);
    if (task.subtitle) {
      $$renderer2.push(`<!--[0--><p class="text-sm text-base-content/60">${escape_html(task.subtitle)}</p>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div> <span${attr_class(`badge ${done() ? "badge-success" : "badge-ghost"} text-sm text-base-content/70`)}>${escape_html(done() ? "Terminée" : "En cours")}</span></div> <div class="pt-4 border-t border-base-200"><button type="button" class="btn btn-primary w-full">${escape_html(done() ? "Rouvrir la tâche" : "Marquer la tâche comme faite")}</button></div></div>`);
  });
}
const routineTasks = [
  { id: "t1", title: "Marche 30 min", subtitle: "Sport · 18:00", Icon: Dumbbell },
  { id: "t2", title: "Boire 1,5 L", subtitle: "Hydratation · toute la journée", Icon: Glass_water },
  { id: "t3", title: "Metformine", subtitle: "Traitement · 08:00", Icon: Pill },
  { id: "t4", title: "Petit-déjeuner équilibré", subtitle: "Nutrition · 07:30", Icon: Apple }
];
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let slide = 0;
    let tasks = routineTasks.map((task) => ({ ...task }));
    let sheetFlagx = false;
    let activeKeyx = null;
    function closeSheetX() {
      sheetFlagx = false;
      activeKeyx = null;
    }
    let taskSheetOpen = false;
    let selectedTask = null;
    function openTaskSheet(task) {
      selectedTask = task;
      taskSheetOpen = true;
    }
    function closeTaskSheet() {
      taskSheetOpen = false;
      selectedTask = null;
    }
    const actions = [
      {
        key: "sport",
        label: "Sport",
        Icon: Dumbbell,
        component: Hello
      },
      {
        key: "nutrition",
        label: "Nourriture",
        Icon: Apple,
        component: Hello
      },
      {
        key: "routine",
        label: "Routine",
        Icon: Notebook_pen,
        component: Hello
      }
    ];
    let $$settled = true;
    let $$inner_renderer;
    function $$render_inner($$renderer3) {
      Page($$renderer3, {
        title: "Patient",
        maxWidth: "md",
        padding: "md",
        bottomNav: true,
        fullHeight: true,
        class: "pt-3",
        children: ($$renderer4) => {
          RoutineBanner($$renderer4, {
            get index() {
              return slide;
            },
            set index($$value) {
              slide = $$value;
              $$settled = false;
            }
          });
          $$renderer4.push(`<!----> <div class="flex items-start justify-between px-2 py-6"><!--[-->`);
          const each_array = ensure_array_like(actions);
          for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
            let { key, label, Icon: Icon2 } = each_array[$$index];
            QuickAction($$renderer4, { label, Icon: Icon2 });
          }
          $$renderer4.push(`<!--]--></div> <div class="h-px w-full bg-base-content/10"></div> `);
          TasksSection($$renderer4, { tasks, onSelectTask: openTaskSheet });
          $$renderer4.push(`<!---->`);
        }
      });
      $$renderer3.push(`<!----> `);
      SheetX($$renderer3, {
        open: sheetFlagx,
        onClose: closeSheetX,
        children: ($$renderer4) => {
          $$renderer4.push(`<!--[-->`);
          const each_array_1 = ensure_array_like(actions);
          for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
            let action = each_array_1[$$index_1];
            if (activeKeyx !== null && activeKeyx === action.key) {
              $$renderer4.push("<!--[0-->");
              if (action.component) {
                $$renderer4.push("<!--[-->");
                action.component($$renderer4, {});
                $$renderer4.push("<!--]-->");
              } else {
                $$renderer4.push("<!--[!-->");
                $$renderer4.push("<!--]-->");
              }
            } else {
              $$renderer4.push("<!--[-1-->");
            }
            $$renderer4.push(`<!--]-->`);
          }
          $$renderer4.push(`<!--]-->`);
        }
      });
      $$renderer3.push(`<!----> `);
      SheetX($$renderer3, {
        open: taskSheetOpen,
        onClose: closeTaskSheet,
        children: ($$renderer4) => {
          if (selectedTask) {
            $$renderer4.push("<!--[0-->");
            TaskDetails($$renderer4, { task: selectedTask });
          } else {
            $$renderer4.push("<!--[-1-->");
          }
          $$renderer4.push(`<!--]-->`);
        }
      });
      $$renderer3.push(`<!---->`);
    }
    do {
      $$settled = true;
      $$inner_renderer = $$renderer2.copy();
      $$render_inner($$inner_renderer);
    } while (!$$settled);
    $$renderer2.subsume($$inner_renderer);
  });
}
export {
  _page as default
};
