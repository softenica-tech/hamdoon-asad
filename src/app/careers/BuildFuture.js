import Image from 'next/image';
import './career.scss';

export default function BuildFuture() {
  return (
    <section className="build-future-section section-padding">
      <div className="container">
        <div className="build-future-main flex-row">
            <div className="build-future-image relative" data-aos="fade-right" data-aos-duration="1200">
                <Image
                    src="/assets/images/build-future.png"
                    alt="Build Future"
                    width={700}
                    height={482}
                    style={{ width: "100%", height: "auto" }}
                />
            </div>
            <div className="build-future-content" data-aos="fade-left" data-aos-duration="1200">
                <h3>Build Your <br/> <span> Future with us</span></h3>
                <p> 
                  At Hamdoon Asad, we believe that our people are our greatest strength. We are always looking for skilled, hardworking, and reliable individuals to join our growing team across various trades and industries. If you’re passionate about your work and ready to be part of a professional workforce that values safety, integrity, and performance — we want to hear from you.
                </p>
                <button type='button' className="btn-primary">Book Now 
                    <svg xmlns="http://www.w3.org/2000/svg" width="59" height="59" viewBox="0 0 59 59" fill="none">
                      <circle cx="29.5" cy="29.5" r="29.5" fill="#F5821C"/>
                      <path d="M22 37L36 23M36 23V32M36 23H27" stroke="#F5F5FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                </button>
            </div>
        </div>
      </div>
    </section>
  );
}