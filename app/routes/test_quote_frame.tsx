// import { j as e } from "./jsx-runtime-0DLF9kdB.js";
// import {
//   d as T,
//   e as Y,
//   S as ne,
//   c as de,
//   b as he,
//   B as Q,
//   m as ge,
//   T as J,
//   a as le,
//   f as ae,
//   P as pe,
// } from "./Functions-BM3d8Yun.js";
// import { Q as re, T as xe } from "./Quote-Qmqc-lMU.js";
// import { A as me } from "./Author-D1cc-ZH-.js";
// import { r, u as fe } from "./components--kHZOOue.js";

// const ie = r.createContext(void 0),


//   we = ({ quote: o, author: y, children: a }) => {
//     o = o.split("&#39;").join("'");
//     const [d, s] = r.useState({
//         face: { title: "Handlee Regular", file: "handlee-regular.ttf" },
//         size: 50,
//         color: ["#ff0000", "#0000ff"],
//         borderColor: "#0000ff",
//         borderSize: 1,
//         shadowColor: "",
//         align: "left",
//         bold: !1,
//         italic: !1,
//         letterSpacing: 0,
//         lineSpacing: 0,
//       }),
//       [h, g] = r.useState({
//         type: "color",
//         color: "#00ff00",
//         src: "",
//         width: 800,
//         height: "auto",
//         position: "CC",
//         fillType: "cover",
//       }),
//       [p, f] = r.useState({
//         type: "color",
//         color: "#000000",
//         src: "",
//         width: 10,
//         opacity: 100,
//       }),
//       [z, D] = r.useState(0),
//       [F, M] = r.useState(!1);
//     return e.jsx(ie.Provider, {
//       value: {
//         quote: o,
//         author: y,
//         font: d,
//         setFont: s,
//         background: h,
//         setBackground: g,
//         border: p,
//         setBorder: f,
//         init: z,
//         setInit: D,
//         drawing: F,
//         setDrawing: M,
//       },
//       children: a,
//     });
//   },



//   K = () => {
//     const o = r.useContext(ie);
//     if (!o) throw new Error("useEditor must be used inside <EditorProvider>");
//     return o;
//   },







//   je = ({ width: o, height: y }) => {
//     const {
//         quote: a,
//         author: d,
//         font: s,
//         setFont: h,
//         background: g,
//         border: p,
//         init: f,
//         setInit: z,
//         drawing: D,
//         setDrawing: F,
//       } = K(),
//       M = r.useRef(null),
//       E = r.useRef(null),
//       [R, V] = r.useState(!1),
//       [P, G] = r.useState(""),

//       W = async (w, t) => {
//         const i = new FontFace(w, `url(/fonts/${t})`);
//         await i.load(), document.fonts.add(i);
//       };


//     function A(w) {
//       const i = document.createElement("canvas").getContext("2d");
//       if (!i) return 0;
//       i.textBaseline = "top";
//       const u = w.bold ? "bold" : "",
//         m = w.italic ? "italic" : "";
//       i.font = `${m} ${u} ${w.size}px "${w.face.title}"`;
//       const v = i.measureText("Hhgytp'.,+?");
//       return (v.actualBoundingBoxAscent + v.actualBoundingBoxDescent) * 1.05;
//     }


//     async function I({
//       text: w,
//       font: t,
//       maxWidth: i,
//       maxHeight: u,
//       minSize: m = 10,
//       maxSize: S = 100,
//     }) {

//       const j = document.createElement("canvas").getContext("2d");


//       if (!j) return { textWidth: i, textHeight: u, fontSize: m };

//       j.textBaseline = "top";
//       for (let n = S; n >= m; n--) {
//         const c = t.bold ? "bold" : "",
//           x = t.italic ? "italic" : "";
//         (j.font = `${x} ${c} ${n}px "${t.face.title}"`),
//           await document.fonts.load(`${n}px '${t.face.title}'`);
//         const L = U(w),
//           _ = j.measureText("Hhgytp'.,+?"),
//           l =
//             (_.actualBoundingBoxAscent + _.actualBoundingBoxDescent) * 1.05 +
//             t.lineSpacing,
//           N = L.length * l,
//           C = Math.max(
//             ...L.map(
//               (O) => j.measureText(O).width + (O.length - 1) * t.letterSpacing
//             )
//           );
//         if (C <= i && N <= u)
//           return { textWidth: C, textHeight: N, fontSize: n };
//       }
//       return { textWidth: i, textHeight: u, fontSize: m };
//     }


