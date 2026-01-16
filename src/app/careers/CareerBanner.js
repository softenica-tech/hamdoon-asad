import Image from "next/image";
import './career.scss';

export default function CareerBanner() {
  return (
    <section className="career-banner-main section-padding">
      <div className="container-fluid relative">
        <div className="career-banner">
            <Image 
              className="career-banner-image"
              src="/assets/images/career-banner.png"
              alt="Career Banner"
              fill
              style={{ objectFit: 'cover' }}
            />
            <div className="career-banner-text">
                <div className="container">     
                    <h1 data-aos="fade-up">Careers at <span>Hamdoon Asad </span></h1> 
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}