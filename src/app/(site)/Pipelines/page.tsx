import Breadcrumb from "@/components/Common/Breadcrumb";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pipelines | Play SaaS Starter Kit and Boilerplate for Next.js",
  description: "This is Pipelines page description",
};

const PipelinesPage = () => {
  return (
    <main>
      <Breadcrumb pageName="Pipelines Page" />
      
      <section className="py-20 md:py-[120px]">
        <div className="container px-4">
          <div className="mx-auto max-w-[800px] text-center">
            <h1 className="mb-6 text-3xl font-bold text-dark dark:text-white">
              Pipelines
            </h1>
            <p className="text-base text-body-color dark:text-dark-6">
              Your pipelines content goes here.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
};

export default PipelinesPage;