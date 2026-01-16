import Image from "next/image";

export default function JoinWorkForce(){
    return(
        <section className="join-workforce-section section-padding">
            <div className="container-fluid">
                <div className="join-workforce-parent relative "> 
                    <div className="join-workforce-main">
                        <div className="container">
                            <div className="join-workforce-left" data-aos="fade-up" data-aos-duration="1000">
                                <h3>Join a Workforce That <span> Works for You</span></h3>
                                <p>Whether you’re starting out or have years of experience,
                                Hamdoon Asad is committed to helping you grow. 
                                Join us and be a part of a team that delivers excellence across every
                                    job site.
                                </p>
                                <button type='submit' className="btn-primary">Join Now
                                    <svg xmlns="http://www.w3.org/2000/svg" width="59" height="59" viewBox="0 0 59 59" fill="none">
                                        <circle cx="29.5" cy="29.5" r="29.5" fill="#F5821C"/>
                                        <path d="M22 37L36 23M36 23V32M36 23H27" stroke="#F5F5FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>
                            </div>
                        </div>

                    </div>
                    <div className="join-workforce-right">
                        <Image
                            src="/assets/images/workforce.png"
                            alt="Build Future"
                            fill
                            style={{ objectFit: 'cover' }}

                            // width={800}
                            // height={500}
                            // style={{ width: "100%", height: "auto" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}