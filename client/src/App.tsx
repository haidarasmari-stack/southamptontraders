import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import BlogAdmin from "@/pages/BlogAdmin";
import BlogIndex from "@/pages/BlogIndex";
import BlogPost from "@/pages/BlogPost";
import BrowseLanding from "@/pages/BrowseLanding";
import BuilderArea from "@/pages/BuilderArea";
import ClaimListing from "./pages/ClaimListing";
import CostGuidePage from "./pages/CostGuidePage";
import { costGuides } from "./data/costGuides";
import BuilderProfile from "@/pages/BuilderProfile";
import BusinessListing from "@/pages/BusinessListing";
import PlanningPermissionSouthamptonGuide from "@/pages/PlanningPermissionSouthamptonGuide";
import BuildingRegulationsGuide from "@/pages/BuildingRegulationsGuide";
import BuildingProjectTimelineGuide from "@/pages/BuildingProjectTimelineGuide";
import HmoRulesSouthamptonGuide from "@/pages/HmoRulesSouthamptonGuide";
import ExtensionCostsHampshireGuide from "@/pages/ExtensionCostsHampshireGuide";
import ContentPages from "@/pages/ContentPages";
import Directory from "@/pages/Directory";
import ExtensionCostCalculator from "@/pages/ExtensionCostCalculator";
import FreeTools from "@/pages/FreeTools";
import GoogleSearchPreviewTool from "@/pages/GoogleSearchPreviewTool";
import LoftConversionCostCalculator from "@/pages/LoftConversionCostCalculator";
import PartyWallNoticeGenerator from "@/pages/PartyWallNoticeGenerator";
import PartyWallNoticeReply from "@/pages/PartyWallNoticeReply";
import PlanningPermissionChecker from "@/pages/PlanningPermissionChecker";
import QuoteInvoiceMaker from "@/pages/QuoteInvoiceMaker";
import ReviewRequestMaker from "@/pages/ReviewRequestMaker";
import Home from "@/pages/Home";
import HomeExtensionGuide from "@/pages/HomeExtensionGuide";
import HomeownerGuides from "@/pages/HomeownerGuides";
import LoftConversionGuide from "@/pages/LoftConversionGuide";
import CheckingABuilderGuide from "@/pages/CheckingABuilderGuide";
import PartyWallGuide from "@/pages/PartyWallGuide";
import LoftConversionsSouthamptonGuide from "@/pages/LoftConversionsSouthamptonGuide";
import HouseExtensionsWinchesterGuide from "@/pages/HouseExtensionsWinchesterGuide";
import ExtensionsTottonNewForestGuide from "@/pages/ExtensionsTottonNewForestGuide";
import SouthamptonTradesReport from "@/pages/SouthamptonTradesReport";
import NeighbourhoodPage from "@/pages/NeighbourhoodPage";
import PlanningPermissionGuide from "@/pages/PlanningPermissionGuide";
import ProjectBrief from "@/pages/ProjectBrief";
import ServiceAreaLanding from "@/pages/ServiceAreaLanding";
import Shortlist from "@/pages/Shortlist";
import { TradeArea, TradeHub, TraderProfile } from "@/pages/TradePages";
import { trades } from "@/data/trades";
import { ShortlistProvider } from "@/contexts/ShortlistContext";
import NotFound from "@/pages/NotFound";
import QuoteRequest from "@/pages/QuoteRequest";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import SiteFrame from "./components/SiteFrame";
import { ThemeProvider } from "./contexts/ThemeContext";

function ServiceLanding() { return <BrowseLanding kind="service" />; }
function LocationLanding() { return <BrowseLanding kind="location" />; }

const tradeRoutes = trades.map((trade) => ({ slug: trade.slug, profile: trade.profileBase }));

