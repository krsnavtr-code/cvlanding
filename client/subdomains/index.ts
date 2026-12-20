import { SubdomainModule } from "./types";
import AmityOnlineMbaPage from "./amityonlinemba/page";
import AmityOnlineMbaThankYou from "./amityonlinemba/thank-you";
import { metadata as amityOnlineMbaMetadata } from "./amityonlinemba/metadata";

import AmityOnlineMcaPage from "./amityonlinemca/page";
import AmityOnlineMcaThankYou from "./amityonlinemca/thank-you";
import { metadata as amityOnlineMcaMetadata } from "./amityonlinemca/metadata";

import AmityOnlineBbaPage from "./amityonlinebba/page";
import AmityOnlineBbaThankYou from "./amityonlinebba/thank-you";
import { metadata as amityOnlineBbaMetadata } from "./amityonlinebba/metadata";

import OnlineManipalMbaPage from "./onlinemanipalmba/page";
import OnlineManipalMbaThankYou from "./onlinemanipalmba/thank-you";
import { metadata as onlineManipalMbaMetadata } from "./onlinemanipalmba/metadata";

import OnlineManipalMcaPage from "./onlinemanipalmca/page";
import OnlineManipalMcaThankYou from "./onlinemanipalmca/thank-you";
import { metadata as onlineManipalMcaMetadata } from "./onlinemanipalmca/metadata";

import OnlineManipalBbaPage from "./onlinemanipalbba/page";
import OnlineManipalBbaThankYou from "./onlinemanipalbba/thank-you";
import { metadata as onlineManipalBbaMetadata } from "./onlinemanipalbba/metadata";

import IgnouOnlineMbaPage from "./ignouonlinemba/page";
import IgnouOnlineMbaThankYou from "./ignouonlinemba/thank-you";
import { metadata as ignouOnlineMbaMetadata } from "./ignouonlinemba/metadata";

import IgnouOnlineMcaPage from "./ignouonlinemca/page";
import IgnouOnlineMcaThankYou from "./ignouonlinemca/thank-you";
import { metadata as ignouOnlineMcaMetadata } from "./ignouonlinemca/metadata";

import IimsrLandingPage from "./iimsr/page";
import IimsrThankYou from "./iimsr/thank-you";
import { metadata as iimsrMetadata } from "./iimsr/metadata";

import GlaOnlineMcaPage from "./glaonlinemca/page";
import GlaOnlineMcaThankYou from "./glaonlinemca/thank-you";
import { metadata as glaOnlineMcaMetadata } from "./glaonlinemca/metadata";

import GlaOnlineBcaPage from "./glaonlinebca/page";
import GlaOnlineBcaThankYou from "./glaonlinebca/thank-you";
import { metadata as glaOnlineBcaMetadata } from "./glaonlinebca/metadata";

import GlaOnlineBbaPage from "./glaonlinebba/page";
import GlaOnlineBbaThankYou from "./glaonlinebba/thank-you";
import { metadata as glaOnlineBbaMetadata } from "./glaonlinebba/metadata";

import GlaOnlineMbaPage from "./glaonlinemba/page";
import GlaOnlineMbaThankYou from "./glaonlinemba/thank-you";
import { metadata as glaOnlineMbaMetadata } from "./glaonlinemba/metadata";

import LpuOnlineBbaPage from "./lpuonlinebba/page";
import LpuOnlineBbaThankYou from "./lpuonlinebba/thank-you";
import { metadata as lpuOnlineBbaMetadata } from "./lpuonlinebba/metadata";

import LpuOnlineMcaPage from "./lpuonlinemca/page";
import LpuOnlineMcaThankYou from "./lpuonlinemca/thank-you";
import { metadata as lpuOnlineMcaMetadata } from "./lpuonlinemca/metadata";

import LpuOnlineBcaPage from "./lpuonlinebca/page";
import LpuOnlineBcaThankYou from "./lpuonlinebca/thank-you";
import { metadata as lpuOnlineBcaMetadata } from "./lpuonlinebca/metadata";

import CuOnlineMbaPage from "./cuonlinemba/page";
import CuOnlineMbaThankYou from "./cuonlinemba/thank-you";
import { metadata as cuOnlineMbaMetadata } from "./cuonlinemba/metadata";

import CuOnlineMcaPage from "./cuonlinemca/page";
import CuOnlineMcaThankYou from "./cuonlinemca/thank-you";
import { metadata as cuOnlineMcaMetadata } from "./cuonlinemca/metadata";

import CuOnlineBbaPage from "./cuonlinebba/page";
import CuOnlineBbaThankYou from "./cuonlinebba/thank-you";
import { metadata as cuOnlineBbaMetadata } from "./cuonlinebba/metadata";

