import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '@/app/page';

const CompanyAbout = React.lazy(() => import('@/app/company/about/page'));
const CompanyCareers = React.lazy(() => import('@/app/company/careers/page'));
const CompanyPartners = React.lazy(() => import('@/app/company/partners/page'));
const Contact = React.lazy(() => import('@/app/contact/page'));
const NetworkMap = React.lazy(() => import('@/app/network/network-map/page'));
const PopList = React.lazy(() => import('@/app/network/pop-list/page'));
const ApiDocs = React.lazy(() => import('@/app/platform/api-docs/page'));
const CustomerPortal = React.lazy(() => import('@/app/platform/customer-portal/page'));
const NetworkStatus = React.lazy(() => import('@/app/platform/network-status/page'));
const PrivacyPolicy = React.lazy(() => import('@/app/privacy-policy/page'));
const CloudConnect = React.lazy(() => import('@/app/products/cloud-connect/page'));
const DedicatedInternet = React.lazy(() => import('@/app/products/dedicated-internet/page'));
const InternetLeasedLine = React.lazy(() => import('@/app/products/internet-leased-line/page'));
const LastMile = React.lazy(() => import('@/app/products/last-mile/page'));
const ManagedSecurity = React.lazy(() => import('@/app/products/managed-security/page'));
const MplsVpn = React.lazy(() => import('@/app/products/mpls-vpn/page'));
const SdWan = React.lazy(() => import('@/app/products/sd-wan/page'));
const CaseStudies = React.lazy(() => import('@/app/resources/case-studies/page'));
const KnowledgeBase = React.lazy(() => import('@/app/resources/knowledge-base/page'));
const News = React.lazy(() => import('@/app/resources/news/page'));
const Enterprise = React.lazy(() => import('@/app/solutions/enterprise/page'));
const Government = React.lazy(() => import('@/app/solutions/government/page'));
const Healthcare = React.lazy(() => import('@/app/solutions/healthcare/page'));
const Sme = React.lazy(() => import('@/app/solutions/sme/page'));
const TermsOfService = React.lazy(() => import('@/app/terms-of-service/page'));

function App() {
  return (
    <Router>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading...</div>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company/about" element={<CompanyAbout />} />
          <Route path="/company/careers" element={<CompanyCareers />} />
          <Route path="/company/partners" element={<CompanyPartners />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/network/network-map" element={<NetworkMap />} />
          <Route path="/network/pop-list" element={<PopList />} />
          <Route path="/platform/api-docs" element={<ApiDocs />} />
          <Route path="/platform/customer-portal" element={<CustomerPortal />} />
          <Route path="/platform/network-status" element={<NetworkStatus />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/products/cloud-connect" element={<CloudConnect />} />
          <Route path="/products/dedicated-internet" element={<DedicatedInternet />} />
          <Route path="/products/internet-leased-line" element={<InternetLeasedLine />} />
          <Route path="/products/last-mile" element={<LastMile />} />
          <Route path="/products/managed-security" element={<ManagedSecurity />} />
          <Route path="/products/mpls-vpn" element={<MplsVpn />} />
          <Route path="/products/sd-wan" element={<SdWan />} />
          <Route path="/resources/case-studies" element={<CaseStudies />} />
          <Route path="/resources/knowledge-base" element={<KnowledgeBase />} />
          <Route path="/resources/news" element={<News />} />
          <Route path="/solutions/enterprise" element={<Enterprise />} />
          <Route path="/solutions/government" element={<Government />} />
          <Route path="/solutions/healthcare" element={<Healthcare />} />
          <Route path="/solutions/sme" element={<Sme />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
