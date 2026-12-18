// Fails the build if data/profile.json is malformed or breaks the brief's rules.
import { existsSync, readFileSync } from "node:fs";
import { z } from "astro/zod";

const raw = readFileSync(new URL("../data/profile.json", import.meta.url), "utf8");
const profile = JSON.parse(raw);

const bilingual = z.object({ es: z.string().min(1), en: z.string().min(1) });
const label = z.union([z.string().min(1), bilingual]);
const month = z.string().regex(/^\d{4}-\d{2}$/);
const bilingualList = z.object({ es: z.array(z.string()), en: z.array(z.string()) });

const schema = z.object({
  name: z.string().min(1),
  photo: z.string().startsWith("/").optional(),
  site: z.url(),
  role: bilingual,
  location: bilingual,
  availability: bilingual,
  contact: z.object({
    email: z.email(),
    linkedin: z.url(),
    github: z.url(),
    phone_public: z.literal(false),
  }),
  cv_files: bilingual,
  profiles: z
    .array(
      z.object({
        id: z.enum(["ai", "backend"]),
        role: bilingual,
        cv_files: bilingual,
        focus: z.array(label).min(1),
        featured: z.boolean(),
        experience: z.array(z.string()),
        projects: z.array(z.string()).min(1),
      }),
    )
    .length(2),
  education: z.array(
    z.object({ institution: z.string(), degree: bilingual, start: month, end: month }),
  ),
  experience: z.array(
    z.object({
      company: z.string(),
      role: bilingual,
      start: month,
      end: month,
      location: z.string(),
      stack: z.array(label),
      highlights: bilingualList,
      confidential: z.literal(true),
    }),
  ),
  projects: z.array(
    z.object({
      id: z.string(),
      featured: z.boolean(),
      image: z.object({ src: z.string().startsWith("/"), alt: bilingual }).optional(),
      contribution: bilingual.optional(),
      demo_hint: bilingual.optional(),
      title: bilingual,
      type: bilingual,
      stack: z.array(label).min(1),
      summary: bilingual,
      links: z.record(z.string(), z.string()),
    }),
  ),
  skills: z.object({
    categories: z.array(
      z.object({
        name: bilingual,
        work: z.array(label),
        projects: z.array(label),
        learning: z.array(label),
      }),
    ),
  }),
  languages: z.array(z.object({ name: bilingual, level: bilingual })),
  looking_for: bilingual,
});

const errors = [];
const parsed = schema.safeParse(profile);
if (!parsed.success) {
  errors.push(...parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`));
}

if (profile.projects.filter((project) => project.featured).length !== 1) {
  errors.push("projects: there must be exactly one featured project");
}

if (profile.photo && !existsSync(new URL(`../public${profile.photo}`, import.meta.url))) {
  errors.push(`photo: missing file ${profile.photo}`);
}

const projectIds = new Set(profile.projects.map((project) => project.id));
const companies = new Set(profile.experience.map((job) => job.company));
for (const item of profile.profiles ?? []) {
  for (const id of item.projects) {
    if (!projectIds.has(id)) errors.push(`profiles.${item.id}: unknown project ${id}`);
  }
  for (const name of item.experience) {
    if (!companies.has(name)) errors.push(`profiles.${item.id}: unknown company ${name}`);
  }
  for (const file of Object.values(item.cv_files)) {
    if (!existsSync(new URL(`../public${file}`, import.meta.url))) {
      errors.push(`profiles.${item.id}: missing CV ${file}`);
    }
  }
}
if ((profile.profiles ?? []).filter((item) => item.featured).length !== 1) {
  errors.push("profiles: exactly one profile must show the featured project");
}

for (const project of profile.projects) {
  if (project.image && !existsSync(new URL(`../public${project.image.src}`, import.meta.url))) {
    errors.push(`projects.${project.id}: missing image ${project.image.src}`);
  }
}

// The animals of the sea need the same entries, with as many facts, in both languages.
const readSea = (lang) =>
  JSON.parse(readFileSync(new URL(`../src/i18n/sea.${lang}.json`, import.meta.url), "utf8"));
const sea = { es: readSea("es"), en: readSea("en") };
for (const kind of new Set([...Object.keys(sea.es), ...Object.keys(sea.en)])) {
  const [es, en] = [sea.es[kind], sea.en[kind]];
  if (!es?.name || !en?.name || !(es.facts?.length > 1) || es.facts.length !== en.facts?.length) {
    errors.push(`sea.*.json: ${kind} is not the same in both languages`);
  }
}

if (errors.length > 0) {
  console.error("The data is not valid:");
  errors.forEach((error) => console.error(`  - ${error}`));
  process.exit(1);
}

console.log("The data is valid.");
