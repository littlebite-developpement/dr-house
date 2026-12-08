import { s as sanitize_props, a as spread_props, b as slot } from "./root.js";
import { I as Icon } from "./Icon.js";
import "clsx";
function Send_horizontal($$renderer, $$props) {
  const $$sanitized_props = sanitize_props($$props);
  const iconNode = [
    [
      "path",
      {
        "d": "M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"
      }
    ],
    ["path", { "d": "M6 12h16" }]
  ];
  Icon($$renderer, spread_props([
    { name: "send-horizontal" },
    $$sanitized_props,
    {
      /**
       * @component @name SendHorizontal
       * @description Lucide SVG icon component, renders SVG Element with children.
       *
       * @preview ![img](data:image/svg+xml;base64,PHN2ZyAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iIzAwMCIgc3R5bGU9ImJhY2tncm91bmQtY29sb3I6ICNmZmY7IGJvcmRlci1yYWRpdXM6IDJweCIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMy43MTQgMy4wNDhhLjQ5OC40OTggMCAwIDAtLjY4My42MjdsMi44NDMgNy42MjdhMiAyIDAgMCAxIDAgMS4zOTZsLTIuODQyIDcuNjI3YS40OTguNDk4IDAgMCAwIC42ODIuNjI3bDE4LTguNWEuNS41IDAgMCAwIDAtLjkwNHoiIC8+CiAgPHBhdGggZD0iTTYgMTJoMTYiIC8+Cjwvc3ZnPgo=) - https://lucide.dev/icons/send-horizontal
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
const MOI = "1";
const ilYa = (minutes) => new Date(Date.now() - minutes * 6e4);
class ChatStore {
  moiId = MOI;
  // Données d'exemple pour le design : à remplacer par le chargement depuis l'API.
  discussions = [
    {
      id: "1",
      sender: "Dr Sira Dieng",
      avatar: null,
      unreadCount: 2,
      messages: [
        {
          id: "m1",
          roomId: "1",
          userId: MOI,
          message: "Bonjour docteur, ma glycémie était à 1,4 g/L ce matin.",
          createdAt: ilYa(95)
        },
        {
          id: "m2",
          roomId: "1",
          userId: "2",
          message: "Bonjour. Merci de l’avoir notée, continuez à la mesurer chaque matin.",
          createdAt: ilYa(40)
        },
        {
          id: "m3",
          roomId: "1",
          userId: "2",
          message: "Nous en reparlerons lors de votre prochain rendez-vous.",
          createdAt: ilYa(38)
        }
      ]
    },
    {
      id: "2",
      sender: "Assistant Dr House",
      avatar: null,
      unreadCount: 0,
      messages: [
        {
          id: "m4",
          roomId: "2",
          userId: MOI,
          message: "Quels aliments dois-je éviter ?",
          createdAt: ilYa(300)
        },
        {
          id: "m5",
          roomId: "2",
          userId: "2",
          message: "Limitez les boissons sucrées et privilégiez les légumes et les fibres.",
          createdAt: ilYa(299)
        }
      ]
    },
    {
      id: "3",
      sender: "Pharmacie Centrale",
      avatar: null,
      unreadCount: 0,
      messages: [
        {
          id: "m6",
          roomId: "3",
          userId: "2",
          message: "Votre ordonnance est prête, vous pouvez passer la récupérer.",
          createdAt: ilYa(1500)
        }
      ]
    },
    {
      id: "4",
      sender: "Dr Racine Diop",
      avatar: null,
      unreadCount: 1,
      messages: [
        {
          id: "m7",
          roomId: "4",
          userId: "2",
          message: "Bonjour, j ai des questions sur mon traitement.",
          createdAt: ilYa(10)
        }
      ]
    },
    {
      id: "5",
      sender: "Dr Ebeidy Fall",
      avatar: null,
      unreadCount: 0,
      messages: [
        {
          id: "m8",
          roomId: "5",
          userId: "2",
          message: "Bonjour, j ai des questions sur mon traitement.",
          createdAt: ilYa(10)
        }
      ]
    },
    {
      id: "6",
      sender: "Dr Woury Diallo",
      avatar: null,
      unreadCount: 0,
      messages: [
        {
          id: "m9",
          roomId: "6",
          userId: "2",
          message: "Bonjour, j ai des questions sur mon traitement.",
          createdAt: ilYa(10)
        }
      ]
    }
  ];
  /** Discussions triées par date du dernier message (la plus récente en premier). */
  get triees() {
    const date = (d) => {
      const dernier = d.messages.at(-1);
      return dernier ? dernier.createdAt.getTime() : 0;
    };
    return [...this.discussions].sort((a, b) => date(b) - date(a));
  }
  get nonLusTotal() {
    return this.discussions.reduce((total, d) => total + d.unreadCount, 0);
  }
  trouver(id) {
    return this.discussions.find((d) => d.id === id);
  }
  receiveMessage(discussionId, text) {
    const d = this.trouver(discussionId);
    if (!d) return;
    d.messages.push({
      id: crypto.randomUUID(),
      roomId: discussionId,
      userId: "2",
      message: text,
      createdAt: /* @__PURE__ */ new Date()
    });
    d.unreadCount++;
  }
  sendMessage(discussionId, text) {
    const d = this.trouver(discussionId);
    const contenu = text.trim();
    if (!d || !contenu) return;
    d.messages.push({
      id: crypto.randomUUID(),
      roomId: discussionId,
      userId: this.moiId,
      message: contenu,
      createdAt: /* @__PURE__ */ new Date()
    });
  }
  markAsRead(discussionId) {
    const d = this.trouver(discussionId);
    if (d) d.unreadCount = 0;
  }
}
const chatStore = new ChatStore();
export {
  Send_horizontal as S,
  chatStore as c
};