//     const $ = async () => {
//       const w = document.createElement("canvas"),
//         t = w.getContext("2d");
//       if (!t) return;
//       const i = 100,
//         u = g.width || 800;
//       let m = g.height === "auto" ? 1e3 : parseInt(g.height);
//       await W(s.face.title, s.face.file);
//       const S = A(s),
//         v = await I({
//           text: a,
//           font: s,
//           maxWidth: u - i * 2,
//           maxHeight: m - i * 2,
//           minSize: 10,
//           maxSize: 500,
//         });
//       if (((m = v.textHeight + i * 2 + S / 2), v.fontSize < s.size))
//         return h((k) => ({ ...k, size: v.fontSize })), !1;
//       if (((w.width = u), (w.height = m), g.type === "color"))
//         (t.fillStyle = g.color), t.fillRect(0, 0, u, m);
//       else if (g.src) {
//         const k = new Image();
//         (k.crossOrigin = "anonymous"),
//           (k.src = g.src),
//           await new Promise((H) => {
//             k.onload = () => {
//               const q = u / m,
//                 ue = k.width / k.height;
//               let ee = 0,
//                 te = 0,
//                 se = k.width,
//                 oe = k.height;
//               if (ue > q) {
//                 const Z = k.height * q;
//                 (ee = (k.width - Z) / 2), (se = Z);
//               } else {
//                 const Z = k.width / q;
//                 (te = (k.height - Z) / 2), (oe = Z);
//               }
//               t.drawImage(k, ee, te, se, oe, 0, 0, u, m), H(!0);
//             };
//           });
//       }
//       const j = document.documentElement,
//         n =
//           g.color == ""
//             ? getComputedStyle(j).getPropertyValue("--bg-color").trim()
//             : g.color,
//         c =
//           t == null
//             ? void 0
//             : t.createRadialGradient(
//                 u * 0.25,
//                 m * 0.25,
//                 u / 8,
//                 u * 0.5,
//                 m * 0.5,
//                 u / 1.85
//               );
//       c == null || c.addColorStop(0, "#00000000"),
//         c == null || c.addColorStop(1, n),
//         (t.fillStyle = c),
//         t == null || t.rect(0, 0, u, m),
//         t == null || t.fill();
//       const x = new Image();
//       (x.crossOrigin = "anonymous"),
//         (x.src = "/images/author/pen.svg"),
//         (t.font = `${s.size * 0.5}px "${s.face.title}"`);
//       const L = t.measureText(d),
//         _ =
//           s.align == "center"
//             ? (u - L.width) / 2
//             : s.align == "right"
//             ? u - i - L.width
//             : i;
//       await new Promise((k) => {
//         x.onload = () => {
//           const H = v.textHeight + i + S / 3,
//             q =
//               s.align == "center" || s.align == "right"
//                 ? _ - H
//                 : u - H - i - L.width;
//           s.align == "left"
//             ? (t.save(),
//               t.translate(u, 0),
//               t.scale(-1, 1),
//               t == null || t.drawImage(x, 0, 0, 500, 500, q, i / 2, H, H),
//               t.restore())
//             : t == null || t.drawImage(x, 0, 0, 500, 500, q, i / 2, H, H),
//             k(!0);
//         };
//       }),
//         (t.textBaseline = "top"),
//         (t.fillStyle = s.color[0]),
//         t == null || t.fillText(d, _, m - i);
//       const l = s.bold ? "bold" : "",
//         N = s.italic ? "italic" : "";
//       (t.font = `${N} ${l} ${s.size}px "${s.face.title}"`),
//         (t.textAlign = s.align);
//       const C = s.align === "left" ? i : s.align === "right" ? u - i : u / 2,
//         O = (m - S) / 2;
//       (t.shadowColor = s.shadowColor),
//         (t.shadowOffsetX = 3),
//         (t.shadowOffsetY = 3),
//         (t.shadowBlur = 5);
//       const B = t == null ? void 0 : t.createLinearGradient(0, 0, u, 0);
//       B == null || B.addColorStop(0, s.color[0] + "EE"),
//         B == null || B.addColorStop(0.5, s.color[1] + "AA"),
//         B == null || B.addColorStop(1, s.color[0] + "EE");
//       const b = t == null ? void 0 : t.createLinearGradient(0, 0, u, 0);
//       s.bold
//         ? (b == null || b.addColorStop(0, s.color[1] + "66"),
//           b == null || b.addColorStop(0.5, s.color[0] + "44"),
//           b == null || b.addColorStop(1, s.color[1] + "66"))
//         : (b == null || b.addColorStop(0, s.color[1] + "EE"),
//           b == null || b.addColorStop(0.5, s.color[0] + "99"),
//           b == null || b.addColorStop(1, s.color[1] + "EE")),
//         (t.fillStyle = B),
//         (t.lineWidth = s.borderSize),
//         (t.strokeStyle = b);
//       const X = U(a);
//       X.forEach((k, H) => {
//         const q = O + (0.5 + H - X.length / 2) * S;
//         t.fillText(k, C, q), t.strokeText(k, C, q);
//       });
//       const ce = w.toDataURL("image/png");
//       G(ce), F(!1);
//     };


//     r.useEffect(() => {
//       R && $();
//     }, [s, g, p, R]),
//       r.useEffect(() => {
//         V(!0);
//       }, []);


//     function U(w, t = 7) {
//       const i = w.trim().split(/\s+/),
//         u = i.join("").length,
//         m = Math.max(2, Math.min(Math.ceil(u / 30), t)),
//         S = Math.ceil(u / m),
//         v = [];
//       let j = "";
//       for (let n = 0; n < i.length; n++) {
//         const c = i[n],
//           x = j.length ? j + " " + c : c,
//           L = /[.,;:]$/.test(c);
//         x.length >= S && (L || x.length >= S + 10)
//           ? (v.push(x), (j = ""))
//           : ((j = x), x.length);
//       }
//       if ((j && v.push(j), v.length === 1)) {
//         const n = Math.floor(i.length / 2);
//         (v.length = 0),
//           v.push(i.slice(0, n).join(" ")),
//           v.push(i.slice(n).join(" "));
//       }
//       return v;
//     }



