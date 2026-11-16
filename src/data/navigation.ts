export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type NavigationSection = {
  label: string;
  items: NavigationItem[];
};

export const navigationSections: NavigationSection[] = [
  {
    label: "Trade Control",
    items: [
      { label: "About Trade Control", href: "/about" },
    ],
  },
  {
    label: "Documentation",
    items: [
      { label: "Administration", href: "/admin/admin-manager-overview" },
      { label: "Tax Configurator", href: "/tax/tax-configurator" },
      { label: "Deployment", href: "/deployment/web-deployment-overview" },
    ],
  },
  {
    label: "Instructions",
    items: [
      { label: "Category Configuration", href: "/cash/cash-configuration" },
      { label: "Organisations and People", href: "/subject/browser" },
      { label: "Invoicing", href: "/invoice/register-overview" },
      { label: "Cash Management", href: "/cash/manager/overview" },
      { label: "Cash Flow Statement", href: "/cash/statement/overview" },
      { label: "Tax Hub", href: "/tax/tax-hub-overview" },
      { label: "General System", href: "/system" },
    ],
  },
  {
    label: "Developments",
    items: [
      { label: "Overview", href: "/dev" },
      { label: "Gallery", href: "/docs/gallery" },
      { label: "GitHub", href: "https://github.com/tradecontrol/", external: true },
    ],
  },
];
export const headerLinks: NavigationItem[] = [
  { label: "About", href: "/about" },
  { label: "Documentation", href: "/admin/admin-manager-overview" },
  { label: "Instructions", href: "/cash/cash-configuration" },
  { label: "Developments", href: "/dev" },
  { label: "Gallery", href: "/docs/gallery" },
];
