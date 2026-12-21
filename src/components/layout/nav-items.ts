import {
  LayoutDashboard,
  FolderOpen,
  FileText,
  HelpCircle,
  Calendar,
  CheckSquare,
  Brain,
  Users,
  Search,
  Eye,
  CreditCard,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type NavItem = { href: string; label: string; icon: LucideIcon };

export const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard",   icon: LayoutDashboard },
  { href: "/projects",  label: "Projects",    icon: FolderOpen },
  { href: "/documents", label: "Documents",   icon: FileText },
  { href: "/questions", label: "Council Q&A", icon: HelpCircle },
  { href: "/meetings",  label: "Meetings",    icon: Calendar },
  { href: "/tasks",     label: "Tasks",       icon: CheckSquare },
];

export const aiItems: NavItem[] = [
  { href: "/nexus",              label: "Nexus Brain", icon: Brain },
  { href: "/council",            label: "AI Council",  icon: Users },
  { href: "/council/visualizer", label: "Visualizer",  icon: Eye },
  { href: "/search",             label: "AI Search",   icon: Search },
  { href: "/diy",                label: "DIY Vision",  icon: Wrench },
];

export const accountItems: NavItem[] = [
  { href: "/billing", label: "Billing & Plans", icon: CreditCard },
];

// The four destinations in the iPhone bottom tab bar. Everything else lives in the menu.
export const tabItems: NavItem[] = [
  { href: "/dashboard", label: "Home",     icon: LayoutDashboard },
  { href: "/tasks",     label: "Tasks",    icon: CheckSquare },
  { href: "/questions", label: "Q&A",      icon: HelpCircle },
  { href: "/council",   label: "Council",  icon: Users },
];

export function isActivePath(pathname: string, href: string) {
  if (href === "/council") return pathname === "/council";
  return pathname === href || pathname.startsWith(href + "/");
}