//     return (
//       r.useEffect(() => {
//         const w = setTimeout(() => {
//           E.current &&
//             (f > 0 &&
//               E.current.scrollIntoView({ behavior: "smooth", block: "center" }),
//             z(f + 1));
//         }, 100);
//         return () => clearTimeout(w);
//       }, [g.src]),
//       e.jsx("div", {
//         ref: E,
//         children: e.jsx("img", {
//           ref: M,
//           src: P,
//           alt: a,
//           className: "w-[100%]",
//         }),
//       })
//     );


//   },






//   ve = ({ ebackground: o, backgrounds: y }) => {
//     const { background: a, setBackground: d } = K(),
//       s = r.useRef(null),
//       h = r.useRef(null),
//       g = r.useRef(null),
//       p = r.useRef(null),
//       [f, z] = r.useState(!1),
//       [D, F] = r.useState(!1),
//       M = () => {
//         const n = p.current;
//         n &&
//           (z(n.scrollLeft > 0),
//           F(n.scrollLeft + n.clientWidth < n.scrollWidth));
//       };
//     r.useEffect(() => {
//       M();
//       const n = p.current;
//       if (n)
//         return (
//           n.addEventListener("scroll", M),
//           window.addEventListener("resize", M),
//           () => {
//             n.removeEventListener("scroll", M),
//               window.removeEventListener("resize", M);
//           }
//         );
//     }, []);
//     const E = (n) => {
//         const c = p.current,
//           x = c.offsetWidth * n;
//         c && c.scrollBy({ left: x, behavior: "smooth" });
//       },
//       R = () => {
//         var n;
//         (n = g.current) == null || n.click();
//       },
//       [V, P] = r.useState(e.jsx(e.Fragment, {})),
//       [G, W] = r.useState(""),
//       [A, I] = r.useState(""),
//       [$, U] = r.useState("See All");
//     r.useEffect(() => {
//       d((n) => ({ ...n, ...o }));
//     }, [o]);
//     const [w, t] = r.useState(!1);
//     r.useEffect(() => {
//       t(!0), E(0);
//     }, []);
//     const i = (n) => {
//         const c = n.currentTarget.getAttribute("src");
//         d((x) => ({ ...x, src: c }));
//       },
//       u = (n) => {
//         var x;
//         const c = (x = n.target.files) == null ? void 0 : x[0];
//         if (c && c.type.startsWith("image/")) {
//           const L = URL.createObjectURL(c);
//           d((_) => ({ ..._, src: L }));
//         }
//       },
//       m = (n) => {
//         const c = n.currentTarget.getAttribute("category"),
//           x = y[c];
//         (s.current.style.display = "none"), (h.current.style.display = "block");
//         const L =
//           A == ""
//             ? "img_subcategory flex gap-2 justify-between"
//             : "img_subcategory flex gap-2 justify-between flex-wrap";
//         W(c),
//           P(
//             e.jsxs("div", {
//               className: L,
//               children: [
//                 x.map((_) =>
//                   e.jsx(
//                     "div",
//                     {
//                       className: "img_holder cursor-pointer",
//                       children: e.jsx(
//                         "img",
//                         {
//                           src: "/images/background/" + _,
//                           alt: _.split("/").join("_"),
//                           onMouseDown: i,
//                         },
//                         _
//                       ),
//                     },
//                     "holder_" + _
//                   )
//                 ),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-1"),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-2"),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-3"),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-4"),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-5"),
//                 e.jsx("div", { className: "ghost-x" }, "ghost-a-6"),
//               ],
//             })
//           );
//       },
//       S = (n) => {
//         (s.current.style.display = "block"), (h.current.style.display = "none");
//       },
//       v = () => {
//         const n =
//           A == ""
//             ? "img_subcategory flex gap-2 justify-between flex-wrap"
//             : "img_subcategory flex gap-2 justify-between";
//         (h.current.childNodes[1].childNodes[0].className = n),
//           U(A == "" ? "See Less" : "See All"),
//           I(A == "" ? "set" : "");
//       },
//       j = e.jsx("div", {
//         className: "flex gap-2",
//         children: Object.entries(y).map(([n, c]) =>
//           e.jsxs(
//             "div",
//             {
//               className: "img_category",
//               children: [
//                 e.jsx(
//                   "div",
//                   {
//                     className: "img_holder cursor-pointer",
//                     onMouseDown: m,
//                     category: n,
//                     children: e.jsx(
//                       "img",
//                       { src: "/images/background//" + c[0], alt: c[0] },
//                       c[0]
//                     ),
//                   },
//                   "holder_" + c[0]
//                 ),
//                 e.jsx(Y, {
//                   className: "text-sm font-semibold",
//                   children: T(n),
//                 }),
//                 e.jsxs(ne, { children: [c.length, " images"] }),
//               ],
//             },
//             n
//           )
//         ),
//       });
//     return e.jsxs("div", {
//       className: "background_editor",
//       children: [
//         e.jsxs("div", {
//           ref: s,
//           children: [
//             e.jsxs("div", {
//               className: "flex justify-between pb-2",
//               children: [
//                 e.jsx("div", {
//                   className: "flex gap-2 items-center",
//                   children: e.jsx(Y, {
//                     className: "text-xl",
//                     children: "Change Background",
//                   }),
//                 }),
//                 e.jsxs("div", {
//                   className: "flex buttongroup",
//                   children: [
//                     e.jsx("button", {
//                       onClick: () => E(-1),
//                       disabled: w ? !f : !1,
//                       className: "cursor-pointer",
//                       children: e.jsx("svg", {
//                         width: "24",
//                         height: "24",
//                         viewBox: "0 0 24 24",
//                         fill: "none",
//                         xmlns: "http://www.w3.org/2000/svg",
//                         children: e.jsx("path", {
//                           d: "M15 18L9 12L15 6",
//                           stroke: "currentColor",
//                           strokeWidth: "1.5",
//                           strokeLinecap: "round",
//                           strokeLinejoin: "round",
//                         }),
//                       }),
//                     }),
//                     e.jsx("button", {
//                       onClick: () => E(1),
//                       disabled: w ? !D : !1,
//                       className: "cursor-pointer",
//                       children: e.jsx("svg", {
//                         width: "24",
//                         height: "24",
//                         viewBox: "0 0 24 24",
//                         fill: "none",
//                         xmlns: "http://www.w3.org/2000/svg",
//                         children: e.jsx("path", {
//                           d: "M9 18L15 12L9 6",
//                           stroke: "currentColor",
//                           strokeWidth: "1.5",
//                           strokeLinecap: "round",
//                           strokeLinejoin: "round",
//                         }),
//                       }),
//                     }),
//                   ],
//                 }),
//               ],
//             }),
//             e.jsxs("div", {
//               className: "flex gap-2",
//               children: [
//                 e.jsxs("div", {
//                   className: "background_upload",
//                   children: [
//                     e.jsxs(
//                       "div",
//                       {
//                         onClick: R,
//                         className: "img_holder cursor-pointer",
//                         children: [
//                           e.jsxs("svg", {
//                             width: "120",
//                             height: "69",
//                             viewBox: "0 0 123 69",
//                             fill: "none",
//                             xmlns: "http://www.w3.org/2000/svg",
//                             children: [
//                               e.jsx("rect", {
//                                 x: "0.5",
//                                 y: "0.5",
//                                 width: "122",
//                                 height: "68",
//                                 rx: "7.5",
//                               }),
//                               e.jsx("rect", {
//                                 x: "0.5",
//                                 y: "0.5",
//                                 width: "122",
//                                 height: "68",
//                                 rx: "7.5",
//                                 stroke: "currentColor",
//                                 strokeDasharray: "2 2",
//                               }),
//                               e.jsx("path", {
//                                 d: "M62.5 26H57.8C56.1198 26 55.2798 26 54.638 26.327C54.0735 26.6146 53.6146 27.0735 53.327 27.638C53 28.2798 53 29.1198 53 30.8V39.2C53 40.8802 53 41.7202 53.327 42.362C53.6146 42.9265 54.0735 43.3854 54.638 43.673C55.2798 44 56.1198 44 57.8 44H67C67.93 44 68.395 44 68.7765 43.8978C69.8117 43.6204 70.6204 42.8117 70.8978 41.7765C71 41.395 71 40.93 71 40M69 31V25M66 28H72M60.5 31.5C60.5 32.6046 59.6046 33.5 58.5 33.5C57.3954 33.5 56.5 32.6046 56.5 31.5C56.5 30.3954 57.3954 29.5 58.5 29.5C59.6046 29.5 60.5 30.3954 60.5 31.5ZM64.99 34.9181L56.5311 42.608C56.0554 43.0406 55.8175 43.2568 55.7964 43.4442C55.7782 43.6066 55.8405 43.7676 55.9632 43.8755C56.1048 44 56.4263 44 57.0693 44H66.456C67.8951 44 68.6147 44 69.1799 43.7582C69.8894 43.4547 70.4547 42.8894 70.7582 42.1799C71 41.6147 71 40.8951 71 39.456C71 38.9717 71 38.7296 70.9471 38.5042C70.8805 38.2208 70.753 37.9554 70.5733 37.7264C70.4303 37.5442 70.2412 37.3929 69.8631 37.0905L67.0658 34.8527C66.6874 34.5499 66.4982 34.3985 66.2898 34.3451C66.1061 34.298 65.9129 34.3041 65.7325 34.3627C65.5279 34.4291 65.3486 34.5921 64.99 34.9181Z",
//                                 stroke: "currentColor",
//                                 strokeWidth: "1.5",
//                                 strokeLinecap: "round",
//                                 strokeLinejoin: "round",
//                               }),
//                             ],
//                           }),
//                           e.jsx("input", {
//                             type: "file",
//                             accept: "image/*",
//                             ref: g,
//                             onChange: u,
//                             style: { display: "none" },
//                           }),
//                         ],
//                       },
//                       "holder_upload"
//                     ),
//                     e.jsx(Y, {
//                       className: "text-sm font-semibold pt-2",
//                       children: "Click to Upload",
//                     }),
//                     e.jsx(ne, { children: "JPG, PNG, WEBP" }),
//                   ],
//                 }),
//                 e.jsx("div", { className: "sap" }),
//                 e.jsx("div", {
//                   ref: p,
//                   className: "background_list flex",
//                   children: j,
//                 }),
//               ],
//             }),
//           ],
//         }),
//         e.jsxs("div", {
//           ref: h,
//           className: "hidden",
//           children: [
//             e.jsxs("div", {
//               className: "flex justify-between pb-2",
//               children: [
//                 e.jsxs("div", {
//                   className: "flex gap-2 items-center",
//                   children: [
//                     e.jsx("button", {
//                       onMouseDown: S,
//                       className: "cursor-pointer",
//                       children: e.jsx("svg", {
//                         width: "24",
//                         height: "24",
//                         viewBox: "0 0 24 24",
//                         fill: "none",
//                         xmlns: "http://www.w3.org/2000/svg",
//                         children: e.jsx("path", {
//                           d: "M15 18L9 12L15 6",
//                           stroke: "currentColor",
//                           strokeWidth: "1.5",
//                           strokeLinecap: "round",
//                           strokeLinejoin: "round",
//                         }),
//                       }),
//                     }),
//                     e.jsx(Y, { className: "text-xl", children: T(G) }),
//                   ],
//                 }),
//                 e.jsx("div", {
//                   children: e.jsx("button", {
//                     onClick: v,
//                     className: "secondery",
//                     children: $,
//                   }),
//                 }),
//               ],
//             }),
//             e.jsx("div", { className: "background_list flex", children: V }),
//           ],
//         }),
//       ],
//     });
//   },




