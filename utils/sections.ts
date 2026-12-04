export interface SectionInput {
  id: string
  title?: string
  label?: string
  description?: string
  question?: string
}

interface SlideEntry { no: number; meta: { slide: { frontmatter: Record<string, unknown> } } }

/** Normalize sections/navigation and find each section's first slide or divider. */
export function resolveSections(config: { sections?: SectionInput[]; navigation?: SectionInput[] }, slides: SlideEntry[]) {
  const source = config.sections ?? config.navigation ?? []
  if (new Set(source.map(section => section.id)).size !== source.length)
    throw new Error('nn Academic: section ids must be unique.')
  return source.map((section, index) => ({
    ...section,
    title: section.title ?? section.label ?? section.id,
    label: section.label ?? section.title ?? section.id,
    number: index + 1,
    page: slides.find(slide => {
      const fm = slide.meta.slide.frontmatter
      return fm.section === section.id || (fm.showQuestion && fm.activeSection === section.id)
    })?.no,
  }))
}
