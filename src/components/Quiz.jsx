import { useState, useEffect } from "react";
import { Tex, Graph } from "./ui";
const norm = (s) =>
  String(s ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s/g, "")
    .replace(",", ".");
export default function Quiz({ data, id, timed }) {
  const [a, setA] = useState({}),
    [done, setDone] = useState(false),
    [go, setGo] = useState(!timed),
    [end, setEnd] = useState(),
    [left, setLeft] = useState((data.duration || 0) * 60);
  const total = data.questions.reduce((s, q) => s + q.points, 0);
  const [self, setSelf] = useState({});
  const ok = (q, i) =>
    q.type === "redaction"
      ? !!self[i]
      : [].concat(q.answer).some((x) => norm(x) === norm(a[i]));
  const score = data.questions.reduce(
    (s, q, i) => s + (ok(q, i) ? q.points : 0),
    0,
  );
  useEffect(() => {
    if (!end || done) return;
    const t = setInterval(() => {
      const r = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(r);
      if (!r) setDone(true);
    }, 500);
    return () => clearInterval(t);
  }, [end, done]);
  useEffect(() => {
    if (done) {
      const r = JSON.parse(sessionStorage.getItem("results") || "{}");
      r[id] = { title: data.title, score, total, exam: !!timed };
      sessionStorage.setItem("results", JSON.stringify(r));
    }
  }, [done, score]);
  if (!go)
    return (
      <div className="card space-y-3">
        <p>
          {data.questions.length} questions, {total} points, {data.duration}{" "}
          minutes, année {data.year}. Le minuteur démarre au clic et la copie
          est rendue à la fin du temps.
        </p>
        <button
          className="btn"
          onClick={() => {
            setGo(true);
            setEnd(Date.now() + data.duration * 60000);
          }}
        >
          Commencer l’examen ({data.duration} min)
        </button>
      </div>
    );
  return (
    <div className="space-y-4">
      {timed && !done && (
        <p className="sticky top-20 z-10 card font-bold" role="timer">
          Temps restant : {Math.floor(left / 60)}:
          {String(left % 60).padStart(2, "0")}
        </p>
      )}
      {timed && (
        <nav className="flex flex-wrap gap-2">
          {data.questions.map((_, i) => (
            <button
              key={i}
              className="card !px-4 !py-2"
              onClick={() =>
                document
                  .getElementById("q" + i)
                  .scrollIntoView({ behavior: "smooth", block: "center" })
              }
            >
              {i + 1}
            </button>
          ))}
        </nav>
      )}
      {data.questions.map((q, i) => (
        <div key={i}>
          <fieldset id={"q" + i} className="card space-y-3" disabled={done}>
            <p className="font-semibold">
              <Tex>{q.q}</Tex> ({q.points} pts)
            </p>
            <Graph graph={q.graph} />
            {q.image && <img src={q.image} alt="" />}
            {q.type === "redaction" ? (
              <textarea
                className="field !w-full"
                aria-label="Votre rédaction"
                rows="3"
              />
            ) : q.type === "texte" ? (
              <input
                className="field"
                aria-label="Votre réponse"
                value={a[i] || ""}
                onChange={(e) => setA({ ...a, [i]: e.target.value })}
              />
            ) : (
              (q.type === "vf" ? ["Vrai", "Faux"] : q.choices).map((c) => (
                <label key={c} className="flex gap-2">
                  <input
                    type="radio"
                    name={id + i}
                    checked={a[i] === c}
                    onChange={() => setA({ ...a, [i]: c })}
                  />
                  <Tex>{c}</Tex>
                </label>
              ))
            )}
            {q.hint && !timed && (
              <details>
                <summary>Voir l’indice</summary>
                <Tex>{q.hint}</Tex>
              </details>
            )}
            {done && (
              <p className={ok(q, i) ? "text-emerald-400" : "text-rose-400"}>
                {ok(q, i) ? "Correct. " : "Incorrect. "}
                <Tex>{q.correction}</Tex>
              </p>
            )}
          </fieldset>
          {done && q.type === "redaction" && (
            <label className="flex gap-2 p-2">
              <input
                type="checkbox"
                checked={!!self[i]}
                onChange={() => setSelf({ ...self, [i]: !self[i] })}
              />
              Ma réponse correspond à la correction
            </label>
          )}
        </div>
      ))}
      {done ? (
        <p className="text-2xl font-bold" role="status">
          Score : {score} / {total}
        </p>
      ) : (
        <button className="btn" onClick={() => setDone(true)}>
          {timed ? "Rendre l’examen" : "Vérifier mes réponses"}
        </button>
      )}
    </div>
  );
}
