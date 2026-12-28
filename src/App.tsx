import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { Footer, Navbar } from "./usedComponents";
import Home from "./pages/Home";
import Components from "./pages/Components";
import CodeSnippets from "./pages/CodeSnippets";

// Lazy-loaded docs & setup pages
const GettingStarted = lazy(() => import("./pages/GettingStarted"));
const PackageFile = lazy(() => import("./pages/PackageFile"));
const TailwindConfigComponent = lazy(
  () => import("./pages/TailwindConfigComponent"),
);
const DarkModeFile = lazy(() => import("./pages/DarkModeFile"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Lazy-loaded component documentation pages
const PrimaryButtonCodeComponent = lazy(
  () => import("./pages/Components/PrimaryButtonCodeComponent"),
);
const SecondaryButtonCodeComponent = lazy(
  () => import("./pages/Components/SecondaryButtonCodeComponent"),
);
const AccordionCodeComponent = lazy(
  () => import("./pages/Components/AccordionCodeComponent"),
);
const SecurityHeadersCodeComponent = lazy(
  () => import("./pages/Components/SecurityHeadersComponent"),
);
const LoaderCodeComponent = lazy(
  () => import("./pages/Components/LoaderComponentCode"),
);
const InputCodeComponent = lazy(
  () => import("./pages/Components/InputCodeComponent"),
);
const PasswordInputCodeComponent = lazy(
  () => import("./pages/Components/PasswordInputCodeComponent"),
);
const AvatarComponent = lazy(
  () => import("./pages/Components/AvatarComponent"),
);
const CheckboxComponent = lazy(
  () => import("./pages/Components/CheckboxComponent"),
);
const TimelineCodeComponent = lazy(
  () => import("./pages/Components/TimelineCodeComponent"),
);
const CardComponent = lazy(() => import("./pages/Components/CardComponent"));
const NavbarCodeComponent = lazy(
  () => import("./pages/Components/NavbarComponent"),
);
const FooterComponent = lazy(
  () => import("./pages/Components/FooterComponent"),
);
const TableComponent = lazy(() => import("./pages/Components/TableComponent"));
const ModalComponent = lazy(() => import("./pages/Components/ModalComponent"));
const RadioButtonComponent = lazy(
  () => import("./pages/Components/RadioButtonComponent"),
);
const SwitchComponent = lazy(
  () => import("./pages/Components/SwitchComponent"),
);
const ProgressComponent = lazy(
  () => import("./pages/Components/ProgressComponent"),
);
const SliderComponent = lazy(
  () => import("./pages/Components/SliderComponent"),
);
const SelectComponent = lazy(
  () => import("./pages/Components/SelectComponent"),
);
const AccordionGroupComponent = lazy(
  () => import("./pages/Components/AccordionGroupComponent"),
);
const BadgeComponent = lazy(() => import("./pages/Components/BadgeComponent"));
const CarouselComponent = lazy(
  () => import("./pages/Components/CarouselComponent"),
);
const TextAreaComponent = lazy(
  () => import("./pages/Components/TextAreaComponent"),
);
const TooltipComponent = lazy(
  () => import("./pages/Components/TooltipComponent"),
);
const ToggleComponent = lazy(
  () => import("./pages/Components/ToggleComponent"),
);
const DrawerComponent = lazy(
  () => import("./pages/Components/DrawerComponent"),
);
const AlertModalComponent = lazy(
  () => import("./pages/Components/AlertModalComponent"),
);
const AlertComponent = lazy(() => import("./pages/Components/AlertComponent"));
const ComboboxComponent = lazy(
  () => import("./pages/Components/ComboboxComponent"),
);
const OTPInputComponent = lazy(
  () => import("./pages/Components/OTPInputComponent"),
);
const DatePickerComponent = lazy(
  () => import("./pages/Components/DatePickerComponent"),
);

// Lazy-loaded snippet pages
const MinutesToRead = lazy(() => import("./pages/Snippets/MinutesToRead"));
const UseDebounceHook = lazy(() => import("./pages/Snippets/UseDebounceHook"));
const FormatNumber = lazy(() => import("./pages/Snippets/FormatNumber"));
const Regex = lazy(() => import("./pages/Snippets/Regex"));
const AxiosInstance = lazy(() => import("./pages/Snippets/AxiosInstance"));
const Multer = lazy(() => import("./pages/Snippets/Multer"));
const Cloudinary = lazy(() => import("./pages/Snippets/Cloudinary"));
const ShuffleArray = lazy(() => import("./pages/Snippets/ShuffleArray"));
const ImageCompression = lazy(
  () => import("./pages/Snippets/ImageCompression"),
);
const ExpressTemplate = lazy(() => import("./pages/Snippets/ExpressTemplate"));
const CapitalizeFirstLetters = lazy(
  () => import("./pages/Snippets/CapitalizeFirstLetters"),
);
const BreakURLIntoPaths = lazy(
  () => import("./pages/Snippets/BreakUrlIntoPaths"),
);

const PageFallback = () => (
  <div className="flex min-h-[50vh] items-center justify-center px-6 py-16">
    <div className="h-5 w-5 animate-spin rounded-full border-2 border-zinc-300 border-t-zinc-900 dark:border-zinc-700 dark:border-t-zinc-100" />
  </div>
);

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50">
      <Analytics />
      <BrowserRouter>
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />

              {/* COMPONENTS */}
              <Route path="/components" element={<Components />}>
                <Route
                  index
                  element={<Navigate to="getting-started" replace />}
                />
                <Route path="getting-started" element={<GettingStarted />} />
                <Route path="packages" element={<PackageFile />} />
                <Route
                  path="tailwind-configuration"
                  element={<TailwindConfigComponent />}
                />
                <Route path="darkmode" element={<DarkModeFile />} />
                <Route path="accordion" element={<AccordionCodeComponent />} />
                <Route
                  path="primary-button"
                  element={<PrimaryButtonCodeComponent />}
                />
                <Route
                  path="secondary-button"
                  element={<SecondaryButtonCodeComponent />}
                />
                <Route
                  path="security-headers"
                  element={<SecurityHeadersCodeComponent />}
                />
                <Route path="loader" element={<LoaderCodeComponent />} />
                <Route path="input" element={<InputCodeComponent />} />
                <Route
                  path="password-input"
                  element={<PasswordInputCodeComponent />}
                />
                <Route path="timeline" element={<TimelineCodeComponent />} />
                <Route path="navbar" element={<NavbarCodeComponent />} />
                <Route path="footer" element={<FooterComponent />} />
                <Route path="card" element={<CardComponent />} />
                <Route path="table" element={<TableComponent />} />
                <Route path="modal" element={<ModalComponent />} />
                <Route path="avatar" element={<AvatarComponent />} />
                <Route path="checkbox" element={<CheckboxComponent />} />
                <Route path="radio" element={<RadioButtonComponent />} />
                <Route path="switch" element={<SwitchComponent />} />
                <Route path="progress" element={<ProgressComponent />} />
                <Route path="slider" element={<SliderComponent />} />
                <Route path="select" element={<SelectComponent />} />
                <Route
                  path="accordion-group"
                  element={<AccordionGroupComponent />}
                />
                <Route path="badge" element={<BadgeComponent />} />
                <Route path="carousel" element={<CarouselComponent />} />
                <Route path="textarea" element={<TextAreaComponent />} />
                <Route path="tooltip" element={<TooltipComponent />} />
                <Route path="toggle" element={<ToggleComponent />} />
                <Route path="drawer" element={<DrawerComponent />} />
                <Route path="alert" element={<AlertComponent />} />
                <Route path="alert-modal" element={<AlertModalComponent />} />
                <Route path="combobox" element={<ComboboxComponent />} />
                <Route path="otp-input" element={<OTPInputComponent />} />
                <Route path="date-picker" element={<DatePickerComponent />} />
              </Route>

              {/* CODE SNIPPETS */}
              <Route path="/code-snippets" element={<CodeSnippets />}>
                <Route
                  index
                  element={<Navigate to="use-debounce" replace />}
                />
                <Route path="minutes-to-read" element={<MinutesToRead />} />
                <Route path="use-debounce" element={<UseDebounceHook />} />
                <Route path="format-number" element={<FormatNumber />} />
                <Route path="regex" element={<Regex />} />
                <Route path="axios" element={<AxiosInstance />} />
                <Route path="multer" element={<Multer />} />
                <Route path="cloudinary" element={<Cloudinary />} />
                <Route path="shuffle-array" element={<ShuffleArray />} />
                <Route
                  path="image-compression"
                  element={<ImageCompression />}
                />
                <Route path="express-template" element={<ExpressTemplate />} />
                <Route
                  path="capitalize-first-letters"
                  element={<CapitalizeFirstLetters />}
                />
                <Route
                  path="break-url-into-paths"
                  element={<BreakURLIntoPaths />}
                />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>

          <Footer />
        </main>
      </BrowserRouter>
    </div>
  );
}

export default App;