//   be = ({ efont: o, fonts: y }) => {
//     const a = r.useRef(null),
//       d = r.useRef(null),
//       s = r.useRef(null),
//       h = r.useRef(null),
//       g = r.useRef(null),
//       { font: p, setFont: f, drawing: z, setDrawing: D } = K(),
//       [F, M] = r.useState(p.align == "left" ? "sel" : ""),
//       [E, R] = r.useState(p.align == "center" ? "sel" : ""),
//       [V, P] = r.useState(p.align == "right" ? "sel" : ""),
//       [G, W] = r.useState(p.bold ? "sel" : ""),
//       [A, I] = r.useState(p.italic ? "sel" : "");
//     r.useEffect(() => {
//       if ((f((l) => ({ ...l, ...o })), o.color[0] == "")) {
//         const l = document.documentElement,
//           N = [
//             getComputedStyle(l).getPropertyValue("--secondary-color").trim(),
//             getComputedStyle(l).getPropertyValue("--text-color-400").trim(),
//           ];
//         f((C) => ({ ...C, color: N }));
//       }
//       M(o.align == "left" ? "sel" : ""),
//         R(o.align == "center" ? "sel" : ""),
//         P(o.align == "right" ? "sel" : ""),
//         W(o.bold ? "sel" : ""),
//         I(o.italic ? "sel" : "");
//     }, [o]);
//     const $ = () => {
//         a.current.style.display = "block";
//       },
//       U = () => {
//         a.current.style.display = "none";
//       },
//       w = (l) => {
//         const N = l.currentTarget.getAttribute("label"),
//           C = l.currentTarget.getAttribute("font"),
//           O = { title: N, file: C };
//         f((B) => ({ ...B, face: O, size: 200 })),
//           (a.current.style.display = "none");
//       },
//       t = () => {
//         D(!0), f((l) => ({ ...l, size: Math.max(l.size - 1, 10) }));
//       },
//       i = () => {
//         D(!0), f((l) => ({ ...l, size: Math.max(l.size + 1, 10) }));
//       },
//       u = (l) => {
//         const N = l.currentTarget.value;
//         f((C) => ({ ...C, color: [N, C.color[1]] }));
//       },
//       m = (l) => {
//         const N = l.currentTarget.value;
//         f((C) => ({ ...C, color: [C.color[0], N] }));
//       },
//       S = () => {
//         p.bold
//           ? (f((l) => ({ ...l, bold: !1 })), W(""))
//           : (f((l) => ({ ...l, bold: !0 })), W("sel"));
//       },
//       v = () => {
//         p.italic
//           ? (f((l) => ({ ...l, italic: !1 })), I(""))
//           : (f((l) => ({ ...l, italic: !0 })), I("sel"));
//       },
//       j = (l) => {
//         const N = l.currentTarget.getAttribute("alignment");
//         switch ((M(""), R(""), P(""), N)) {
//           case "left":
//             M("sel");
//             break;
//           case "center":
//             R("sel");
//             break;
//           case "right":
//             P("sel");
//             break;
//         }
//         f((C) => ({ ...C, align: N }));
//       },
//       n = [];
//     y.forEach((l) => {
//       n.push({ title: T(l.split("-").join(" ").split(".")[0]), file: l });
//     });
//     const c = e.jsxs("div", {
//         className: "fontface block",
//         onMouseLeave: U,
//         children: [
//           e.jsx("div", { ref: d, onMouseUp: $, children: p.face.title }),
//           e.jsx("span", {
//             onMouseUp: $,
//             children: e.jsx("svg", {
//               width: "14",
//               height: "8",
//               viewBox: "0 0 14 8",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M1 1L7 7L13 1",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("ul", {
//             ref: a,
//             id: "fontlist",
//             children: n.map((l) =>
//               e.jsx(
//                 "li",
//                 {
//                   onMouseDown: w,
//                   font: l.file,
//                   label: l.title,
//                   children: l.title,
//                 },
//                 l.file
//               )
//             ),
//           }),
//         ],
//       }),
//       x = e.jsxs("div", {
//         className: "fontsize block buttongroup",
//         children: [
//           e.jsx("button", {
//             ref: s,
//             onMouseUp: t,
//             className: "pointer",
//             disabled: z,
//             children: e.jsx("svg", {
//               width: "24",
//               height: "24",
//               viewBox: "0 0 24 24",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M5 12H19",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("span", { ref: g, className: "view", children: p.size }),
//           e.jsx("button", {
//             ref: h,
//             onMouseUp: i,
//             className: "pointer",
//             disabled: z,
//             children: e.jsx("svg", {
//               width: "24",
//               height: "24",
//               viewBox: "0 0 24 24",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M12 5V19M5 12H19",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//         ],
//       }),
//       L = e.jsxs("div", {
//         className: "fontcolor block",
//         children: [
//           e.jsx("span", { children: "Text Color" }),
//           e.jsx("span", {
//             className: "colorPicker",
//             style: { background: p.color[0] },
//             children: e.jsx("input", {
//               style: { opacity: 0, cursor: "pointer" },
//               type: "color",
//               value: p.color[0],
//               onChange: u,
//             }),
//           }),
//           e.jsx("span", {
//             className: "colorPicker",
//             style: { background: p.color[1] },
//             children: e.jsx("input", {
//               style: { opacity: 0, cursor: "pointer" },
//               type: "color",
//               value: p.color[1],
//               onChange: m,
//             }),
//           }),
//         ],
//       }),
//       _ = e.jsxs("div", {
//         className: "fontalign block",
//         children: [
//           e.jsx("span", {
//             className: "btn " + G,
//             onMouseDown: S,
//             children: e.jsx("svg", {
//               width: "28",
//               height: "28",
//               viewBox: "0 0 28 28",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M9 14H15.6667C17.5076 14 19 12.5076 19 10.6667C19 8.82573 17.5076 7.33334 15.6667 7.33334H9V14ZM9 14H16.5C18.3409 14 19.8333 15.4924 19.8333 17.3333C19.8333 19.1743 18.3409 20.6667 16.5 20.6667H9V14Z",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("span", {
//             className: "btn " + A,
//             onMouseDown: v,
//             children: e.jsx("svg", {
//               width: "28",
//               height: "28",
//               viewBox: "0 0 28 28",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M19.8334 7.33334H12.3334M15.6667 20.6667H8.16669M16.5 7.33334L11.5 20.6667",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("span", { className: "sap" }),
//           e.jsx("span", {
//             className: "btn " + F,
//             onMouseDown: j,
//             alignment: "left",
//             children: e.jsx("svg", {
//               width: "28",
//               height: "28",
//               viewBox: "0 0 28 28",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M17.3333 12.3333H6.5M20.6667 9H6.5M20.6667 15.6667H6.5M17.3333 19H6.5",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("span", {
//             className: "btn " + E,
//             onMouseDown: j,
//             alignment: "center",
//             children: e.jsx("svg", {
//               width: "28",
//               height: "28",
//               viewBox: "0 0 28 28",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M19 12.3333H9M21.5 9H6.5M21.5 15.6667H6.5M19 19H9",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//           e.jsx("span", {
//             className: "btn " + V,
//             onMouseDown: j,
//             alignment: "right",
//             children: e.jsx("svg", {
//               width: "28",
//               height: "28",
//               viewBox: "0 0 28 28",
//               fill: "none",
//               xmlns: "http://www.w3.org/2000/svg",
//               children: e.jsx("path", {
//                 d: "M21.5 12.3333H10.6666M21.5 9H7.33331M21.5 15.6667H7.33331M21.5 19H10.6666",
//                 stroke: "currentColor",
//                 strokeWidth: "1.5",
//                 strokeLinecap: "round",
//                 strokeLinejoin: "round",
//               }),
//             }),
//           }),
//         ],
//       });
//     return e.jsxs("div", { className: "font_editor", children: [c, x, L, _] });
//   },



