import { Helmet } from "react-helmet-async";
import Layout from "@/components/layout/Layout";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import Stats from "@/components/home/Stats";
import Services from "@/components/home/Services";
import Testimonials from "@/components/home/Testimonials";
import FAQ from "@/components/home/FAQ";
import BlogPreview from "@/components/home/BlogPreview";
import CTA from "@/components/home/CTA";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Paddock Parking | Heavy Equipment & Commercial Vehicle Storage Phoenix AZ</title>
        <meta name="description" content="Phoenix's premier heavy equipment and commercial vehicle storage facility. 24/7 secure access, automated gates, live cameras. 3 convenient locations. Call 602-922-3737." />
        <meta name="keywords" content="heavy equipment storage, commercial vehicle storage, truck parking, Phoenix storage yard, outdoor storage, contractor storage" />
        <link rel="canonical" href="https://paddockparking.com" />
      </Helmet>
      <Layout>
        <Hero />
        <Stats />
        <Features />
        <Services />
        <Testimonials />
        <FAQ />
        <BlogPreview />
        <CTA />
      </Layout>
    </>
  );
};

export default Index;
