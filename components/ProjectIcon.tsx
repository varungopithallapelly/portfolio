import {
  AudioLines, Banknote, BrainCircuit, ChartLine, FileSpreadsheet, Globe, HeartHandshake, PhoneCall, ShieldCheck, Target, Users,
  type LucideProps,
} from 'lucide-react'
import type { ProjectIconName } from '@/lib/data'

const map: Record<ProjectIconName, React.ComponentType<LucideProps>> = {
  voice: AudioLines,
  payroll: Banknote,
  invoice: FileSpreadsheet,
  cashflow: ChartLine,
  agent: PhoneCall,
  lora: BrainCircuit,
  hr: Users,
  companion: HeartHandshake,
  web: Globe,
  interview: Target,
  insurance: ShieldCheck,
}

export default function ProjectIcon({ name, size = 22, className, strokeWidth = 1.8 }: { name: ProjectIconName; size?: number; className?: string; strokeWidth?: number }) {
  const Icon = map[name]
  return <Icon size={size} className={className} strokeWidth={strokeWidth} aria-hidden />
}
