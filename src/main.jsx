import { useState, useEffect, Component } from "react";
import { createRoot } from "react-dom/client";
import {
  HashRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useParams,
  useLocation,
  Outlet,
} from "react-router-dom";
import * as I from "lucide-react";
import { courses, exercises, exams, label } from "./content";
import { Tex, Graph, Board } from "./components/ui";
import BlurText from "./components/reactbits/BlurText";
import ShinyText from "./components/reactbits/ShinyText";
import SpotlightCard from "./components/reactbits/SpotlightCard";
import ClickSpark from "./components/reactbits/ClickSpark";
import Quiz from "./components/Quiz";
import "../node_modules/jsxgraph/distrib/jsxgraph.css";
import "katex/dist/katex.min.css";
import "./index.css";

class Safe extends Component {
  state = { e: null };
  static getDerivedStateFromError(e) {
    return { e };
  }
  render() {
    return this.state.e ? (
      <p className="wrap py-10">
        Cette page a rencontré une erreur : {String(this.state.e.message)}.
        Rechargez la page.
      </p>
    ) : (
      this.props.children
    );
  }
}
const NAV = [
  ["/", "Accueil", I.Home],
  ["/about", "À propos", I.User],
  ["/courses", "Cours", I.BookOpen],
  ["/exercises", "Exercices", I.PenLine],
  ["/exams", "Examens", I.Timer],
  ["/lab", "Laboratoire", I.FlaskConical],
  ["/resources", "Ressources", I.FileText],
  ["/contact", "Contact", I.Mail],
];
function Layout() {
  const [open, setOpen] = useState(false),
    { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
    scrollTo(0, 0);
  }, [pathname]);
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0d1a38]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-5 py-3">
          <Link to="/" className="mr-auto flex items-center gap-3">
            <span className="bg-linear-to-r from-blue-400 to-violet-500 bg-clip-text text-5xl font-extrabold text-transparent">
              ∞π
            </span>
            <span>
              <b className="block">Takwa Chakhari</b>
              <small>Professeure de Mathématiques</small>
            </span>
          </Link>
          <button
            className="xl:hidden"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <I.Menu />
          </button>
          <nav
            className={
              (open ? "flex" : "hidden") +
              " w-full flex-col gap-4 xl:flex xl:w-auto xl:flex-row xl:items-center"
            }
          >
            {NAV.map(([to, t, Ic]) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  "flex items-center gap-1.5 border-b-2 py-1 text-sm hover:text-blue-300 " +
                  (isActive
                    ? "border-blue-400 text-blue-400"
                    : "border-transparent")
                }
              >
                <Ic size={16} />
                {t}
              </NavLink>
            ))}
            <Link to="/student" className="btn">
              <I.User size={16} />
              Espace Élève
            </Link>
          </nav>
        </div>
      </header>
      <main className="min-h-[70vh]">
        <Safe key={pathname}>
          <Outlet />
        </Safe>
      </main>
      <footer className="border-t border-white/10 py-5 text-xs text-slate-400">
        <div className="wrap flex flex-wrap justify-between gap-3">
          <span>
            Takwa Chakhari © {new Date().getFullYear()}, tous droits réservés
          </span>
          <span>Les maths, une clé pour le futur 💙</span>
        </div>
      </footer>
    </>
  );
}
function HeroGraph() {
  const [x, setX] = useState(2),
    [curve, setC] = useState(true),
    [axes, setA] = useState(true),
    [r, setR] = useState();
  useEffect(() => {
    if (!r) return;
    r.p.moveTo([x, x * x]);
    r.c.setAttribute({ visible: curve });
    r.axes.forEach((a) =>
      a.setAttribute({ visible: axes, ticks: { visible: axes } }),
    );
    r.b.fullUpdate();
  }, [x, curve, axes, r]);
  return (
    <div className="card grid gap-4 md:grid-cols-[1fr_180px]">
      <div>
        <b>
          <Tex>{"Fonction $f(x)=x^2$"}</Tex>
        </b>
        <Board
          box={[-3.6, 9, 3.6, -1]}
          axis={false}
          className="h-80"
          setup={(b) => {
            const axes = [
              [
                [0, 0],
                [1, 0],
              ],
              [
                [0, 0],
                [0, 1],
              ],
            ].map((p) => b.create("axis", p));
            const c = b.create("functiongraph", [(t) => t * t], {
              strokeWidth: 3,
              strokeColor: "#5b7cff",
            });
            const p = b.create("glider", [2, 4, c], {
              name: "",
              size: 5,
              fillColor: "#fff",
              strokeColor: "#5b7cff",
            });
            b.create("text", [
              () => p.X() + 0.15,
              () => p.Y(),
              () => `f(${p.X().toFixed(1)}) = ${(p.X() ** 2).toFixed(2)}`,
            ]);
            p.on("drag", () => setX(+p.X().toFixed(1)));
            setR({ b, c, p, axes });
          }}
        />
      </div>
      <div className="space-y-3 text-sm">
        <label className="block">
          Déplacer le point : x = {x}
          <input
            type="range"
            min="-3"
            max="3"
            step="0.1"
            value={x}
            onChange={(e) => setX(+e.target.value)}
            className="w-full"
          />
        </label>
        <p className="field">
          <Tex>{`$f(${x})=${+(x * x).toFixed(2)}$`}</Tex>
        </p>
        {[
          ["Afficher la courbe", curve, setC],
          ["Afficher les axes", axes, setA],
        ].map(([t, v, s]) => (
          <label key={t} className="flex gap-2">
            <input type="checkbox" checked={v} onChange={() => s(!v)} />
            {t}
          </label>
        ))}
        <p className="field">
          💡 <Tex>{"La fonction $x^2$ est paire."}</Tex>
        </p>
      </div>
    </div>
  );
}
const COL = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-violet-500",
  "bg-cyan-500",
];
const ART = [
  "M10 50C40 0 60 70 110 10",
  "M10 55L60 5L110 55Z",
  "M10 45h2m28 0h2m28 0h2m28 0h2",
  "M5 55C40 55 45 5 60 5S80 55 115 55",
  "M10 55H100V10Z",
];
const Cards = ({ list }) => (
  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
    {list.map((c, i) => (
      <SpotlightCard
        key={c.level + c.slug}
        spotlightColor="rgba(91,124,255,0.3)"
        className="!rounded-2xl !border-blue-300/25 !bg-[#0f1d3d] !p-5 flex flex-col gap-3"
      >
        <div className="flex gap-3">
          <span
            className={
              "grid size-10 shrink-0 place-items-center rounded-xl " +
              COL[i % 5]
            }
          >
            <I.Sigma />
          </span>
          <div>
            <h3 className="font-bold">{c.title}</h3>
            <p className="text-xs text-slate-400">
              {c.description} ({label(c.level)})
            </p>
          </div>
        </div>
        <svg
          viewBox="0 0 120 60"
          className="h-16 stroke-blue-300"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden
        >
          <path d={ART[i % 5]} />
        </svg>
        <Link
          className={
            "mt-auto rounded-full py-1.5 text-center text-xs font-bold " +
            COL[i % 5]
          }
          to={`/courses/${c.level}/mathematiques/${c.slug}`}
        >
          Voir le cours →
        </Link>
      </SpotlightCard>
    ))}
  </div>
);
const WHY = [
  [
    I.Target,
    "Méthode simple et efficace",
    "Des explications claires et adaptées à votre niveau.",
    "bg-indigo-500",
  ],
  [
    I.Monitor,
    "Outils interactifs",
    "Des schémas JSXGraph pour visualiser les concepts.",
    "bg-emerald-500",
  ],
  [
    I.BarChart3,
    "Suivi et motivation",
    "Des conseils et un accompagnement personnalisé.",
    "bg-amber-500",
  ],
  [
    I.GraduationCap,
    "Réussite au lycée",
    "Préparation aux contrôles, examens et au baccalauréat.",
    "bg-rose-500",
  ],
];
const ORDER = [
  "fonctions",
  "geometrie",
  "suites",
  "probabilites",
  "trigonometrie",
];
const Home = () => (
  <>
    <section className="bg-linear-to-br from-[#071329] via-[#0a1740] to-[#1b1452] py-12">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-5">
          <p className="inline-block rounded-full border border-blue-300/30 px-4 py-1.5 text-sm">
            ✨ <ShinyText text="Bienvenue sur mon site !" speed={3} />
          </p>
          <h1 className="text-5xl font-extrabold xl:text-6xl">
            Takwa{" "}
            <span className="bg-linear-to-r from-sky-400 to-violet-500 bg-clip-text text-transparent">
              Chakhari
            </span>
          </h1>
          <h2 className="text-2xl font-bold">Professeure de Mathématiques</h2>
          <p className="max-w-md text-slate-300">
            Des cours clairs, une méthode efficace, pour réussir ensemble au
            lycée et au-delà !
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="btn" to="/courses">
              <I.BookOpen size={18} />
              Voir mes cours →
            </Link>
            <Link className="btn !bg-none border border-violet-400" to="/about">
              <I.Play size={18} />
              Découvrir ma méthode
            </Link>
          </div>
          <ul className="flex flex-wrap gap-6 pt-3 text-sm">
            {[
              [I.GraduationCap, "Cours interactifs"],
              [I.LineChart, "Exercices variés"],
              [I.Star, "Suivi personnalisé"],
            ].map(([Ic, t]) => (
              <li key={t} className="flex gap-2">
                <Ic className="text-blue-400" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <HeroGraph />
      </div>
    </section>
    <section className="bg-[#f1f4fd] py-12 text-center text-[#0b1638]">
      <div className="wrap">
        <p className="text-xs font-bold tracking-[.25em] text-slate-500">
          POURQUOI ME CHOISIR ?
        </p>
        <BlurText
          text="Une approche moderne et bienveillante"
          delay={80}
          className="justify-center text-3xl font-extrabold"
        />
        <p className="mx-auto my-4 max-w-2xl text-slate-600">
          Je vous accompagne pas à pas avec des explications claires, des
          exemples concrets et des outils interactifs pour mieux comprendre les
          maths et progresser en confiance.
        </p>
        <div className="grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(([Ic, t, d, c]) => (
            <div
              key={t}
              className="rounded-2xl bg-[#e7ecfb] p-5 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <span
                className={
                  "grid size-11 place-items-center rounded-xl text-white " + c
                }
              >
                <Ic />
              </span>
              <h3 className="mt-3 font-bold">{t}</h3>
              <p className="text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="bg-[#0d1a38] py-8">
      <div className="wrap">
        <p className="text-xs tracking-[.2em]">LES MATIÈRES</p>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-extrabold">
            Mes cours de mathématiques
          </h2>
          <Link to="/courses" className="btn !bg-none border border-blue-400">
            Voir tous les cours →
          </Link>
        </div>
        <Cards
          list={ORDER.map((s) => courses.find((c) => c.slug === s)).filter(
            Boolean,
          )}
        />
      </div>
    </section>
  </>
);
const Page = ({ title, children }) => (
  <div className="wrap space-y-6 py-10">
    <h1 className="text-3xl font-extrabold">{title}</h1>
    {children}
  </div>
);
function Course() {
  const p = useParams(),
    c = courses.find((c) => c.level === p.level && c.slug === p.slug),
    [n, setN] = useState(0);
  if (!c) return <NotFound />;
  const l = c.lessons[n] || c.lessons[0];
  return (
    <Page title={c.title}>
      <div className="grid gap-6 md:grid-cols-[220px_1fr]">
        <aside className="card h-fit space-y-2">
          {c.lessons.map((x, i) => (
            <button
              key={i}
              onClick={() => setN(i)}
              className={
                "block text-left " + (i === n && "text-blue-400 font-bold")
              }
            >
              {x.title}
            </button>
          ))}
        </aside>
        <article className="card space-y-4">
          <p>Objectifs : {c.objectives.join(" ; ")}.</p>
          <h2 className="text-xl font-bold">{l.title}</h2>
          <p>
            <Tex>{l.text}</Tex>
          </p>
          <Graph graph={l.graph} />
          {l.image && <img src={l.image} alt="" />}
          {l.note && (
            <p className="border-l-4 border-amber-400 pl-3">{l.note}</p>
          )}
          <div className="flex justify-between">
            <button
              className="btn disabled:opacity-30"
              disabled={!n}
              onClick={() => setN(n - 1)}
            >
              Précédent
            </button>
            <button
              className="btn disabled:opacity-30"
              disabled={n >= c.lessons.length - 1}
              onClick={() => setN(n + 1)}
            >
              Suivant
            </button>
          </div>
          <Link
            className="text-blue-400 underline"
            to={"/exercises?q=" + c.slug}
          >
            Exercices liés
          </Link>
        </article>
      </div>
    </Page>
  );
}
function List({ items, base, title, filters }) {
  const [f, setF] = useState({}),
    [q, setQ] = useState(
      new URLSearchParams(useLocation().search).get("q") || "",
    );
  const done = JSON.parse(sessionStorage.getItem("results") || "{}");
  const shown = items.filter(
    (x) =>
      filters.every(([k]) => !f[k] || String(x[k]) === f[k]) &&
      (x.title + x.folder).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <Page title={title}>
      <div className="flex flex-wrap gap-3">
        <input
          className="field"
          placeholder="Rechercher"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        {filters.map(([k, t]) => (
          <select
            key={k}
            className="field"
            aria-label={t}
            value={f[k] || ""}
            onChange={(e) => setF({ ...f, [k]: e.target.value })}
          >
            <option value="">{t} : tous</option>
            {[...new Set(items.map((x) => x[k]).filter(Boolean))].map((v) => (
              <option key={v} value={v}>
                {label(String(v))}
              </option>
            ))}
          </select>
        ))}
      </div>
      {shown.map((x) => (
        <Link
          key={x.level + x.folder + x.slug}
          to={`${base}/${x.level}/${x.folder}--${x.slug}`}
          className="card block"
        >
          <b>{x.title}</b>{" "}
          <span className="text-slate-400">
            {label(x.level)}{" "}
            {done[`${base}/${x.level}/${x.folder}--${x.slug}`] && "✓ terminé"}
          </span>
        </Link>
      ))}
      {!shown.length && <p>Aucun résultat. Modifiez les filtres.</p>}
    </Page>
  );
}
function Detail({ items, timed, base }) {
  const p = useParams(),
    x = items.find(
      (x) => x.level === p.level && `${x.folder}--${x.slug}` === p.slug,
    ),
    id = `${base}/${p.level}/${p.slug}`;
  return x ? (
    <Page title={x.title}>
      <Quiz key={id} id={id} data={x} timed={timed} />
    </Page>
  ) : (
    <NotFound />
  );
}
function Student() {
  const [name, setName] = useState(sessionStorage.getItem("name") || ""),
    [v, setV] = useState(""),
    { pathname } = useLocation();
  const all = Object.entries(
    JSON.parse(sessionStorage.getItem("results") || "{}"),
  );
  if (!name)
    return (
      <Page title="Espace Élève">
        <p>Démonstration : aucun mot de passe et aucune sécurité réelle.</p>
        <input
          className="field"
          placeholder="Votre prénom"
          value={v}
          onChange={(e) => setV(e.target.value)}
        />{" "}
        <button
          className="btn"
          onClick={() => {
            if (v.trim()) {
              sessionStorage.setItem("name", v);
              setName(v);
            }
          }}
        >
          Entrer
        </button>
      </Page>
    );
  const tab = pathname.split("/")[2] || "dashboard";
  const res = all.filter(([, r]) =>
    tab === "exams" ? r.exam : tab === "exercises" ? !r.exam : true,
  );
  return (
    <Page title={"Bonjour " + name}>
      <nav className="flex flex-wrap gap-4">
        {[
          ["dashboard", "Tableau de bord"],
          ["courses", "Mes cours"],
          ["exercises", "Mes exercices"],
          ["exams", "Mes examens"],
          ["progress", "Progression"],
        ].map(([k, t]) => (
          <NavLink
            key={k}
            to={"/student/" + k}
            className={tab === k ? "text-blue-400" : ""}
          >
            {t}
          </NavLink>
        ))}
      </nav>
      {tab === "courses" ? (
        <Cards list={courses} />
      ) : (
        <>
          <p>
            {all.length} / {exercises.length + exams.length} activités terminées
          </p>
          <progress
            className="w-full"
            max={exercises.length + exams.length}
            value={all.length}
          />
          {res.map(([k, r]) => (
            <Link key={k} to={k} className="card block">
              {r.title} : {r.score}/{r.total}
            </Link>
          ))}
        </>
      )}
      <button
        className="underline"
        onClick={() => {
          sessionStorage.removeItem("name");
          setName("");
        }}
      >
        Se déconnecter
      </button>
    </Page>
  );
}
const About = () => (
  <Page title="Ma méthode">
    <ol className="list-decimal space-y-2 pl-5">
      <li>Comprendre l’idée avec un schéma.</li>
      <li>Étudier un exemple résolu.</li>
      <li>S’entraîner, puis lire la correction.</li>
    </ol>
    <Link className="btn" to="/courses">
      Voir mes cours
    </Link>
  </Page>
);
const Resources = () => (
  <Page title="Ressources">
    {[
      ["JSXGraph", "https://jsxgraph.uni-bayreuth.de/"],
      ["GeoGebra", "https://www.geogebra.org/"],
    ].map(([t, u]) => (
      <a
        key={u}
        href={u}
        target="_blank"
        rel="noreferrer"
        className="card block"
      >
        {t}
      </a>
    ))}
    <h2 className="text-xl font-bold">Formules à retenir</h2>
    {courses.map((c) => (
      <article key={c.level + c.slug} className="card">
        <b>{c.title}</b>
        <p>
          <Tex>{c.lessons[0].text}</Tex>
        </p>
      </article>
    ))}
  </Page>
);
function Contact() {
  const [m, setM] = useState("");
  return (
    <Page title="Contact">
      <textarea
        className="field !w-full"
        rows="5"
        aria-label="Message"
        value={m}
        onChange={(e) => setM(e.target.value)}
      />
      <a
        className="btn"
        href={"mailto:?subject=Cours de maths&body=" + encodeURIComponent(m)}
      >
        Ouvrir ma messagerie
      </a>
    </Page>
  );
}
function Lab() {
  const [k, setK] = useState([0, 0, 1]);
  return (
    <Page title="Laboratoire mathématique">
      <p>
        <Tex>{`$f(x)=${k[2]}x^2+(${k[1]})x+(${k[0]})$`}</Tex>
      </p>
      {[2, 1, 0].map((i, n) => (
        <label key={i} className="block">
          {"abc"[n]} = {k[i]}
          <input
            type="range"
            min="-3"
            max="3"
            step="0.5"
            className="w-full"
            value={k[i]}
            onChange={(e) =>
              setK(k.map((v, j) => (j === i ? +e.target.value : v)))
            }
          />
        </label>
      ))}
      <div className="card">
        <Graph graph={{ type: "polynome", coeffs: k }} />
      </div>
    </Page>
  );
}
const NotFound = () => (
  <Page title="Page introuvable">
    <Link className="btn" to="/">
      Retour à l’accueil
    </Link>
  </Page>
);
createRoot(document.getElementById("root")).render(
  <ClickSpark sparkColor="#8b9cff">
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="lab" element={<Lab />} />
          <Route path="resources" element={<Resources />} />
          <Route path="contact" element={<Contact />} />
          <Route
            path="courses"
            element={
              <Page title="Tous les cours">
                <Cards list={courses} />
              </Page>
            }
          />
          <Route path="courses/:level/:subject/:slug" element={<Course />} />
          <Route
            path="exercises"
            element={
              <List
                key="ex"
                title="Exercices"
                base="/exercises"
                items={exercises}
                filters={[
                  ["level", "Niveau"],
                  ["subject", "Matière"],
                  ["folder", "Chapitre"],
                  ["difficulty", "Difficulté"],
                ]}
              />
            }
          />
          <Route
            path="exercises/:level/:slug"
            element={<Detail items={exercises} base="/exercises" />}
          />
          <Route
            path="exams"
            element={
              <List
                key="em"
                title="Examens"
                base="/exams"
                items={exams}
                filters={[
                  ["level", "Niveau"],
                  ["year", "Année"],
                ]}
              />
            }
          />
          <Route
            path="exams/:level/:slug"
            element={<Detail items={exams} base="/exams" timed />}
          />
          <Route path="student/*" element={<Student />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  </ClickSpark>,
);