import CuOnlineBcaPage from "./cuonlinebca/page";
import CuOnlineBcaThankYou from "./cuonlinebca/thank-you";
import { metadata as cuOnlineBcaMetadata } from "./cuonlinebca/metadata";

export const SUBDOMAIN_REGISTRY: Record<string, SubdomainModule> = {
  lpuonlinebba: {
    Component: LpuOnlineBbaPage,
    ThankYouComponent: LpuOnlineBbaThankYou,
    metadata: lpuOnlineBbaMetadata,
  },
  lpuonlinemca: {
    Component: LpuOnlineMcaPage,
    ThankYouComponent: LpuOnlineMcaThankYou,
    metadata: lpuOnlineMcaMetadata,
  },
  lpuonlinebca: {
    Component: LpuOnlineBcaPage,
    ThankYouComponent: LpuOnlineBcaThankYou,
    metadata: lpuOnlineBcaMetadata,
  },
  cuonlinemba: {
    Component: CuOnlineMbaPage,
    ThankYouComponent: CuOnlineMbaThankYou,
    metadata: cuOnlineMbaMetadata,
  },
  cuonlinemca: {
    Component: CuOnlineMcaPage,
    ThankYouComponent: CuOnlineMcaThankYou,
    metadata: cuOnlineMcaMetadata,
  },
  cuonlinebba: {
    Component: CuOnlineBbaPage,
    ThankYouComponent: CuOnlineBbaThankYou,
    metadata: cuOnlineBbaMetadata,
  },
  cuonlinebca: {
    Component: CuOnlineBcaPage,
    ThankYouComponent: CuOnlineBcaThankYou,
    metadata: cuOnlineBcaMetadata,
  },
  glaonlinemba: {
    Component: GlaOnlineMbaPage,
    ThankYouComponent: GlaOnlineMbaThankYou,
    metadata: glaOnlineMbaMetadata,
  },
  glaonlinebba: {
    Component: GlaOnlineBbaPage,
    ThankYouComponent: GlaOnlineBbaThankYou,
    metadata: glaOnlineBbaMetadata,
  },
  glaonlinebca: {
    Component: GlaOnlineBcaPage,
    ThankYouComponent: GlaOnlineBcaThankYou,
    metadata: glaOnlineBcaMetadata,
  },
  glaonlinemca: {
    Component: GlaOnlineMcaPage,
    ThankYouComponent: GlaOnlineMcaThankYou,
    metadata: glaOnlineMcaMetadata,
  },
  iimsr: {
    Component: IimsrLandingPage,
    ThankYouComponent: IimsrThankYou,
    metadata: iimsrMetadata,
  },
  iimsradmissions: {
    Component: IimsrLandingPage,
    ThankYouComponent: IimsrThankYou,
    metadata: iimsrMetadata,
  },
  amityonlinemba: {
    Component: AmityOnlineMbaPage,
    ThankYouComponent: AmityOnlineMbaThankYou,
    metadata: amityOnlineMbaMetadata,
  },
  amityonlinemca: {
    Component: AmityOnlineMcaPage,
    ThankYouComponent: AmityOnlineMcaThankYou,
    metadata: amityOnlineMcaMetadata,
  },
  amityonlinebba: {
    Component: AmityOnlineBbaPage,
    ThankYouComponent: AmityOnlineBbaThankYou,
    metadata: amityOnlineBbaMetadata,
  },
  onlinemanipalmba: {
    Component: OnlineManipalMbaPage,
    ThankYouComponent: OnlineManipalMbaThankYou,
    metadata: onlineManipalMbaMetadata,
  },
  onlinemanipalmca: {
    Component: OnlineManipalMcaPage,
    ThankYouComponent: OnlineManipalMcaThankYou,
    metadata: onlineManipalMcaMetadata,
  },
  onlinemanipalbba: {
    Component: OnlineManipalBbaPage,
    ThankYouComponent: OnlineManipalBbaThankYou,
    metadata: onlineManipalBbaMetadata,
  },
  ignouonlinemba: {
    Component: IgnouOnlineMbaPage,
    ThankYouComponent: IgnouOnlineMbaThankYou,
    metadata: ignouOnlineMbaMetadata,
  },
  ignouonlinemca: {
    Component: IgnouOnlineMcaPage,
    ThankYouComponent: IgnouOnlineMcaThankYou,
    metadata: ignouOnlineMcaMetadata,
  },
};

export function getSubdomainModule(subdomain: string): SubdomainModule | null {
  const normalized = (subdomain || "").toLowerCase().trim();
  return SUBDOMAIN_REGISTRY[normalized] || null;
}

export function getAllSubdomainSlugs(): string[] {
  return Object.keys(SUBDOMAIN_REGISTRY);
}

export function isValidSubdomain(subdomain: string): boolean {
  const normalized = (subdomain || "").toLowerCase().trim();
  return Boolean(SUBDOMAIN_REGISTRY[normalized]);
}
