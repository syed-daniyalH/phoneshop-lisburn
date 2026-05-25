// ============================================================
// App — composes all sections
// ============================================================

const App = () => (
  <React.Fragment>
    <AnnouncementBar />
    <Navbar />
    <main>
      <Hero />
      <StatsStrip />
      <Services />
      <HowItWorks />
      <RepairPricing />
      <BeforeAfter />
      <QuoteForm />
      <Products />
      <ShopGallery />
      <WhyUs />
      <Reviews />
      <Brands />
      <FAQ />
      <Contact />
    </main>
    <Footer />
    <Floaters />
  </React.Fragment>
);

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
