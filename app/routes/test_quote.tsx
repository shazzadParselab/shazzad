// import { j as t } from "./jsx-runtime-0DLF9kdB.js";
// import { r as T } from "./components--kHZOOue.js";
// import { T as re } from "./Functions-BM3d8Yun.js";
// const we = ({ tag: h }) =>
//   t.jsx("div", {
//     className: "quote-tags",
//     children: h.map((i, r) =>
//       t.jsx(re, { link: i.link, name: i.name, className: "quote-tag" }, r)
//     ),
//   });
// async function ae(h) {
//   return (
//     await (
//       await fetch("/upload-image-to-share", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ image: h }),
//       })
//     ).json()
//   ).url;
// }
// const fe = ({ media: h = [] }) => {
//     var i = "";
//     const r = () => {
//       var s;
//       i =
//         (s = document.getElementById("TodaysQuoteBanner")) == null
//           ? void 0
//           : s.getAttribute("src");
//       const l = document.createElement("a");
//       (l.href = i), (l.download = "quotend.com.png"), l.click();
//     };
//     function d(l) {
//       var s;
//       return (s = document.getElementById("TodaysQuoteBanner")) == null
//         ? void 0
//         : s.getAttribute("src");
//     }
//     async function b(l) {
//       const s = d(),
//         p = await ae(s);
//       console.log(p), j(p);
//     }
//     function j(l) {
//       const s = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
//         l
//       )}`;
//       window.open(s, "_blank", "width=600,height=400");
//     }
//     const a = () => {
//       var l;
//       (i =
//         (l = document.getElementById("TodaysQuoteBanner")) == null
//           ? void 0
//           : l.getAttribute("src")),
//         open("https://twitter.com/intent/tweet?url=https://quotend.com");
//     };
//     return t.jsxs("div", {
//       className: "social-buttons",
//       children: [
//         t.jsx("span", {
//           type: "a",
//           className: "social-button",
//           onClick: r,
//           children: t.jsx("svg", {
//             xmlns: "http://www.w3.org/2000/svg",
//             x: "0px",
//             y: "0px",
//             viewBox: "0 0 6073.499 4049",
//             children: t.jsx("path", {
//               d: `M4899.289,1528.498C4727.206,657.963,3957.896,0,3036.75,0
//                     c-728.82,0-1366.537,415.023-1680.334,1022.373C597.228,1103.353,0,1751.193,0,2530.625C0,3370.792,678.207,4049,1518.375,4049
//                     h3289.811c698.453,0,1265.313-566.86,1265.313-1265.313C6073.499,2115.602,5557.251,1568.988,4899.289,1528.498z
//                     M4302.062,2277.562L3036.75,3542.875L1771.437,2277.562h759.187V1265.313h1012.251v1012.249H4302.062z`,
//             }),
//           }),
//         }),
//         t.jsx("span", {
//           type: "a",
//           className: "social-button facebook",
//           onClick: b,
//           children: t.jsx("svg", {
//             viewBox: "0 0 49.652 49.652",
//             xmlns: "http://www.w3.org/2000/svg",
//             children: t.jsx("g", {
//               children: t.jsx("g", {
//                 children: t.jsx("path", {
//                   fill: "#1877F2",
//                   d: "m24.826 0c-13.689 0-24.826 11.137-24.826 24.826 0 13.688 11.137 24.826 24.826 24.826 13.688 0 24.826-11.138 24.826-24.826 0-13.689-11.136-24.826-24.826-24.826zm6.174 25.7h-4.039v14.396h-5.985s0-7.866 0-14.396h-2.845v-5.088h2.845v-3.291c0-2.357 1.12-6.04 6.04-6.04l4.435.017v4.939s-2.695 0-3.219 0-1.269.262-1.269 1.386v2.99h4.56z",
//                 }),
//               }),
//             }),
//           }),
//         }),
//         t.jsx("span", {
//           type: "a",
//           onClick: a,
//           className: "social-button twitter",
//           children: t.jsx("svg", {
//             enableBackground: "new 0 0 1227 1227",
//             viewBox: "0 0 1227 1227",
//             xmlns: "http://www.w3.org/2000/svg",
//             children: t.jsxs("g", {
//               children: [
//                 t.jsx("path", {
//                   fill: "#1D9BF0",
//                   d: "m613.5 0c-338.815 0-613.5 274.685-613.5 613.5s274.685 613.5 613.5 613.5 613.5-274.685 613.5-613.5-274.685-613.5-613.5-613.5z",
//                 }),
//                 t.jsx("path", {
//                   fill: "#000000",
//                   d: "m680.617 557.98 262.632-305.288h-62.235l-228.044 265.078-182.137-265.078h-210.074l275.427 400.844-275.427 320.142h62.239l240.82-279.931 192.35 279.931h210.074l-285.641-415.698zm-335.194-258.435h95.595l440.024 629.411h-95.595z",
//                 }),
//               ],
//             }),
//           }),
//         }),
//         t.jsx("span", {
//           type: "a",
//           href: "https://www.linkedin.com/sharing/share-offsite/?url=https://www.example.com",
//           target: "_blank",
//           className: "social-button linkedin",
//           children: t.jsx("svg", {
//             viewBox: "0 0 152 152",
//             xmlns: "http://www.w3.org/2000/svg",
//             children: t.jsx("g", {
//               children: t.jsx("g", {
//                 children: t.jsx("path", {
//                   fill: "#0077B5",
//                   d: "m76 0a76 76 0 1 0 76 76 76 76 0 0 0 -76-76zm-22.1 116h-16.58v-53.41h16.58zm-8.3-60.7a9.65 9.65 0 1 1 9.61-9.7 9.68 9.68 0 0 1 -9.61 9.7zm70.4 60.7h-16.57v-26c0-6.2-.12-14.15-8.62-14.15s-10 6.74-10 13.7v26.45h-16.51v-53.41h15.91v7.28h.23c2.21-4.2 7.62-8.63 15.69-8.63 16.78 0 19.87 11.06 19.87 25.42z",
//                 }),
//               }),
//             }),
//           }),
//         }),
//         t.jsx("span", {
//           type: "a",
//           href: "https://www.pinterest.com/pin/create/button/?url=https://www.example.com&media=https://www.example.com/image.jpg&description=Inspiring%20quote",
//           target: "_blank",
//           className: "social-button pinterest",
//           children: t.jsx("svg", {
//             viewBox: "0 0 60 60",
//             xmlns: "http://www.w3.org/2000/svg",
//             children: t.jsx("g", {
//               fill: "none",
//               fillRule: "evenodd",
//               children: t.jsxs("g", {
//                 children: [
//                   t.jsx("path", {
//                     d: "m30 60c16.5685433 0 30-13.4314567 30-30s-13.4314567-30-30-30-30 13.4314567-30 30 13.4314567 30 30 30z",
//                     fill: "#E60023",
//                   }),
//                   t.jsx("path", {
//                     d: "m32.7594534 39.0844011c6.6056073 0 11.0867004-6.1473518 11.0867004-14.3760905 0-6.2204093-5.1628578-12.0160029-13.0074213-12.0160029-9.7623395 0-14.6848863 7.1452029-14.6848863 13.1034471 0 3.6077773 1.3370243 6.8174965 4.2077983 8.0137753.4703145.1960225.8917422.0063136 1.0286842-.5249316.0936506-.3682939.3201201-1.2972966.4184827-1.6836294.1378254-.5261342.0848156-.7104315-.2950878-1.1692205-.8269525-.9975504-1.3546943-2.2864289-1.3546943-4.1140687 0-5.3004261 3.8829662-10.0455552 10.115738-10.0455552 5.5162564 0 8.5492991 3.4409176 8.5492991 8.0384284 0 6.0478374-2.621628 11.1522409-6.5146071 11.1522409-2.15043 0-3.7580987-1.814712-3.2433149-4.0401092.6163859-2.657128 1.8144069-5.5259122 1.8144069-7.4440472 0-1.7160994-.9026387-3.1492889-2.7715279-3.1492889-2.1978442 0-3.9627753 2.3216047-3.9627753 5.4300055 0 1.9797678.6564377 3.3191551.6564377 3.3191551s-2.249087 9.7268682-2.6440099 11.4297391c-.3581105 1.5507429-.4117092 3.255117-.3613499 4.6955221.1504888 1.2921856 1.4021086 2.3444539 2.4879255.9268981.7633408-1.2455851 1.5841088-2.818576 2.0087761-4.3951747.2532689-.9329111 1.4459889-5.7655287 1.4459889-5.7655287.7147485 1.3901968 2.8012722 2.6144359 5.0194369 2.6144359z",
//                     fill: "#000000",
//                   }),
//                 ],
//               }),
//             }),
//           }),
//         }),
//         t.jsx("span", {
//           type: "a",
//           href: "https://www.instagram.com/share?text=Check%20out%20this%20amazing%20content%20https://www.example.com",
//           target: "_blank",
//           className: "social-button instagram",
//           children: t.jsx("svg", {
//             clipRule: "evenodd",
//             fillRule: "evenodd",
//             imageRendering: "optimizeQuality",
//             shapeRendering: "geometricPrecision",
//             textRendering: "geometricPrecision",
//             viewBox: "0 0 512 512",
//             xmlns: "http://www.w3.org/2000/svg",
//             children: t.jsx("g", {
//               children: t.jsx("path", {
//                 fill: "#E4405F",
//                 d: "m256 0c141.39 0 256 114.61 256 256s-114.61 256-256 256-256-114.61-256-256 114.61-256 256-256zm-53.56 126.87c-48.16 2.2-73.46 29.3-75.56 75.57-1.6 35.03-1.6 72.09 0 107.12 2.1 46.27 27.4 73.37 75.56 75.57 35.04 1.59 72.09 1.59 107.13 0 46.27-2.12 73.36-27.38 75.56-75.57 1.59-35.04 1.59-72.07 0-107.12-2.16-47.16-28.4-73.41-75.56-75.57-35.04-1.59-72.09-1.59-107.13 0zm106.06 23.39c34.99 1.59 51.66 18.25 53.24 53.25 1.58 34.3 1.58 70.68 0 104.98-1.63 36.01-19.16 51.7-53.24 53.25-34.32 1.57-70.67 1.57-104.99 0-34.09-1.55-51.61-17.24-53.25-53.25-1.57-34.3-1.57-70.68 0-104.98 1.55-34.1 17.25-51.61 53.25-53.25 34.32-1.57 70.67-1.57 104.99 0zm-52.5 149.04c-23.91 0-43.3-19.38-43.3-43.3.01-23.92 19.39-43.3 43.3-43.3 23.92 0 43.31 19.38 43.31 43.3 0 23.91-19.39 43.3-43.31 43.3zm0-110.01c-36.83 0-66.71 29.87-66.71 66.71s29.87 66.71 66.71 66.71c36.85 0 66.71-29.87 66.71-66.71s-29.86-66.71-66.71-66.71zm84.94-2.64c0 8.61-6.98 15.6-15.59 15.6-8.62 0-15.59-6.98-15.59-15.59s6.97-15.59 15.59-15.59c8.61 0 15.59 6.98 15.59 15.58z",
//               }),
//             }),
//           }),
//         }),
//       ],
//     });
//   },
//   ie = (
//     h,
//     i,
//     r,
//     d = "hfix",
//     b = 1e3,
//     j = 1e3,
//     a = !0,
//     l = !0,
//     s = "",
//     p = "N"
//   ) => {
//     const m = T.useRef(null),
//       [B, I] = T.useState(null),
//       [q, Q] = T.useState(null),
//       [$, L] = T.useState(null),
//       [A, de] = T.useState(120),
//       _ = (c, u) => {
//         if (m.current) {
//           const y = m.current,
//             e = y.getContext("2d", { willReadFrequently: !0 });
//           var w = b,
//             f = j,
//             n = c.width,
//             o = c.height,
//             C = n / o;
//           switch (d) {
//             case "wfix":
//               (n = w), (o = a ? w / C : o > f ? f : o);
//               break;
//             case "hfix":
//               (o = f), (n = a ? f * C : n > w ? w : n);
//               break;
//             case "whfix":
//               a
//                 ? n / w > o / f
//                   ? ((n = w), (o = w / C))
//                   : ((o = f), (n = f * C))
//                 : ((n = w), (o = f));
//               break;
//           }
//           (y.width = n), (y.height = o);
//           const K = new FontFace("Handlee", "url(/fonts/handlee-regular.ttf)");
//           var N = A;
//           K.load().then(function (Z) {
//             document.fonts.add(Z);
//             const z = J(i);
//             N = G(e, z, n * 0.9, o * 0.9);
//             const k = N * 1.2;
//             var H = (z.length + 2) * k,
//               W = 0,
//               P = 0;
//             if (l) {
//               var D = H * 1.111111;
//               (P = (o - D) / 2), (o = D);
//             }
//             if ((e == null || e.clearRect(0, 0, n, o), a)) {
//               var v = c.width / n;
//               e.drawImage(c, W * v, P * v, n * v, o * v, 0, 0, n, o);
//             } else e.drawImage(c, 0, 0, c.width, c.height, 0, 0, n, o);
//             const O = document.documentElement,
//               ee = getComputedStyle(O).getPropertyValue("--bg-color").trim(),
//               U = getComputedStyle(O)
//                 .getPropertyValue("--text-color-400")
//                 .trim(),
//               te = getComputedStyle(O)
//                 .getPropertyValue("--secondary-color")
//                 .trim(),
//               M = [ee, te],
//               R = n / 2,
//               oe = o / 2;
//             var S =
//               e == null
//                 ? void 0
//                 : e.createRadialGradient(
//                     n * 0.25,
//                     o * 0.25,
//                     n / 8,
//                     n * 0.5,
//                     o * 0.5,
//                     n / 1.85
//                   );
//             S == null || S.addColorStop(0, "#00000000"),
//               S == null || S.addColorStop(1, M[0]),
//               (e.fillStyle = S),
//               e == null || e.rect(0, 0, n, o),
//               e == null || e.fill();
//             const g = e == null ? void 0 : e.createLinearGradient(0, 0, n, 0),
//               x = e == null ? void 0 : e.createLinearGradient(0, 0, n, 0);
//             g == null || g.addColorStop(0, U),
//               g == null || g.addColorStop(0.5, "#ffffff33"),
//               g == null || g.addColorStop(1, U),
//               x == null || x.addColorStop(0, "#ffffff00"),
//               x == null || x.addColorStop(0.5, M[1]),
//               x == null || x.addColorStop(1, "#ffffff00"),
//               (e.textAlign = "center"),
//               (e.textBaseline = "middle"),
//               (e.font = `${N / 3}px Handlee`),
//               (e.fillStyle = "#cccccc");
//             var ne = e.measureText(r).width,
//               E = k * (z.length + 1);
//             e == null || e.fillText(r, R, k * 0.9 + E - N / 3 / 2),
//               e == null ||
//                 e.drawImage(u, 0, 0, 500, 500, R - E - ne / 2, k * 0.9, E, E),
//               (e.font = `${N}px Handlee`),
//               (e.textAlign = "center"),
//               (e.textBaseline = "middle"),
//               (e.fillStyle = g),
//               (e.strokeStyle = x),
//               (e.shadowColor = "black"),
//               (e.shadowOffsetX = 3),
//               (e.shadowOffsetY = 3),
//               (e.shadowBlur = 5),
//               z.forEach((F, le) => {
//                 const V = oe + (0.5 + le - z.length / 2) * k;
//                 e.fillText(F, R, V), e.strokeText(F, R, V);
//               });
//             const se = e == null ? void 0 : e.getImageData(0, 0, n, o);
//             (y.width = n),
//               (y.height = o),
//               e.clearRect(0, 0, n, o),
//               e == null || e.putImageData(se, 0, 0),
//               Q(n),
//               L(o),
//               I(y.toDataURL("image/webp")),
//               s != "" && p == "N" && ce(y, s);
//           });
//         }
//       },
//       Y = async () => {
//         s != "" && p == "Y" ? (I(s), Q("100%"), L("100%")) : X();
//       },
//       X = () => {
//         const c = new Image();
//         (c.src = "/images/author/pen.svg"),
//           (c.crossOrigin = "Anonymous"),
//           (c.onload = () => {
//             const u = new Image();
//             (u.src = h),
//               (u.crossOrigin = "Anonymous"),
//               (u.onload = () => {
//                 _(u, c);
//               });
//           });
//       },
//       J = (c, u) => c.split("\\n"),
//       G = (c, u, w, f) => {
//         var n = 999999,
//           o = 120;
//         u.forEach((y) => {
//           for (; n > w && o > 10; )
//             (o -= 1), (c.font = `${o}px Handlee`), (n = c.measureText(y).width);
//           (o += 1), (n = 999999);
//         }),
//           (o -= 1);
//         for (var C = o * 1.2, N = u.length * C; N > f && o > 10; )
//           (o -= 1),
//             (c.font = `${o}px Arial`),
//             (C = o * 1.2),
//             (N = u.length * C);
//         return o;
//       };
//     return (
//       T.useEffect(() => {
//         Y();
//       }, [h, i, A]),
//       t.jsxs("div", {
//         style: { textAlign: "center" },
//         children: [
//           t.jsx("canvas", { ref: m, style: { display: "none" } }),
//           B &&
//             t.jsxs("div", {
//               className: "flex justify-center",
//               children: [
//                 t.jsx("img", {
//                   id: "TodaysQuoteBanner",
//                   width: q,
//                   height: $,
//                   src: B,
//                   alt: i,
//                   style: { maxWidth: "100%", height: "auto" },
//                 }),
//                 t.jsx("br", {}),
//               ],
//             }),
//         ],
//       })
//     );
//   };
// async function ce(h, i) {
//   const r = await new Promise((j) => h.toBlob(j, "image/webp", 0.8)),
//     d = new FormData();
//   if (
//     (d.append("image", r, i),
//     (await fetch("/upload-quote-image", { method: "POST", body: d })).ok)
//   )
//     console.log("Banner uploaded successfully.");
//   else throw new Error("Failed to upload banner");
// }
// function he(h, i = 7) {
//   const r = h.trim().split(/\s+/),
//     d = r.join("").length,
//     b = Math.max(2, Math.min(Math.ceil(d / 30), i)),
//     j = Math.ceil(d / b),
//     a = [];
//   let l = "";
//   for (let s = 0; s < r.length; s++) {
//     const p = r[s],
//       m = l.length ? l + " " + p : p,
//       B = /[.,;:]$/.test(p);
//     m.length >= j && (B || m.length >= j + 10)
//       ? (a.push(m), (l = ""))
//       : ((l = m), m.length);
//   }
//   if ((l && a.push(l), a.length === 1)) {
//     const s = Math.floor(r.length / 2);
//     (a.length = 0),
//       a.push(r.slice(0, s).join(" ")),
//       a.push(r.slice(s).join(" "));
//   }
//   return a;
// }
// const ge = ({
//   quote: h,
//   quoteLink: i,
//   author: r = "",
//   authorLink: d,
//   authorPretext: b,
//   authorImage: j = "",
//   backgroundImage: a = "N",
//   drawType: l = "wfix",
//   loadFromSaved: s = "",
//   loadFromSavedExists: p = "N",
//   children: m,
//   quoteText: B = !0,
// }) => {
//   h = h.split("&#39;").join("'");
//   const I = he(h).join("\\n");
//   a = a == "" ? "/images/background/floral/Floral-13.jpg" : a;
//   const q = a == "N" ? [] : ie(a, I, r, l, 2460, 1e3, !0, !0, s, p);
//   return t.jsx("section", {
//     className: "quote-module-container",
//     children: t.jsxs("article", {
//       className: "quote",
//       children: [
//         q,
//         m,
//         B
//           ? t.jsxs("div", {
//               className: "flex flex-col items-center p-4",
//               children: [
//                 t.jsx("blockquote", {
//                   className: "quotext",
//                   children: t.jsx("a", {
//                     href: i,
//                     rel: "noopener noreferrer",
//                     className: "author-link",
//                     children: t.jsx("q", {
//                       cite: i,
//                       children: h.split("\\n").join(""),
//                     }),
//                   }),
//                 }),
//                 r != ""
//                   ? t.jsxs("div", {
//                       className: "quoteauthor",
//                       children: [
//                         t.jsx("span", { children: b }),
//                         t.jsx("cite", {
//                           children: t.jsx("a", {
//                             href: d,
//                             rel: "noopener noreferrer",
//                             className: "author-link",
//                             children: r,
//                           }),
//                         }),
//                       ],
//                     })
//                   : "",
//               ],
//             })
//           : "",
//       ],
//     }),
//   });
// };
// export { ge as Q, fe as S, we as T };
