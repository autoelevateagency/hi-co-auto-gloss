import type { ReactElement } from "react";

import { Footer } from "@/components/Footer/Footer";
import { Header } from "@/components/Header/Header";
import { Book } from "@/components/sections/Book/Book";
import { Brand } from "@/components/sections/Brand/Brand";
import { Hero } from "@/components/sections/Hero/Hero";
import { Services } from "@/components/sections/Services/Services";
import { Why } from "@/components/sections/Why/Why";
import { Work } from "@/components/sections/Work/Work";

const HomePage = (): ReactElement => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Brand />
        <Work />
        <Why />
        <Book />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
