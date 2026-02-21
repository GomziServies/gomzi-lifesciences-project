import React, { lazy } from "react";
import { Route, Routes } from "react-router-dom";

//User Account
import Home from "./pages/home";
import ProteinPowder from "./pages/third-party-manufacturing.jsx/protein-powder";
import SportsNutritionSupplements from "./pages/third-party-manufacturing.jsx/sports-nutrition-supplements";
import PeanutButter from "./pages/third-party-manufacturing.jsx/peanut-butter";
import EnergyDrink from "./pages/third-party-manufacturing.jsx/energy-drinks";
import AboutUs from "./pages/nutrition/aboutUs";
import HowToStartAPrivateLabelSupplementBrandInIndia from "./pages/white-labelling-blogs/how-to-start-a-private-label-supplement-brand-in-india";
import WhyPartneringWithTheRightContractManufacturer from "./pages/white-labelling-blogs/why-partnering-with-the-right-contract-manufacturer";
// import Sitemap from '../src/components/partials/sitemap';

//Profile
const UserProfile = lazy(() => import("./pages/account/profile"));

// nutrition
const BulkInquiryNutrition = lazy(() =>
  import("./pages/nutrition/bulk-inquriy-nutrition")
);
const TrainerNutrition = lazy(() =>
  import("./pages/nutrition/trainer-nutrition")
);
const ContactUs = lazy(() => import("./pages/nutrition/contact-us"));
const TermsConditionCustomer = lazy(() =>
  import("./pages/nutrition/terms-condition-customer")
);
const PrivacyPolicyCustomer = lazy(() =>
  import("./pages/nutrition/privacy-policy-customer")
);
const ShippingPolicyCustomer = lazy(() =>
  import("./pages/nutrition/shipping-policy-customer")
);
const CancellationPolicyCustomer = lazy(() =>
  import("./pages/nutrition/cancellation-policy-customer")
);
const PricingPolicyCustomer = lazy(() =>
  import("./pages/nutrition/pricing-policy-customer")
);
const ReturnAndRefundPolicyCustomer = lazy(() =>
  import("./pages/nutrition/return-and-refund-policy-customer")
);
const WhiteLabelling = lazy(() => import("./pages/nutrition/white-labelling"));
const ThankYouProductPage = lazy(() =>
  import("./pages/nutrition/thank-you-purchase-product")
);

// ScrollRestoration
// import ScrollRestoration from "./components/scroll-restoration";
const ScrollRestoration = lazy(() => import("./components/scroll-restoration"));

//404
const NotFoundPage = lazy(() => import("./pages/404"));

// Read-more-blogs
const Readmoreblogs = lazy(() =>
  import("./components/nutrition/read-more-blogs")
);

// Blogs
const TopSupplementsForWeightGain = lazy(() =>
  import("./pages/blogs/top-supplements-for-weight-gain")
);
const HowSupplementsHelpYouLiveHealthyLife = lazy(() =>
  import("./pages/blogs/how-supplements-help-you-live-healthy-life")
);
const BestWheyProteinInIndia = lazy(() =>
  import("./pages/blogs/best-whey-protein-in-india")
);
const Wheyisolatevsconcentratewhichoneactuallydeliversbetterresultsin2026 =
  lazy(() =>
    import(
      "./pages/blogs/whey-isolate-vs-concentrate-which-one-actually-delivers-better-results-in-2026"
    )
  );

const Howtolaunchasupplementbrandwithlowmoqmanufacturersthe2026startupblueprint =
  lazy(() =>
    import(
      "./pages/blogs/how-to-launch-a-supplement-brand-with-low-moq-manufacturers-the-2026-startup-blueprint"
    )
  );

const Frommassproductiontomicrobatcheshowtolaunchapersonalizedsupplementline =
  lazy(() =>
    import(
      "./pages/blogs/from-mass-production-to-micro-batches-how-to-launch-a-personalized-supplement-line"
    )
  );

