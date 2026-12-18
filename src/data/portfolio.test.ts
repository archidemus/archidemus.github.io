import { describe, expect, it } from "vitest";
import { experience, profile } from "./portfolio";

const projects = experience
  .map((entry) => entry.project)
  .filter((project) => project !== undefined);

describe("perfil profesional", () => {
  it("abre la experiencia con el cargo actual en Zentia", () => {
    const [current] = experience;
    expect(profile.role).toBe(`${current.role} de ${current.company}`);
    expect(current.period).toContain("presente");
  });

  it("distingue las dos responsabilidades actuales de los cargos anteriores", () => {
    const active = experience.filter((item) => item.current);
    expect(active.map((item) => item.company)).toEqual(["Zentia", "CPS Ingeniería"]);
  });

  it("mantiene un canal directo para escribir al autor", () => {
    expect(profile.email).toMatch(/^[^\s@]+@archidemus\.me$/);
  });

  it("usa enlaces públicos seguros", () => {
    for (const url of [profile.linkedin, profile.github, profile.zentia]) {
      expect(new URL(url).protocol).toBe("https:");
    }
    for (const project of projects) {
      expect(new URL(project.url).protocol).toBe("https:");
    }
  });

  it("incluye el cotizador en la responsabilidad vigente en CPS", () => {
    const cps = experience.find((item) => item.company === "CPS Ingeniería");
    expect(cps?.period).toBe("Actualidad");
    expect(cps?.project?.context).toContain("cotizador");
    expect(cps?.project?.url).toBe("https://www.cpsingenieria.cl/");
  });

  it("integra DecideChile en Unholster y atribuye la cifra de visitas a la plataforma", () => {
    const unholster = experience.find((item) => item.company === "Unholster");
    expect(unholster?.contribution).toContain("DecideChile");
    expect(unholster?.contribution).not.toContain("millones");
    expect(unholster?.project?.context).toContain("2021");
    expect(unholster?.project?.context).toContain("la plataforma registró");
    expect(unholster?.project?.url).toBe("https://www.unholster.com/blog/decideperu");
  });

  it("reúne las contribuciones de cada empresa en una sola entrada", () => {
    expect(new Set(experience.map((item) => item.company)).size).toBe(experience.length);
    expect(experience.some((item) => item.company === "DecideChile")).toBe(false);
  });

  it("presenta cada cargo con su período y su aporte y enlaza las fuentes de los proyectos", () => {
    for (const item of experience) {
      for (const field of [item.company, item.period, item.role, item.contribution]) {
        expect(field.trim()).not.toBe("");
      }
    }
    for (const project of projects) {
      expect(project.context.trim()).not.toBe("");
      expect(project.source.trim()).not.toBe("");
    }
  });
});
