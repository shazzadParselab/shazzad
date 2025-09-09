// import { j as i } from "./jsx-runtime-0DLF9kdB.js";
// import { a as k, r as N } from "./components--kHZOOue.js";
// const R = ({ children: t, className: e = "", link: s = "" }) => {
//     const n = s == "" ? t : i.jsx("a", { href: s, children: t });
//     return i.jsx("h2", { className: "title " + e, children: n });
//   },
//   z = ({ children: t, className: e = "", link: s = "" }) => {
//     const n = s == "" ? t : i.jsx("a", { href: s, children: t });
//     return i.jsx("span", { className: "subtitle text-sm " + e, children: n });
//   },
//   U = ({ children: t, className: e = "" }) =>
//     i.jsx("div", { className: `box ${e}`, children: t }),
//   D = ({
//     name: t,
//     subName: e = "",
//     link: s,
//     type: n = "secondery",
//     title: o = "",
//     className: a = "",
//   }) => (
//     (o =
//       o == ""
//         ? "Popular inspiring and motivational " +
//           t.toLocaleLowerCase() +
//           " quotes topics"
//         : o),
//     i.jsx(
//       "span",
//       {
//         className: `tag tag_${n} ${a}`,
//         children: i.jsxs(
//           "a",
//           {
//             title: o,
//             href: s,
//             children: [
//               i.jsx("span", { children: t }),
//               e == ""
//                 ? ""
//                 : i.jsx("span", { className: "subtitle", children: e }),
//             ],
//           },
//           "tag_link_" + t + "_" + Math.random() * 1e3
//         ),
//       },
//       "tag_" + t + "_" + Math.random() * 1e3
//     )
//   ),
//   F = ({ blinks: t }) => {
//     const e = [];
//     return (
//       t.map((s, n) => {
//         const o =
//           (s == null ? void 0 : s.title) || (s == null ? void 0 : s.value);
//         e.push(
//           i.jsx(
//             "li",
//             {
//               children: i.jsx("a", {
//                 title: o,
//                 href: s.link,
//                 children: s.value,
//               }),
//             },
//             "blinks_" + n
//           )
//         );
//       }),
//       i.jsx("div", {
//         className: "bread_crumb_container",
//         children: i.jsx("ul", { className: "bread_crumb flex", children: e }),
//       })
//     );
//   },
//   q = ({
//     total: t,
//     current: e,
//     everyPageDataCount: s = 0,
//     thisPageDataCount: n = 0,
//     totalPageDataCount: o = 0,
//     link: a = "",
//     slugPrefix: f = "",
//     valuePrefix: x = "",
//     titlePrefix: l = "",
//     showNext: y = !1,
//     showPrev: _ = !1,
//     showLimit: c = 3,
//     showLast: p = !0,
//     showFirst: j = !0,
//     summary: w = "",
//   }) => {
//     const u = [],
//       v = e > 0 ? "ptr" : "ptr disabled",
//       S = e > 0 ? "ptr" : "ptr disabled",
//       d = a + (e - 1 > 0 ? "/" + f + (e - 1) : "");
//     j &&
//       u.push(
//         i.jsx(
//           "li",
//           {
//             className: S,
//             children: i.jsx("a", { title: l, href: a, children: "«" }),
//           },
//           "plinks_first"
//         )
//       ),
//       _ &&
//         u.push(
//           i.jsx(
//             "li",
//             {
//               className: v,
//               children: i.jsx("a", {
//                 title: l + (e - 1),
//                 href: d,
//                 children: "‹",
//               }),
//             },
//             "plinks_prev"
//           )
//         );
//     let r = 0,
//       h = t - 1;
//     t > c &&
//       (c % 2 == 0
//         ? ((r = e - Math.floor((c - 1) / 2)), (h = e + c / 2))
//         : ((r = e - Math.floor(c / 2)), (h = e + Math.floor(c / 2))),
//       h > t - 1 && ((h = t - 1), (r = h - c + 1)),
//       r < 0 && ((r = 0), (h = c - 1)));
//     for (let m = r; m <= h; m++) {
//       const M = a + (m == 0 ? "" : "/" + f + m),
//         B = x + (m + 1),
//         L = l + (m + 1),
//         A = e == m ? "selected" : "n";
//       u.push(
//         i.jsx(
//           "li",
//           {
//             className: A,
//             children: i.jsx("a", { title: L, href: M, children: B }),
//           },
//           "plinks_" + m
//         )
//       );
//     }
//     const b = t > e + 1 ? "ptr" : "ptr disabled",
//       C = t > e + 1 ? "ptr" : "ptr disabled";
//     y &&
//       u.push(
//         i.jsx(
//           "li",
//           {
//             className: b,
//             children: i.jsx("a", {
//               title: l + (e + 1),
//               href: a + "/" + f + (e + 1),
//               children: "›",
//             }),
//           },
//           "plinks_next"
//         )
//       ),
//       p &&
//         u.push(
//           i.jsx(
//             "li",
//             {
//               className: C,
//               children: i.jsx("a", {
//                 title: l + t,
//                 href: a + "/" + f + (t - 1),
//                 children: "»",
//               }),
//             },
//             "plinks_last"
//           )
//         );
//     const T =
//       w == ""
//         ? ""
//         : i.jsx("div", {
//             className: "summary",
//             children: w
//               .split("[START]")
//               .join(e * s + 1)
//               .split("[END]")
//               .join(e * s + n)
//               .split("[TOTAL]")
//               .join(n)
//               .split("[SUBTOTAL]")
//               .join(o),
//           });
//     return i.jsxs("div", {
//       className: "pagging_container",
//       children: [T, i.jsx("ul", { className: "pagging flex", children: u })],
//     });
//   },
//   K = ({
//     dataTable: t,
//     field: e,
//     link: s = "",
//     link_field: n = "",
//     showMaxList: o = 10,
//     ListOrder: a = "ASC",
//     syncStartFrom: f = 2,
//     maxLength: x = 100,
//   }) => {
//     const l = k(),
//       [y, _] = N.useState(""),
//       [c, p] = N.useState(!1),
//       j = N.useRef(null);
//     (n = n == "" ? e : n), (s = s == "" ? t : s);
//     const w = (d) => {
//         const r = d.target.value;
//         if ((_(r), r.length >= f)) {
//           const h = new URLSearchParams({
//             q: r,
//             table: t,
//             field: e,
//             limit: o.toString(),
//             order: a,
//           });
//           l.load(`/api/search?${h.toString()}`), p(!0);
//         } else p(!1);
//       },
//       u = () => {
//         j.current = setTimeout(() => p(!1), 300);
//       },
//       v = () => {
//         j.current = setTimeout(() => p(!1), 1e3);
//       },
//       S = () => {
//         j.current && clearTimeout(j.current);
//       };
//     return i.jsxs("div", {
//       className: "search_bar",
//       children: [
//         i.jsx("input", {
//           type: "text",
//           value: y,
//           onChange: w,
//           onBlur: u,
//           onFocus: () => {
//             y.length >= f && l.data && p(!0);
//           },
//           placeholder: `Search ${t}...`,
//           autoComplete: "off",
//         }),
//         c &&
//           l.data &&
//           Array.isArray(l.data) &&
//           i.jsx("ul", {
//             onMouseLeave: v,
//             onMouseEnter: S,
//             children: l.data.map((d, r) =>
//               i.jsx(
//                 "li",
//                 {
//                   onClick: () => (window.location.href = `/${s}${d[n]}`),
//                   children:
//                     d.name.length > x
//                       ? d.name
//                           .split("&#39;")
//                           .join("'")
//                           .slice(0, x - 1) + "…"
//                       : d.name.split("&#39;").join("'"),
//                 },
//                 t + "_search_" + r
//               )
//             ),
//           }),
//       ],
//     });
//   },
//   W = (t, e, s) => {
//     const n = $(e);
//     return (
//       (e = Q(n, 5).join(" ")),
//       e
//         .toLowerCase()
//         .replace(/&#.*?;/g, "-")
//         .replace(/[^a-z0-9\s]/g, "")
//         .trim()
//         .split(/\s+/)
//         .slice(0, 10)
//         .join("-")
//         .replace(/-+_/g, "-") +
//         "_139" +
//         s
//     );
//   },
//   Q = (t, e) => {
//     const s = new Set(
//       [...t]
//         .map((n) => n.trim())
//         .filter(Boolean)
//         .sort((n, o) => o.length - n.length)
//         .slice(0, e)
//     );
//     return t.filter((n) => s.has(n)).slice(0, e);
//   },
//   Y = (t) => {
//     const e = [];
//     return (
//       t != null && t.title && e.push({ title: t.title }),
//       t != null &&
//         t.description &&
//         e.push({ name: "description", content: t.description }),
//       t != null &&
//         t.keywords &&
//         e.push({ name: "keywords", content: t.keywords.join(", ") }),
//       t != null && t.author && e.push({ name: "author", content: t.author }),
//       t != null &&
//         t.canonical &&
//         e.push({ name: "canonical", content: t.canonical }),
//       t != null &&
//         t.title &&
//         e.push({ property: "og:title", content: t.title }),
//       t != null &&
//         t.description &&
//         e.push({ property: "og:description", content: t.description }),
//       t != null && t.type && e.push({ property: "og:type", content: t.type }),
//       t != null &&
//         t.image &&
//         e.push({ property: "og:image", content: t.image }),
//       t != null &&
//         t.canonical &&
//         e.push({ property: "og:url", content: t.canonical }),
//       e.push({ name: "twitter:card", content: "summary_large_image" }),
//       t != null &&
//         t.title &&
//         e.push({ name: "twitter:title", content: t.title }),
//       t != null &&
//         t.description &&
//         e.push({ name: "twitter:description", content: t.description }),
//       t != null &&
//         t.image &&
//         e.push({ name: "twitter:image", content: t.image }),
//       e.push({ name: "twitter:creator", content: "@QuotendOfficial" }),
//       e.push({ name: "twitter:site", content: "@QuotendOfficial" }),
//       e.push({ property: "og:site_name", content: "Quotend" }),
//       e.push({ name: "robots", content: "index, follow" }),
//       e.push({
//         name: "copyright",
//         content: "© " + new Date().getFullYear() + " Quotend",
//       }),
//       t != null &&
//         t.publishDate &&
//         e.push({ name: "article:published_time", content: t.publishDate }),
//       t != null &&
//         t.modified_time &&
//         e.push({ name: "article:modified_time", content: t.modified_time }),
//       e
//     );
//   },
//   G = () => [
//     { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
//     { rel: "apple-touch-icon", href: "/favicon-apple.png" },
//     { rel: "manifest", href: "/site.webmanifest" },
//     {
//       rel: "alternate",
//       type: "application/rss+xml",
//       title: "RSS",
//       href: "/rss.xml",
//     },
//   ],
//   H = (t) =>
//     t
//       .split(" ")
//       .map((e) => e.charAt(0).toUpperCase() + e.slice(1).toLowerCase())
//       .join(" "),
//   I = (t) =>
//     t
//       .toLowerCase()
//       .replace(/&#.*?;/g, "-")
//       .replace(/[^a-z0-9\s]/g, "")
//       .trim()
//       .split(/\s+/)
//       .slice(0, 10)
//       .join("-")
//       .replace(/-+_/g, "-"),
//   J = (t) => {
//     const e = t
//       .split(",")
//       .map((n) => n.trim())
//       .filter(Boolean)
//       .map((n) => n.charAt(0).toUpperCase() + n.slice(1));
//     if (e.length === 0) return "";
//     if (e.length === 1) return e[0];
//     if (e.length === 2) return e.join(" & ");
//     const s = e.pop();
//     return e.join(", ") + " & " + s;
//   },
//   $ = (t) => {
//     const e = new Set([
//         "the",
//         "is",
//         "in",
//         "and",
//         "or",
//         "of",
//         "to",
//         "a",
//         "an",
//         "on",
//         "for",
//         "with",
//         "at",
//         "by",
//         "from",
//         "this",
//         "that",
//         "it",
//         "as",
//         "are",
//         "was",
//         "be",
//         "been",
//         "being",
//         "if",
//         "but",
//         "not",
//         "do",
//         "does",
//         "did",
//         "has",
//         "have",
//         "had",
//         "can",
//         "could",
//         "shall",
//         "should",
//         "would",
//         "may",
//         "might",
//         "will",
//         "must",
//         "was",
//         "were",
//         "about",
//         "let",
//         "say",
//         "own",
//         "i",
//         "me",
//         "my",
//         "you",
//         "your",
//         "who",
//         "he",
//         "him",
//         "his",
//         "she",
//         "her",
//         "we",
//         "us",
//         "our",
//         "they",
//         "them",
//         "their",
//         "its",
//         "than",
//         "when",
//         "where",
//         "why",
//         "how",
//         "then",
//         "there",
//         "here",
//         "now",
//         "soon",
//         "always",
//         "never",
//         "only",
//         "just",
//         "yet",
//         "still",
//         "all",
//         "any",
//         "few",
//         "some",
//         "more",
//         "most",
//         "many",
//         "much",
//         "each",
//         "every",
//         "either",
//         "neither",
//         "none",
//         "both",
//         "one",
//         "two",
//         "three",
//         "four",
//         "five",
//         "six",
//         "seven",
//         "eight",
//         "nine",
//         "ten",
//         "hundred",
//         "thousand",
//         "million",
//         "billion",
//         "first",
//         "second",
//         "third",
//         "fourth",
//         "fifth",
//         "sixth",
//         "seventh",
//         "eightth",
//         "nineth",
//         "tenth",
//         "thing",
//         "things",
//         "stuff",
//         "lot",
//         "lots",
//         "kind",
//         "kinds",
//         "type",
//         "types",
//         "way",
//         "ways",
//         "something",
//         "nothing",
//         "everything",
//       ]),
//       n = t
//         .toLowerCase()
//         .replace(/[^a-z0-9\s]/g, " ")
//         .replace(/\s+/g, " ")
//         .trim()
//         .split(" ")
//         .filter(
//           (o) => o.length > 2 && !e.has(o) && isNaN(Number(o)) && !/\d/.test(o)
//         );
//     return [...new Set(n)];
//   };
// export {
//   U as B,
//   q as P,
//   z as S,
//   D as T,
//   F as a,
//   G as b,
//   Y as c,
//   H as d,
//   R as e,
//   J as f,
//   Q as g,
//   K as h,
//   W as m,
//   I as u,
// };
