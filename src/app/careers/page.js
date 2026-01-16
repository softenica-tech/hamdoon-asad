import BuildFuture from "./BuildFuture";
import CareerBanner from "./CareerBanner";
import HowToApply from "./HowToApply";
import JoinWorkForce from "./JoinWorkForce";
import ResumeForm from "./ResumeForm";
import WhyWorkWithUs from "./WhyWorkWithUs";

export const metadata = {
  title: "Careers | Hamdoon Asad",
  description: "Explore career opportunities and apply for jobs at Hamdoon Asad.",
};

export default function Career() {
    return (
        <>
            <CareerBanner />
            <BuildFuture />
            <WhyWorkWithUs />
            <JoinWorkForce />
            <HowToApply />
            <ResumeForm />
        </>
    );
}