const Howtoeducateconsumersaboutsafeeffectivenutraceuticaluse = lazy(() =>
  import(
    "./pages/blogs/how-to-educate-consumers-about-safe-effective-nutraceutical-use"
  )
);

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />

        {/*third party manufacturing */}
        <Route
          path="/third-party-manufacturing/protein-powder"
          element={<ProteinPowder />}
        />

        <Route
          path="/third-party-manufacturing/sports-nutrition-supplements"
          element={<SportsNutritionSupplements />}
        />

        <Route
          path="/third-party-manufacturing/energy-drinks"
          element={<EnergyDrink />}
        />

        <Route
          path="/third-party-manufacturing/peanut-butter"
          element={<PeanutButter />}
        />

        {/* nutrition */}

        {/* read-more-blogs */}
        <Route path="/read-more-blogs" element={<Readmoreblogs />} />

        {/* blogs */}
        <Route
          path="/blogs/top-supplements-for-weight-gain"
          element={<TopSupplementsForWeightGain />}
        />
        <Route
          path="/blogs/how-supplements-help-you-live-healthy-life"
          element={<HowSupplementsHelpYouLiveHealthyLife />}
        />
        <Route
          path="/blogs/best-whey-protein-in-india"
          element={<BestWheyProteinInIndia />}
        />
        <Route
          path="/nutrition/trainer-nutrition"
          element={<TrainerNutrition />}
        />
        <Route
          path="/nutrition/bulk-inquiry-nutrition"
          element={<BulkInquiryNutrition />}
        />
        <Route path="/nutrition/white-labelling" element={<WhiteLabelling />} />

        {/* white labelling blogs */}

        <Route
          path="/blogs/how-to-start-a-private-label-supplement-brand-in-india"
          element={<HowToStartAPrivateLabelSupplementBrandInIndia />}
        />
        <Route
          path="/blogs/why-partnering-with-the-right-contract-manufacturer"
          element={<WhyPartneringWithTheRightContractManufacturer />}
        />
        <Route
          path="/blogs/whey-isolate-vs-concentrate-which-one-actually-delivers-better-results-in-2026"
          element={
            <Wheyisolatevsconcentratewhichoneactuallydeliversbetterresultsin2026 />
          }
        />
        <Route
          path="/blogs/how-to-launch-a-supplement-brand-with-low-moq-manufacturers-the-2026-startup-blueprint"
          element={
            <Howtolaunchasupplementbrandwithlowmoqmanufacturersthe2026startupblueprint />
          }
        />
        <Route
          path="/blogs/from-mass-production-to-micro-batches-how-to-launch-a-personalized-supplement-line"
          element={
            <Frommassproductiontomicrobatcheshowtolaunchapersonalizedsupplementline />
          }
        />
        <Route
          path="/blogs/how-to-educate-consumers-about-safe-effective-nutraceutical-use"
          element={<Howtoeducateconsumersaboutsafeeffectivenutraceuticaluse />}
        />

        <Route path="/nutrition/contact-us" element={<ContactUs />} />
        <Route
          path="/nutrition/terms-condition-customer"
          element={<TermsConditionCustomer />}
        />
        <Route
          path="/nutrition/privacy-policy-customer"
          element={<PrivacyPolicyCustomer />}
        />
        <Route
          path="/nutrition/shipping-policy-customer"
          element={<ShippingPolicyCustomer />}
        />
        <Route
          path="/nutrition/cancellation-policy-customer"
          element={<CancellationPolicyCustomer />}
        />
        <Route
          path="/nutrition/pricing-policy-customer"
          element={<PricingPolicyCustomer />}
        />
        <Route
          path="/nutrition/return-and-refund-policy-customer"
          element={<ReturnAndRefundPolicyCustomer />}
        />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route
          path="/nutrition/thank-you-for-order"
          element={<ThankYouProductPage />}
        />
        {/* nutrition */}
        {/* User Profile */}
        <Route path="/user/profile" element={<UserProfile />} />
        {/* Add a catch-all route for unmatched routes */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ScrollRestoration />
    </>
  );
}

export default App;
