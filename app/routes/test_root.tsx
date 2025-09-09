// import { j as e } from "./jsx-runtime-0DLF9kdB.js";
// import {
//   b as f,
//   c as j,
//   d as g,
//   e as u,
//   r as a,
//   _ as w,
//   L as r,
//   O as v,
//   M as y,
//   f as N,
//   S as k,
// } from "./components--kHZOOue.js";
// /**
//  * @remix-run/react v2.16.5
//  *
//  * Copyright (c) Remix Software Inc.
//  *
//  * This source code is licensed under the MIT license found in the
//  * LICENSE.md file in the root directory of this source tree.
//  *
//  * @license MIT
//  */ let o = "positions";
// function b({ getKey: s, ...c }) {
//   let { isSpaMode: d } = f(),
//     i = j(),
//     x = g();
//   u({ getKey: s, storageKey: o });
//   let h = a.useMemo(() => {
//     if (!s) return null;
//     let t = s(i, x);
//     return t !== i.key ? t : null;
//   }, []);
//   if (d) return null;
//   let m = ((t, p) => {
//     if (!window.history.state || !window.history.state.key) {
//       let l = Math.random().toString(32).slice(2);
//       window.history.replaceState({ key: l }, "");
//     }
//     try {
//       let n = JSON.parse(sessionStorage.getItem(t) || "{}")[
//         p || window.history.state.key
//       ];
//       typeof n == "number" && window.scrollTo(0, n);
//     } catch (l) {
//       console.error(l), sessionStorage.removeItem(t);
//     }
//   }).toString();
//   return a.createElement(
//     "script",
//     w({}, c, {
//       suppressHydrationWarning: !0,
//       dangerouslySetInnerHTML: {
//         __html: `(${m})(${JSON.stringify(o)}, ${JSON.stringify(h)})`,
//       },
//     })
//   );
// }
// function z() {
//   return e.jsx("header", {
//     children: e.jsxs("div", {
//       className: "container mx-auto px-4 py-4 flex justify-between items-end",
//       children: [
//         e.jsx("div", {
//           className: "text-xl font-semibold",
//           children: e.jsxs(r, {
//             to: "/",
//             className:
//               "primary flex flex-col sm:flex-row gap-2 font-medium items-center sm:items-end",
//             children: [
//               e.jsx("div", {
//                 className: "w-12 h-12",
//                 children: e.jsx("svg", {
//                   width: "100%",
//                   height: "100%",
//                   viewBox: "0 0 211.66666 211.66667",
//                   children: e.jsx("g", {
//                     children: e.jsx("g", {
//                       children: e.jsxs("g", {
//                         transform:
//                           "matrix(1.1285714,0,0,1.1285714,-10.483908,-17.879035)",
//                         children: [
//                           e.jsx("path", {
//                             fill: "var(--primary-color)",
//                             d: "m 52.833518,17.014388 c -23.473821,0 -42.371774,18.953978 -42.371774,42.497403 v 50.381619 0.0889 c 0.0028,-8e-5 0.0042,1e-4 0.007,0 A 92.604392,92.878941 0 0 0 93.784282,202.1062 V 174.15242 A 46.302196,46.439471 0 0 1 57.102695,128.84689 46.302196,46.439471 0 0 1 93.78424,83.540737 V 17.014388 Z m 60.137352,0 v 66.405428 a 46.302196,46.439471 0 0 1 36.73577,45.427104 46.302196,46.439471 0 0 1 -36.73577,45.31704 v 28.05877 a 92.604392,92.878941 0 0 0 82.69921,-92.32932 V 59.511791 c 0,-23.543425 -18.89731,-42.497403 -42.37115,-42.497403 z",
//                           }),
//                           e.jsx("ellipse", {
//                             fill: "var(--secondary-color)",
//                             cx: "103.61107",
//                             cy: "129.55638",
//                             rx: "30.86813",
//                             ry: "30.959646",
//                           }),
//                         ],
//                       }),
//                     }),
//                   }),
//                 }),
//               }),
//               e.jsx("span", {
//                 className: "text-md sm:text-3xl lg:text-4xl",
//                 children: "Quotend",
//               }),
//             ],
//           }),
//         }),
//         e.jsx("nav", {
//           children: e.jsxs("ul", {
//             className: "flex space-x-2 sm:space-x-6 md:space-x-8 ",
//             children: [
//               e.jsx("li", {
//                 children: e.jsx(r, {
//                   className: "primary",
//                   to: "/authors",
//                   children: "Authors",
//                 }),
//               }),
//               e.jsx("li", {
//                 children: e.jsx(r, {
//                   className: "primary",
//                   to: "/quotes",
//                   children: "Quotes",
//                 }),
//               }),
//             ],
//           }),
//         }),
//         e.jsx("div", {
//           children: e.jsx(r, {
//             type: "button",
//             className: "primary",
//             to: "/join",
//             children: "Join",
//           }),
//         }),
//       ],
//     }),
//   });
// }
// function S() {
//   return e.jsx("footer", {
//     children: e.jsxs("div", {
//       className:
//         "container mx-auto px-4 py-16 flex flex-wrap justify-around gap-8",
//       children: [
//         e.jsxs("div", {
//           className: "social_links flex items-end justify-end gap-4",
//           children: [
//             e.jsx("a", {
//               className: "social-link facebook",
//               title: "quotend on facebook",
//               rel: "noopener noreferrer",
//               target: "_blank",
//               href: "https://facebook.com/QuotendOfficial",
//               children: e.jsx("svg", {
//                 viewBox: "0 0 49.652 49.652",
//                 xmlns: "http://www.w3.org/2000/svg",
//                 children: e.jsx("g", {
//                   children: e.jsx("g", {
//                     children: e.jsx("path", {
//                       fill: "#1877F2",
//                       d: "m24.826 0c-13.689 0-24.826 11.137-24.826 24.826 0 13.688 11.137 24.826 24.826 24.826 13.688 0 24.826-11.138 24.826-24.826 0-13.689-11.136-24.826-24.826-24.826zm6.174 25.7h-4.039v14.396h-5.985s0-7.866 0-14.396h-2.845v-5.088h2.845v-3.291c0-2.357 1.12-6.04 6.04-6.04l4.435.017v4.939s-2.695 0-3.219 0-1.269.262-1.269 1.386v2.99h4.56z",
//                     }),
//                   }),
//                 }),
//               }),
//             }),
//             e.jsx("a", {
//               href: "https://x.com/QuotendOfficial",
//               title: "quotend on twitter",
//               rel: "noopener noreferrer",
//               target: "_blank",
//               className: "social-link twitter",
//               children: e.jsx("svg", {
//                 enableBackground: "new 0 0 1227 1227",
//                 viewBox: "0 0 1227 1227",
//                 xmlns: "http://www.w3.org/2000/svg",
//                 children: e.jsxs("g", {
//                   children: [
//                     e.jsx("path", {
//                       fill: "#1D9BF0",
//                       d: "m613.5 0c-338.815 0-613.5 274.685-613.5 613.5s274.685 613.5 613.5 613.5 613.5-274.685 613.5-613.5-274.685-613.5-613.5-613.5z",
//                     }),
//                     e.jsx("path", {
//                       fill: "#000000",
//                       d: "m680.617 557.98 262.632-305.288h-62.235l-228.044 265.078-182.137-265.078h-210.074l275.427 400.844-275.427 320.142h62.239l240.82-279.931 192.35 279.931h210.074l-285.641-415.698zm-335.194-258.435h95.595l440.024 629.411h-95.595z",
//                     }),
//                   ],
//                 }),
//               }),
//             }),
//             e.jsx("a", {
//               href: "https://www.linkedin.com/company/quotend",
//               title: "quotend on linkedin",
//               rel: "noopener noreferrer",
//               target: "_blank",
//               className: "social-link linkedin",
//               children: e.jsx("svg", {
//                 viewBox: "0 0 152 152",
//                 xmlns: "http://www.w3.org/2000/svg",
//                 children: e.jsx("g", {
//                   children: e.jsx("g", {
//                     children: e.jsx("path", {
//                       fill: "#0077B5",
//                       d: "m76 0a76 76 0 1 0 76 76 76 76 0 0 0 -76-76zm-22.1 116h-16.58v-53.41h16.58zm-8.3-60.7a9.65 9.65 0 1 1 9.61-9.7 9.68 9.68 0 0 1 -9.61 9.7zm70.4 60.7h-16.57v-26c0-6.2-.12-14.15-8.62-14.15s-10 6.74-10 13.7v26.45h-16.51v-53.41h15.91v7.28h.23c2.21-4.2 7.62-8.63 15.69-8.63 16.78 0 19.87 11.06 19.87 25.42z",
//                     }),
//                   }),
//                 }),
//               }),
//             }),
//             e.jsx("a", {
//               href: "https://www.pinterest.com/QuotendOfficial",
//               rel: "noopener noreferrer",
//               target: "_blank",
//               title: "quotend on pinterest",
//               className: "social-link pinterest",
//               children: e.jsx("svg", {
//                 viewBox: "0 0 60 60",
//                 xmlns: "http://www.w3.org/2000/svg",
//                 children: e.jsx("g", {
//                   fill: "none",
//                   fillRule: "evenodd",
//                   children: e.jsxs("g", {
//                     children: [
//                       e.jsx("path", {
//                         d: "m30 60c16.5685433 0 30-13.4314567 30-30s-13.4314567-30-30-30-30 13.4314567-30 30 13.4314567 30 30 30z",
//                         fill: "#E60023",
//                       }),
//                       e.jsx("path", {
//                         d: "m32.7594534 39.0844011c6.6056073 0 11.0867004-6.1473518 11.0867004-14.3760905 0-6.2204093-5.1628578-12.0160029-13.0074213-12.0160029-9.7623395 0-14.6848863 7.1452029-14.6848863 13.1034471 0 3.6077773 1.3370243 6.8174965 4.2077983 8.0137753.4703145.1960225.8917422.0063136 1.0286842-.5249316.0936506-.3682939.3201201-1.2972966.4184827-1.6836294.1378254-.5261342.0848156-.7104315-.2950878-1.1692205-.8269525-.9975504-1.3546943-2.2864289-1.3546943-4.1140687 0-5.3004261 3.8829662-10.0455552 10.115738-10.0455552 5.5162564 0 8.5492991 3.4409176 8.5492991 8.0384284 0 6.0478374-2.621628 11.1522409-6.5146071 11.1522409-2.15043 0-3.7580987-1.814712-3.2433149-4.0401092.6163859-2.657128 1.8144069-5.5259122 1.8144069-7.4440472 0-1.7160994-.9026387-3.1492889-2.7715279-3.1492889-2.1978442 0-3.9627753 2.3216047-3.9627753 5.4300055 0 1.9797678.6564377 3.3191551.6564377 3.3191551s-2.249087 9.7268682-2.6440099 11.4297391c-.3581105 1.5507429-.4117092 3.255117-.3613499 4.6955221.1504888 1.2921856 1.4021086 2.3444539 2.4879255.9268981.7633408-1.2455851 1.5841088-2.818576 2.0087761-4.3951747.2532689-.9329111 1.4459889-5.7655287 1.4459889-5.7655287.7147485 1.3901968 2.8012722 2.6144359 5.0194369 2.6144359z",
//                         fill: "#000000",
//                       }),
//                     ],
//                   }),
//                 }),
//               }),
//             }),
//             e.jsx("a", {
//               href: "https://www.instagram.com/QuotendOfficial",
//               rel: "noopener noreferrer",
//               target: "_blank",
//               title: "quotend on instagram",
//               className: "social-link instagram",
//               children: e.jsx("svg", {
//                 clipRule: "evenodd",
//                 fillRule: "evenodd",
//                 imageRendering: "optimizeQuality",
//                 shapeRendering: "geometricPrecision",
//                 textRendering: "geometricPrecision",
//                 viewBox: "0 0 512 512",
//                 xmlns: "http://www.w3.org/2000/svg",
//                 children: e.jsx("g", {
//                   children: e.jsx("path", {
//                     fill: "#E4405F",
//                     d: "m256 0c141.39 0 256 114.61 256 256s-114.61 256-256 256-256-114.61-256-256 114.61-256 256-256zm-53.56 126.87c-48.16 2.2-73.46 29.3-75.56 75.57-1.6 35.03-1.6 72.09 0 107.12 2.1 46.27 27.4 73.37 75.56 75.57 35.04 1.59 72.09 1.59 107.13 0 46.27-2.12 73.36-27.38 75.56-75.57 1.59-35.04 1.59-72.07 0-107.12-2.16-47.16-28.4-73.41-75.56-75.57-35.04-1.59-72.09-1.59-107.13 0zm106.06 23.39c34.99 1.59 51.66 18.25 53.24 53.25 1.58 34.3 1.58 70.68 0 104.98-1.63 36.01-19.16 51.7-53.24 53.25-34.32 1.57-70.67 1.57-104.99 0-34.09-1.55-51.61-17.24-53.25-53.25-1.57-34.3-1.57-70.68 0-104.98 1.55-34.1 17.25-51.61 53.25-53.25 34.32-1.57 70.67-1.57 104.99 0zm-52.5 149.04c-23.91 0-43.3-19.38-43.3-43.3.01-23.92 19.39-43.3 43.3-43.3 23.92 0 43.31 19.38 43.31 43.3 0 23.91-19.39 43.3-43.31 43.3zm0-110.01c-36.83 0-66.71 29.87-66.71 66.71s29.87 66.71 66.71 66.71c36.85 0 66.71-29.87 66.71-66.71s-29.86-66.71-66.71-66.71zm84.94-2.64c0 8.61-6.98 15.6-15.59 15.6-8.62 0-15.59-6.98-15.59-15.59s6.97-15.59 15.59-15.59c8.61 0 15.59 6.98 15.59 15.58z",
//                   }),
//                 }),
//               }),
//             }),
//           ],
//         }),
//         e.jsx("div", {
//           className: "flex flex-col justify-end",
//           children: e.jsxs("div", {
//             className: "flex items-center gap-2",
//             children: [
//               e.jsxs("div", {
//                 className: "whitespace-nowrap text-sm",
//                 children: ["© ", new Date().getFullYear()],
//               }),
//               e.jsxs(r, {
//                 to: "https://quotend.com",
//                 className: "primary flex gap-1 items-center",
//                 title: "Quotend.com",
//                 children: [
//                   e.jsx("svg", {
//                     className: "h-4",
//                     viewBox: "0 0 211.66666 211.66667",
//                     children: e.jsx("g", {
//                       children: e.jsx("g", {
//                         children: e.jsxs("g", {
//                           transform:
//                             "matrix(1.1285714,0,0,1.1285714,-10.483908,-17.879035)",
//                           children: [
//                             e.jsx("path", {
//                               fill: "var(--primary-color)",
//                               d: "m 52.833518,17.014388 c -23.473821,0 -42.371774,18.953978 -42.371774,42.497403 v 50.381619 0.0889 c 0.0028,-8e-5 0.0042,1e-4 0.007,0 A 92.604392,92.878941 0 0 0 93.784282,202.1062 V 174.15242 A 46.302196,46.439471 0 0 1 57.102695,128.84689 46.302196,46.439471 0 0 1 93.78424,83.540737 V 17.014388 Z m 60.137352,0 v 66.405428 a 46.302196,46.439471 0 0 1 36.73577,45.427104 46.302196,46.439471 0 0 1 -36.73577,45.31704 v 28.05877 a 92.604392,92.878941 0 0 0 82.69921,-92.32932 V 59.511791 c 0,-23.543425 -18.89731,-42.497403 -42.37115,-42.497403 z",
//                             }),
//                             e.jsx("ellipse", {
//                               fill: "var(--secondary-color)",
//                               cx: "103.61107",
//                               cy: "129.55638",
//                               rx: "30.86813",
//                               ry: "30.959646",
//                             }),
//                           ],
//                         }),
//                       }),
//                     }),
//                   }),
//                   e.jsx("div", { className: "text-lg", children: "Quotend" }),
//                 ],
//               }),
//             ],
//           }),
//         }),
//         e.jsx("div", {
//           className: "flex flex-col justify-end",
//           children: e.jsxs("div", {
//             className: "flex items-center gap-2",
//             children: [
//               e.jsx("div", {
//                 className: "whitespace-nowrap text-sm",
//                 children: "powered by - ",
//               }),
//               e.jsx("a", {
//                 href: "https://parselab.com",
//                 target: "_blank",
//                 rel: "noopener noreferrer",
//                 className: "primary",
//                 title: "ParseLab, LLC",
//                 children: e.jsx("img", {
//                   className: "h-6",
//                   height: "32px",
//                   src: "/images/company/parselab.svg",
//                   alt: "ParseLab, LLC",
//                 }),
//               }),
//             ],
//           }),
//         }),
//       ],
//     }),
//   });
// }
// const B = () => [
//   { rel: "preconnect", href: "https://fonts.googleapis.com" },
//   {
//     rel: "preconnect",
//     href: "https://fonts.gstatic.com",
//     crossOrigin: "anonymous",
//   },
//   {
//     rel: "stylesheet",
//     href: "https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap",
//   },
// ];
// function O({ children: s }) {
//   return e.jsxs("html", {
//     lang: "en",
//     children: [
//       e.jsxs("head", {
//         children: [
//           e.jsx("meta", { charSet: "utf-8" }),
//           e.jsx("meta", {
//             name: "viewport",
//             content: "width=device-width, initial-scale=1",
//           }),
//           e.jsx(y, {}),
//           e.jsx(N, {}),
//         ],
//       }),
//       e.jsxs("body", {
//         children: [e.jsx(z, {}), s, e.jsx(S, {}), e.jsx(b, {}), e.jsx(k, {})],
//       }),
//     ],
//   });
// }
// function R() {
//   return e.jsx(v, {});
// }
// export { O as Layout, R as default, B as links };