//   He = ({ data: o }) => de(o.page),


//   Te = () => he();




// function Ee() {
//   const o = fe();
//   switch (o.page_type) {
//     case "alphabet":
//       return ke(o);
//     case "search":
//       return Ce(o);
//     case "quote":
//       return ye(o);
//   }
// }




// const ke = (o) => {
//     const y = [];
//     let a = [],
//       d = o.quotesTopics[0].c_name.toLowerCase().substring(0, 2),
//       s = 1;
//     o.quotesTopics.forEach((g, p) => {
//       const f = g.c_name.toLowerCase().substring(0, 2);
//       (g.c_name = T(g.c_name)),
//         s++,
//         d != f
//           ? (a.push(e.jsx("div", { className: "ghost-d" }, "a1-" + d + s)),
//             a.push(e.jsx("div", { className: "ghost-d" }, "b1-" + d + s)),
//             a.push(e.jsx("div", { className: "ghost-d" }, "c1-" + d + s)),
//             a.push(e.jsx("div", { className: "ghost-d" }, "d1-" + d + s)),
//             a.push(e.jsx("div", { className: "ghost-d" }, "e1-" + d + s)),
//             y.push(
//               e.jsxs(
//                 "div",
//                 {
//                   children: [
//                     e.jsxs(
//                       "h1",
//                       {
//                         className: "text-xl title pt-8",
//                         children: [
//                           "Two letter Quotes start with - ",
//                           d.toUpperCase(),
//                         ],
//                       },
//                       "Header_" + s
//                     ),
//                     e.jsxs(
//                       "span",
//                       {
//                         className: "text-sm subtitle",
//                         children: [
//                           "Discover inspirational quotes starting with two letter ",
//                           e.jsx("q", { children: d }),
//                         ],
//                       },
//                       "sHeader_" + s
//                     ),
//                     e.jsx(
//                       Q,
//                       {
//                         className: "flex flex-wrap justify-between gap-4",
//                         children: a,
//                       },
//                       "blet_" + d + s
//                     ),
//                   ],
//                 },
//                 "goupBoxContainer_" + d
//               )
//             ),
//             (a = []),
//             (d = f),
//             a.push(
//               e.jsx(
//                 J,
//                 {
//                   className: "popular_hot_tag",
//                   name: g.c_name,
//                   subName: "Quotes",
//                   title: g.c_name + " Quote topics",
//                   link: "/quotes/" + g.c_alias,
//                   type: "primary",
//                 },
//                 "let_" + d + s
//               )
//             ))
//           : a.push(
//               e.jsx(
//                 J,
//                 {
//                   className: "popular_hot_tag",
//                   name: g.c_name,
//                   subName: "Quotes",
//                   title: g.c_name + " Quote topics",
//                   link: "/quotes/" + g.c_alias,
//                   type: "primary",
//                 },
//                 "let_" + d + s
//               )
//             );
//     });
//     const h = [
//       { value: "Home", link: "/", title: "Quotend Homepage" },
//       { value: "Quotes", link: "/quotes", title: "All Quotes Topics" },
//       {
//         value: _e(o.alphabet),
//         link: "/quotes/start-with-" + o.alphabet,
//         title: "Quotes topic start with - " + o.alphabet,
//       },
//     ];
//     return e.jsxs(
//       "div",
//       {
//         className: "body container p-6 mx-auto",
//         children: [
//           e.jsx(le, { blinks: h }, "BreadCrumbs"),
//           e.jsx("div", { className: "p-2" }, "groupBoxSap"),
//           e.jsx("div", { children: y }, "groupBox"),
//         ],
//       },
//       "page_quote_with_letter_pages"
//     );
//   },




