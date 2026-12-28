export const NOT_HOSTED = "project:not-hosted";

// Opens a project's website, or asks for the "not hosted" popup.
export function openProject(project) {
  if (project.demo) window.open(project.demo, "_blank", "noopener,noreferrer");
  else window.dispatchEvent(new CustomEvent(NOT_HOSTED, { detail: project.title }));
}
