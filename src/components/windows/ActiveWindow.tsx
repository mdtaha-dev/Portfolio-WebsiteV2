import { useState } from 'react'
import type { Point, WindowId, WindowMode } from '../../types'
import { ui } from '../../data/ui'
import { projects } from '../../data/projects'
import { windowById } from '../../data/windows'
import { Badge } from '../ui/Badge'
import { Tabs } from '../ui/Tabs'
import { Window } from '../os/Window'
import { AboutContent } from './AboutContent'
import { ContactContent } from './ContactContent'
import { ExperienceContent } from './ExperienceContent'
import { ProjectContent } from './ProjectContent'
import { ProjectsContent } from './ProjectsContent'
import { ResumeContent } from './ResumeContent'
import { StackContent } from './StackContent'
import { TerminalContent } from './TerminalContent'
import { WelcomeContent } from './WelcomeContent'

type ProjectTab = 'overview' | 'built' | 'stack'

const projectTabs = [
  { id: 'overview' as const, label: ui.sections.overview },
  { id: 'built' as const, label: ui.sections.built },
  { id: 'stack' as const, label: ui.sections.stack },
]

interface ActiveWindowProps {
  id: WindowId
  mode: WindowMode
  position?: Point
  width?: number
  maxHeight?: number
  zIndex?: number
  origin?: Point
  exitTarget?: Point
  onMove?: (id: WindowId, point: Point) => void
  onNudge?: (id: WindowId, dx: number, dy: number) => void
  showClose?: boolean
}

export function ActiveWindow({
  id,
  mode,
  position,
  width,
  maxHeight,
  zIndex,
  origin,
  exitTarget,
  onMove,
  onNudge,
  showClose,
}: ActiveWindowProps) {
  const [projectTab, setProjectTab] = useState<ProjectTab>('overview')
  const meta = windowById[id]
  const project = projects.find((item) => item.id === id)

  const subHeader = project ? (
    <div className="flex flex-wrap items-center justify-between gap-md">
      <div className="hidden md:flex items-center gap-sm">
        <Badge>{ui.labels.project}</Badge>
        <span className="font-headline text-headline-md text-ink">{meta.title}</span>
      </div>
      <Tabs
        tabs={projectTabs}
        active={projectTab}
        onSelect={setProjectTab}
        label={`${meta.title} sections`}
        idPrefix={meta.id}
      />
    </div>
  ) : undefined

  const content = (() => {
    switch (id) {
      case 'welcome':
        return <WelcomeContent />
      case 'about':
        return <AboutContent />
      case 'experience':
        return <ExperienceContent />
      case 'stack':
        return <StackContent />
      case 'resume':
        return <ResumeContent />
      case 'contact':
        return <ContactContent />
      case 'terminal':
        return <TerminalContent />
      case 'projects':
        return <ProjectsContent />
      case 'makermemo':
      case 'vibekit':
      case 'securescope':
        return <ProjectContent project={project!} tab={projectTab} />
    }
  })()

  return (
    <Window
      id={meta.id}
      title={meta.title}
      path={meta.path}
      category={meta.category}
      mode={mode}
      position={position}
      width={width}
      maxHeight={maxHeight}
      zIndex={zIndex}
      origin={origin}
      exitTarget={exitTarget}
      onMove={onMove}
      onNudge={onNudge}
      showClose={showClose ?? (mode === 'desktop' || id !== 'welcome')}
      subHeader={subHeader}
    >
      {content}
    </Window>
  )
}
