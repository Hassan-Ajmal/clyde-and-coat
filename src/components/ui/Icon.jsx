import {
  ShieldCheck,
  ReceiptText,
  Clock,
  Sparkles,
  Wrench,
  Droplets,
  Zap,
  PaintRoller,
  Hammer,
  Leaf,
  Check,
  Star,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
} from 'lucide-react'

/* content.js refers to icons by name; add new icons here when needed. */
const icons = {
  ShieldCheck,
  ReceiptText,
  Clock,
  Sparkles,
  Wrench,
  Droplets,
  Zap,
  PaintRoller,
  Hammer,
  Leaf,
  Check,
  Star,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
}

export default function Icon({ name, className = 'h-5 w-5', strokeWidth = 1.8 }) {
  const LucideIcon = icons[name] ?? Check
  return <LucideIcon className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}
