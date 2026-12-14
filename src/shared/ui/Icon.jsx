import {
  ArrowLeft, ArrowRight, Building2, CalendarDays, ChartColumn, Check, ChevronDown, CircleAlert, ClipboardList,
  Clock, Contact, Folder, Globe, HeartHandshake, LayoutDashboard, Link, LockKeyhole, LogIn, LogOut, MapPin, Menu,
  Package, Plus, ReceiptText, Search, ShieldCheck, Tags, Users, Wallet, X, BriefcaseBusiness,
} from 'lucide-react';

const glyphs = {
  building: Building2, calendar: CalendarDays, chart: ChartColumn, check: Check, more: ChevronDown,
  alert: CircleAlert, clipboard: ClipboardList, clock: Clock, contact: Contact, folder: Folder, globe: Globe,
  heart: HeartHandshake, dashboard: LayoutDashboard, link: Link, lock: LockKeyhole, login: LogIn, logout: LogOut,
  pin: MapPin, menu: Menu, package: Package, plus: Plus, receipt: ReceiptText, search: Search,
  shield: ShieldCheck, tags: Tags, users: Users, wallet: Wallet, close: X, briefcase: BriefcaseBusiness,
  back: ArrowLeft, next: ArrowRight,
};
export function Icon({ name, size = 18, className }) {
  const Glyph = glyphs[name] || Folder;
  return <Glyph size={size} className={className} aria-hidden="true" strokeWidth={1.65} />;
}