//   Ce = (o) => {
//     const y = [],
//       a = [];
//     o.Quotes.forEach((h) => {
//       const g = "/quotes/" + ge(h.author.a_alias, h.q_quote, h.q_id);
//       h.q_tag.split(", ").map((p) => {
//         (p = p
//           .replace(/(\r\n|\n|\r)/g, "")
//           .split(" ")
//           .join("")),
//           a.indexOf(p) == -1 && a.push(p);
//       }),
//         y.push(
//           e.jsx(
//             Q,
//             {
//               className: "quote_list_box",
//               children: e.jsx(
//                 re,
//                 {
//                   author: h.author.a_name,
//                   authorLink: "/authors/" + h.author.a_alias,
//                   title: "Motivational",
//                   quote: h.q_quote,
//                   quoteLink: g,
//                 },
//                 "pageQuote_" + h.q_id
//               ),
//             },
//             "pageQuoteBox_" + h.q_id
//           )
//         );
//     });
//     const d = [];
//     a.map((h) => {
//       d.push(
//         e.jsx(
//           J,
//           {
//             className: "popular_tag",
//             title: "Topics of " + h + " quotes",
//             name: h,
//             link: "/quotes/" + h.toLowerCase(),
//             type: "primary",
//           },
//           "tags_" + h
//         )
//       );
//     });
//     const s = [
//       { value: "Home", link: "/", title: "Quotend Homepage" },
//       { value: "Quotes", link: "/quotes", title: "All Quotes Topics" },
//       {
//         value: T(o.slug),
//         link: "/quotes/" + o.slug,
//         title: o.slug + " quotes topic ",
//       },
//     ];
//     return e.jsxs(
//       "div",
//       {
//         className: "body container p-6 mx-auto",
//         children: [
//           e.jsx(le, { blinks: s }),
//           e.jsxs(
//             "h1",
//             {
//               className: "text-xl title pt-8",
//               children: [
//                 T(o.slug),
//                 " Quotes - ",
//                 ae(o.tag.c_semantics),
//                 " Sayings",
//               ],
//             },
//             "Header"
//           ),
//           e.jsxs(
//             "span",
//             {
//               className: "text-sm subtitle",
//               children: [
//                 T(o.slug),
//                 " quotes for ",
//                 ae(o.tag.c_semantics).toLowerCase(),
//               ],
//             },
//             "sHeader_"
//           ),
//           e.jsx("div", {
//             className:
//               "author_page_quote flex flex-wrap justify-between gap-y-6 pb-8",
//             children: y,
//           }),
//           e.jsx(pe, {
//             total: Math.ceil(o.totalCount / 20),
//             current: 0,
//             everyPageDataCount: 20,
//             thisPageDataCount: o.Quotes.length,
//             totalPageDataCount: o.totalCount,
//             link: "/quotes/" + o.slug,
//             valuePrefix: "",
//             titlePrefix: "",
//             showNext: !1,
//             showPrev: !1,
//             showLimit: 3,
//             showLast: !0,
//             showFirst: !0,
//             summary:
//               "[TOTAL] " +
//               T(o.slug) +
//               " Quotes [START] to [END] out of [SUBTOTAL]",
//           }),
//           e.jsxs("h2", {
//             className: "text-xl title pt-8",
//             children: ["Related Topics from ", T(o.slug), "’s Quotes"],
//           }),
//           e.jsxs("span", {
//             className: "text-sm subtitle",
//             children: [
//               "Here are some inspirational and thought-provoking topics related to ",
//               T(o.slug),
//               "’s brainy quotes.",
//             ],
//           }),
//           e.jsx(Q, {
//             className: "releted_tag flex flex-wrap justify-between gap-4",
//             children: d,
//           }),
//         ],
//       },
//       "page_quotes_pages"
//     );
//   },