function Router() {
  return <Switch>
    <Route path="/" component={Home} />
    <Route path="/builders/:location/" component={Directory} />
    <Route path="/builder/reds-builders-limited/" component={BusinessListing} />
    <Route path="/builder/:slug/" component={BuilderProfile} />
    <Route path="/services/:slug/page/:page/" component={ServiceLanding} />
    <Route path="/locations/:slug/page/:page/" component={LocationLanding} />
    <Route path="/locations/southampton/:hood/" component={NeighbourhoodPage} />
    <Route path="/services/:slug/:area/page/:page/" component={ServiceAreaLanding} />
    <Route path="/services/:slug/:area/" component={ServiceAreaLanding} />
    <Route path="/services/:slug/" component={ServiceLanding} />
    <Route path="/locations/:slug/" component={LocationLanding} />
    {tradeRoutes.flatMap(({ slug, profile }) => [
      <Route key={`${slug}-hub`} path={`/${slug}/`}><TradeHub tradeSlug={slug} /></Route>,
      <Route key={`${slug}-area`} path={`/${slug}/:area/`}><TradeArea tradeSlug={slug} /></Route>,
      <Route key={`${profile}-profile`} path={`/${profile}/:slug/`}><TraderProfile tradeSlug={slug} /></Route>,
    ])}
    <Route path="/request-quote/" component={QuoteRequest} />
    <Route path="/project-brief/" component={ProjectBrief} />
    <Route path="/extension-cost-calculator/"><ExtensionCostCalculator /></Route>
    <Route path="/free-tools/" component={FreeTools} />
    <Route path="/loft-conversion-cost-calculator/" component={LoftConversionCostCalculator} />
    <Route path="/planning-permission-checker/" component={PlanningPermissionChecker} />
    <Route path="/party-wall-notice-generator/" component={PartyWallNoticeGenerator} />
    <Route path="/party-wall-notice-reply/" component={PartyWallNoticeReply} />
    <Route path="/quote-and-invoice-maker/" component={QuoteInvoiceMaker} />
    <Route path="/google-search-preview-tool/" component={GoogleSearchPreviewTool} />
    <Route path="/review-request-message-maker/" component={ReviewRequestMaker} />
    <Route path="/homeowner-guides/" component={HomeownerGuides} />
    <Route path="/blog/" component={BlogIndex} />
    <Route path="/blog/:slug/" component={BlogPost} />
    <Route path="/admin/blog/" component={BlogAdmin} />
    <Route path="/guides/home-extension-planning/" component={HomeExtensionGuide} />
    <Route path="/guides/loft-conversion/" component={LoftConversionGuide} />
    <Route path="/guides/checking-a-builder/" component={CheckingABuilderGuide} />
    <Route path="/guides/planning-permission/" component={PlanningPermissionGuide} />
    <Route path="/guides/party-wall-agreements/" component={PartyWallGuide} />
    <Route path="/guides/loft-conversions-southampton/" component={LoftConversionsSouthamptonGuide} />
    <Route path="/guides/house-extensions-winchester/" component={HouseExtensionsWinchesterGuide} />
    <Route path="/guides/planning-permission-southampton/" component={PlanningPermissionSouthamptonGuide} />
    <Route path="/guides/extension-costs-hampshire/" component={ExtensionCostsHampshireGuide} />
    <Route path="/guides/extensions-totton-new-forest/" component={ExtensionsTottonNewForestGuide} />
    <Route path="/guides/building-regulations-southampton/" component={BuildingRegulationsGuide} />
    <Route path="/guides/building-project-timeline/" component={BuildingProjectTimelineGuide} />
    <Route path="/guides/hmo-rules-southampton/" component={HmoRulesSouthamptonGuide} />
    <Route path="/guides/southampton-trades-report-2026/" component={SouthamptonTradesReport} />
    {costGuides.map((guide) => <Route key={guide.slug} path={guide.path}><CostGuidePage slug={guide.slug} /></Route>)}
    <Route path="/shortlist/" component={Shortlist} />
    <Route path="/builder-area/" component={BuilderArea} />
    <Route path="/claim-your-listing/" component={ClaimListing} />
    <Route path="/404" component={NotFound} />
    <Route path="/:slug/" component={ContentPages} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary><ThemeProvider defaultTheme="light"><TooltipProvider><Toaster /><ShortlistProvider><SiteFrame><Router /></SiteFrame></ShortlistProvider></TooltipProvider></ThemeProvider></ErrorBoundary>;
}
