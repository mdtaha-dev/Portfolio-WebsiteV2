import { motion, useReducedMotion } from 'motion/react'
import { projects } from '../../data/projects'
import { ui } from '../../data/ui'
import { useWindowManager } from '../../hooks/useWindowManager'
import { fadeUp, stagger } from '../../lib/motion'
import { Button, ButtonLink } from '../ui/Button'
import { Chip } from '../ui/Chip'

export function ProjectsContent() {
  const { openWindow } = useWindowManager()
  const reduce = useReducedMotion()

  return (
    <motion.div
      className="p-lg md:p-xl lg:p-2xl grid grid-cols-1 xl:grid-cols-2 gap-lg"
      variants={stagger(0.06)}
      initial={reduce ? false : 'hidden'}
      animate="show"
    >
      {projects.map((project) => (
        <motion.article
          key={project.id}
          variants={fadeUp}
          className="bg-surface-container-low border-2 border-ink rounded-md os-card-shadow p-lg flex flex-col gap-md"
        >
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-ink">{project.name}</h2>
            <p className="font-body text-body-sm md:text-body-md text-on-surface-variant text-pretty">
              {project.preview}
            </p>
          </div>

          <div className="flex flex-wrap gap-xs">
            {project.stack.map((item) => (
              <Chip key={item} label={item} />
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-sm pt-sm mt-auto border-t-2 border-ink">
            <Button
              size="sm"
              onClick={() => openWindow(project.id, { returnTo: 'projects' })}
              className="min-h-11 md:min-h-0"
            >
              {ui.actions.openProject}
            </Button>
            <ButtonLink
              size="sm"
              variant="secondary"
              icon="open_in_new"
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 md:min-h-0"
            >
              {ui.actions.liveDemo}
            </ButtonLink>
            <ButtonLink
              size="sm"
              variant="secondary"
              icon="code"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-11 md:min-h-0"
            >
              {ui.actions.github}
            </ButtonLink>
          </div>
        </motion.article>
      ))}
    </motion.div>
  )
}
