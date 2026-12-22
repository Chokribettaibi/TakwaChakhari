const load = (g) =>
  Object.entries(g).map(([path, d]) => {
    const p = path.split("/").slice(3);
    return {
      ...d,
      level: p[0],
      slug:
        p.at(-1) === "course.json" ? p.at(-2) : p.at(-1).replace(".json", ""),
      folder: p.at(-2),
    };
  });
export const courses = load(
  import.meta.glob("./content/courses/**/course.json", {
    eager: true,
    import: "default",
  }),
);
export const exercises = load(
  import.meta.glob("./content/exercises/**/*.json", {
    eager: true,
    import: "default",
  }),
);
export const exams = load(
  import.meta.glob("./content/exams/**/*.json", {
    eager: true,
    import: "default",
  }),
);
export const label = (s) => s.replaceAll("-", " ");