//   ye = (o) => {
//     const y = o.backgrounds,
//       a = o.quote,
//       d = [];
//     a.q_tag.split(", ").forEach((h) => {
//       d.push({ name: h, link: "/quotes/" + h });
//     });
//     const s = ["", ""];



//     return e.jsxs(
//       "div",
//       {
//         className: "body container p-6 mx-auto",
//         children: [
//           e.jsxs(we, {


//             quote: a.q_quote,
//             author: a.author.a_name,



//             children: [
//               e.jsxs(Q, {
//                 className: "p-0",
//                 children: [
//                   e.jsx(je, { width: "100", height: "200" }),
//                   e.jsx("div", {
//                     className: "p-2",
//                     children: e.jsx(be, {
//                       efont: {
//                         face: {
//                           title: "Handlee Regular",
//                           file: "handlee-regular.ttf",
//                         },
//                         size: 200,
//                         align: "center",
//                         color: s,
//                         borderColor: "#00ffff",
//                         borderSize: 0,
//                         shadowColor: "#000000",
//                         letterSpacing: 0,
//                         lineSpacing: 0,
//                         bold: !1,
//                         italic: !1,
//                       },
//                       fonts: o.fonts,
//                     }),
//                   }),
//                 ],
//               }),
//               e.jsx("div", { className: "p-2" }),
//               e.jsx(Q, {
//                 children: e.jsx(ve, {
//                   ebackground: {
//                     type: "image",
//                     color: "",
//                     src: "/images/background/floral/Floral-13.jpg",
//                     width: 1800,
//                     height: "auto",
//                     position: "CC",
//                     fillType: "cover",
//                     authorImage: "/images/author/" + a.author.a_image,
//                     authorImageDisplay: "L_GRADIENT",
//                   },
//                   backgrounds: y,
//                 }),
//               }),
//             ],
//           }),
//           e.jsx("div", { className: "p-4" }),
//           e.jsx("div", { className: "p-4" }),
//           e.jsx(Q, {
//             children: e.jsx(me, {
//               image: a.author.a_image.split(".jpg").join("_thumb.jpg"),
//               className: "author_profile",
//               name: a.author.a_name,
//               nationality: a.author.nationality,
//               alias: a.author.a_alias,
//               birth_day: a.author.birth_day,
//               birth_month: a.author.birth_month,
//               birth_year: a.author.birth_year,
//               death_day: a.author.death_day,
//               death_month: a.author.death_month,
//               death_year: a.author.death_year,
//             }),
//           }),
//           e.jsx("div", { className: "p-4" }),
//           e.jsx(Q, {
//             children: e.jsx(
//               re,
//               {
//                 author: a.author.a_name,
//                 authorLink: "/authors/" + a.author.a_alias,
//                 title: "Motivational",
//                 quote: a.q_quote,
//               },
//               "pageQuote_" + a.q_id
//             ),
//           }),
//           e.jsx("div", { className: "p-4" }),
//           e.jsx(Q, { children: e.jsx(xe, { tag: d }) }),
//         ],
//       },
//       "page_quote_detail_page"
//     );




