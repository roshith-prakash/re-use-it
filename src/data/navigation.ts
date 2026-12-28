export type NavItem = {
  label: string;
  to: string;
  slug: string;
  category: "Getting Started" | "Components" | "Code Snippets";
  badge?: string;
};

export const gettingStartedNav: NavItem[] = [
  {
    label: "Introduction",
    to: "/components/getting-started",
    slug: "getting-started",
    category: "Getting Started",
  },
  {
    label: "Packages",
    to: "/components/packages",
    slug: "packages",
    category: "Getting Started",
  },
  {
    label: "Tailwind Configuration",
    to: "/components/tailwind-configuration",
    slug: "tailwind-configuration",
    category: "Getting Started",
  },
  {
    label: "Dark Mode Context",
    to: "/components/darkmode",
    slug: "darkmode",
    category: "Getting Started",
  },
];

export const componentsNav: NavItem[] = [
  { label: "Accordion", to: "/components/accordion", slug: "accordion", category: "Components" },
  { label: "Accordion Group", to: "/components/accordion-group", slug: "accordion-group", category: "Components" },
  { label: "Alert", to: "/components/alert", slug: "alert", category: "Components" },
  { label: "Alert Modal", to: "/components/alert-modal", slug: "alert-modal", category: "Components" },
  { label: "Avatar", to: "/components/avatar", slug: "avatar", category: "Components" },
  { label: "Badge", to: "/components/badge", slug: "badge", category: "Components" },
  { label: "Card", to: "/components/card", slug: "card", category: "Components" },
  { label: "Carousel", to: "/components/carousel", slug: "carousel", category: "Components" },
  { label: "Checkbox", to: "/components/checkbox", slug: "checkbox", category: "Components" },
  { label: "Combobox", to: "/components/combobox", slug: "combobox", category: "Components" },
  { label: "Date Picker", to: "/components/date-picker", slug: "date-picker", category: "Components", badge: "New" },
  { label: "Drawer", to: "/components/drawer", slug: "drawer", category: "Components" },
  { label: "Footer", to: "/components/footer", slug: "footer", category: "Components" },
  { label: "Text Input", to: "/components/input", slug: "input", category: "Components" },
  { label: "Loading Placeholder", to: "/components/loader", slug: "loader", category: "Components" },
  { label: "Modal", to: "/components/modal", slug: "modal", category: "Components" },
  { label: "Navbar", to: "/components/navbar", slug: "navbar", category: "Components" },
  { label: "OTP Input", to: "/components/otp-input", slug: "otp-input", category: "Components" },
  { label: "Password Input", to: "/components/password-input", slug: "password-input", category: "Components" },
  { label: "Primary Button", to: "/components/primary-button", slug: "primary-button", category: "Components" },
  { label: "Progress Bar", to: "/components/progress", slug: "progress", category: "Components" },
  { label: "Radio Button", to: "/components/radio", slug: "radio", category: "Components" },
  { label: "Secondary Button", to: "/components/secondary-button", slug: "secondary-button", category: "Components" },
  { label: "Security Headers", to: "/components/security-headers", slug: "security-headers", category: "Components" },
  { label: "Select", to: "/components/select", slug: "select", category: "Components" },
  { label: "Slider", to: "/components/slider", slug: "slider", category: "Components" },
  { label: "Switch (Toggle)", to: "/components/switch", slug: "switch", category: "Components" },
  { label: "Table", to: "/components/table", slug: "table", category: "Components" },
  { label: "Text Area", to: "/components/textarea", slug: "textarea", category: "Components" },
  { label: "Timeline", to: "/components/timeline", slug: "timeline", category: "Components" },
  { label: "Toggle", to: "/components/toggle", slug: "toggle", category: "Components" },
  { label: "Tooltip", to: "/components/tooltip", slug: "tooltip", category: "Components" },
];

export const snippetsNav: NavItem[] = [
  { label: "useDebounce Hook", to: "/code-snippets/use-debounce", slug: "use-debounce", category: "Code Snippets" },
  { label: "Express Template", to: "/code-snippets/express-template", slug: "express-template", category: "Code Snippets" },
  { label: "Regex Functions", to: "/code-snippets/regex", slug: "regex", category: "Code Snippets" },
  { label: "Shuffle Array", to: "/code-snippets/shuffle-array", slug: "shuffle-array", category: "Code Snippets" },
  { label: "Minutes to Read", to: "/code-snippets/minutes-to-read", slug: "minutes-to-read", category: "Code Snippets" },
  { label: "Format Number", to: "/code-snippets/format-number", slug: "format-number", category: "Code Snippets" },
  { label: "Axios Instance", to: "/code-snippets/axios", slug: "axios", category: "Code Snippets" },
  { label: "Multer Config", to: "/code-snippets/multer", slug: "multer", category: "Code Snippets" },
  { label: "Cloudinary SDK Config", to: "/code-snippets/cloudinary", slug: "cloudinary", category: "Code Snippets" },
  { label: "Image Compression", to: "/code-snippets/image-compression", slug: "image-compression", category: "Code Snippets" },
  { label: "Capitalize First Letters", to: "/code-snippets/capitalize-first-letters", slug: "capitalize-first-letters", category: "Code Snippets" },
  { label: "Break URL Into Paths", to: "/code-snippets/break-url-into-paths", slug: "break-url-into-paths", category: "Code Snippets" },
];

export const allNavItems: NavItem[] = [
  ...gettingStartedNav,
  ...componentsNav,
  ...snippetsNav,
];
