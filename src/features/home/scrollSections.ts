// Register in reading order so downstream measurements include the process pin.
import "../how-it-works/process";
import "../testimonials/testimonials";
import "../service-area/motion";
import { motionQueries, ScrollTrigger } from "../../shared/ui/scrollMotion";

// Only desktop pins insert spacers. A global refresh temporarily scrolls to
// zero and interrupts a touch gesture when this module arrives mid-scroll.
if (matchMedia(motionQueries.desktop).matches) ScrollTrigger.refresh();
