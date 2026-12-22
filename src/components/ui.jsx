import { useEffect, useRef, useId } from "react";
import JXG from "jsxgraph";
import katex from "katex";
export const Tex = ({ children = "" }) => (
  <span>
    {children
      .split("$")
      .map((s, i) =>
        i % 2 ? (
          <span
            key={i}
            dangerouslySetInnerHTML={{
              __html: katex.renderToString(s, { throwOnError: false }),
            }}
          />
        ) : (
          s
        ),
      )}
  </span>
);
export function Board({ box, setup, axis = true, className = "h-72" }) {
  const id = "b" + useId().replace(/:/g, ""),
    ref = useRef();
  useEffect(() => {
    const b = JXG.JSXGraph.initBoard(id, {
      boundingbox: box,
      axis,
      showCopyright: false,
      showNavigation: false,
      keepaspectratio: false,
    });
    ref.current = setup(b);
    const o = new ResizeObserver(() => {
      const e = document.getElementById(id);
      if (e) {
        b.resizeContainer(e.clientWidth, e.clientHeight, true);
        b.fullUpdate();
      }
    });
    o.observe(document.getElementById(id));
    return () => {
      o.disconnect();
      JXG.JSXGraph.freeBoard(b);
    };
  }, []);
  return <div id={id} className={"jxgbox w-full touch-none " + className} />;
}
// graph : {type:"polynome",coeffs:[c0,c1,c2]} | {type:"sin"} | {type:"triangle"}
export function Graph({ graph }) {
  if (!graph) return null;
  return (
    <Board
      key={JSON.stringify(graph)}
      box={[-6, 6, 6, -6]}
      setup={(b) => {
        if (graph.type === "triangle") {
          const p = [
            [-3, -2],
            [4, -1],
            [0, 4],
          ].map((c, i) => b.create("point", c, { name: "ABC"[i] }));
          b.create("polygon", p);
          b.create("circumcircle", p);
          return;
        }
        const f =
          graph.type === "sin"
            ? Math.sin
            : (x) =>
                (graph.coeffs || [0, 1]).reduce((s, c, i) => s + c * x ** i, 0);
        const c = b.create("functiongraph", [f], {
          strokeWidth: 3,
          strokeColor: "#5b7cff",
        });
        const g = b.create("glider", [1, f(1), c], { name: "M" });
        b.create("tangent", [g], { strokeColor: "#a78bfa", dash: 2 });
        b.create("text", [
          -5.5,
          5,
          () => `M(${g.X().toFixed(2)} ; ${g.Y().toFixed(2)})`,
        ]);
      }}
    />
  );
}