//   },





//   _e = (o) =>
//     ({
//       a: "Aspire Achieve and Awaken",
//       b: "Build Believe and Bloom",
//       c: "Create Connect and Cultivate",
//       d: "Dream Design and Discover",
//       e: "Empower Elevate and Explore",
//       f: "Feel Focus and Flourish",
//       g: "Grow Give and Grasp",
//       h: "Hope Harness and Honor",
//       i: "Inspire Imagine and Illuminate",
//       j: "Journey Jumpstart and Join",
//       k: "Kindle Know and Keep",
//       l: "Learn Lead and Lift",
//       m: "Manifest Motivate and Move",
//       n: "Nurture Navigate and Notice",
//       o: "Open Observe and Offer",
//       p: "Pursue Perceive and Progress",
//       q: "Question Quicken and Quiet",
//       r: "Reflect Reach and Resonate",
//       s: "Speak Shine and Shape",
//       t: "Think Transform and Thrive",
//       u: "Understand Uncover and Uplift",
//       v: "Visualize Value and Venture",
//       w: "Wield Wisdom and Wit",
//       x: "Express Explore and Excel",
//       y: "Yearn Yield and Yoke",
//       z: "Zoom Zen and Zeal",
//     }[o]);


// export { Ee as default, Te as links, He as meta };
