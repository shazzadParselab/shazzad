// import { j as e } from "./jsx-runtime-0DLF9kdB.js";
// import { B as N } from "./Functions-BM3d8Yun.js";
// const p = (s, r = "", t = "", o = "", a = e.jsx(e.Fragment, {})) => {
//     const h = r + "_" + Math.random() * 1e3,
//       i = "/images/author/" + t;
//     return e.jsxs(
//       "div",
//       {
//         className: "author_image_layout flex flex-wrap gap-4 items-center",
//         children: [
//           e.jsx(
//             "div",
//             {
//               className: "author_image_card",
//               children: e.jsx(
//                 N,
//                 {
//                   className: "p-0",
//                   children: e.jsx("a", {
//                     href: "/authors/" + r,
//                     title: s + " profile photo, Quote writer of " + o,
//                     children: e.jsx(
//                       "img",
//                       {
//                         className: "authorimg",
//                         width: "100%",
//                         height: "100%",
//                         src: i,
//                         alt: s,
//                       },
//                       "author_image_" + h
//                     ),
//                   }),
//                 },
//                 "author_card_image_" + h
//               ),
//             },
//             "author_image_layout_left_" + h
//           ),
//           e.jsxs(
//             "div",
//             {
//               className: "authorcard",
//               children: [
//                 e.jsx("h1", {
//                   className: "title",
//                   children: e.jsx("a", {
//                     className: "author_name",
//                     title: "Quote writer " + s + ", " + o,
//                     href: "/authors/" + r,
//                     children: s,
//                   }),
//                 }),
//                 a,
//               ],
//             },
//             "author_image_layout_right_" + h
//           ),
//         ],
//       },
//       "author_image_layout_" + h
//     );
//   },
//   f = (s, r = "", t = "", o) => {
//     const a = r + "_" + Math.random() * 1e3;
//     return e.jsxs(
//       "div",
//       {
//         className: "authorcard",
//         children: [
//           e.jsx("h1", {
//             className: "title author_name",
//             children: e.jsx("a", {
//               title: "Quote writer " + s + ", " + t,
//               href: "/authors/" + r,
//               children: s,
//             }),
//           }),
//           o,
//         ],
//       },
//       "author_layout_card_" + a
//     );
//   },
//   n = (s, r = 0, t = 0, o = 0, a = "") => {
//     const h = [
//       "January",
//       "February",
//       "March",
//       "April",
//       "May",
//       "June",
//       "July",
//       "August",
//       "September",
//       "October",
//       "November",
//       "December",
//     ];
//     return e.jsx(
//       "div",
//       {
//         className: `date flex ${a}`,
//         children:
//           r > 0 || t > 0 || o > 0
//             ? e.jsxs("div", {
//                 className: `date flex ${a}`,
//                 children: [
//                   e.jsx("span", { className: "pretext", children: s }),
//                   r > 0 ? e.jsx("span", { className: "day", children: r }) : "",
//                   " ",
//                   t > 0
//                     ? e.jsx("span", { className: "month", children: h[t - 1] })
//                     : "",
//                   " ",
//                   o > 0
//                     ? e.jsx("span", { className: "year", children: o })
//                     : "",
//                 ],
//               })
//             : "",
//       },
//       "date_" + r + "_" + t + "_" + o + "_" + Math.random() * 1e3
//     );
//   },
//   y = ({
//     name: s,
//     alias: r,
//     image: t = "",
//     description: o = "",
//     nationality: a = "",
//     birth_day: h = 0,
//     birth_month: i = 0,
//     birth_year: d = 0,
//     death_day: _ = 0,
//     death_month: m = 0,
//     death_year: x = 0,
//     className: j = "",
//   }) => {
//     const c = r + "_" + Math.random() * 1e3,
//       l = e.jsxs(
//         "div",
//         {
//           children: [
//             a == ""
//               ? ""
//               : e.jsxs(
//                   "div",
//                   {
//                     className: "origin",
//                     children: [
//                       e.jsx("span", {
//                         className: "title",
//                         children: "Origin : ",
//                       }),
//                       e.jsx(
//                         "a",
//                         {
//                           title: a + " origin",
//                           href: "/region/" + a.toLocaleLowerCase(),
//                           children: a,
//                         },
//                         "author_origin" + c
//                       ),
//                     ],
//                   },
//                   "author_nationality_" + c
//                 ),
//             n("Born :", h, i, d),
//             " ",
//             n("Tribute :", _, m, x),
//           ],
//         },
//         "author_layout_holder_" + c
//       ),
//       u = t != "" ? p(s, r, t, a, l) : f(s, r, a, l),
//       g =
//         r == ""
//           ? u
//           : e.jsx(
//               "div",
//               { className: "authorbox", children: u },
//               "author_box_" + c
//             );
//     return e.jsx(
//       "div",
//       { className: "author " + j, children: g },
//       "author_" + c
//     );
//   };
// export { y as A };
