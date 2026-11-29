import {
  Box,
  Building2,
  Calculator,
  ClipboardCheck,
  FileText,
  HardHat,
  Ruler,
  Search,
  Thermometer,
  type LucideIcon,
} from 'lucide-react'

export const serviceIcons: Record<string, LucideIcon> = {
  building: Building2,
  clipboard: ClipboardCheck,
  blueprint: Ruler,
  search: Search,
  document: FileText,
  calculator: Calculator,
  thermometer: Thermometer,
  model: Box,
  hardhat: HardHat,
}
