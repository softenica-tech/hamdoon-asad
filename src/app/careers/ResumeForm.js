import FileUploader from "./FileUploader";

export default function ResumeForm(){
    return(
        <section className="resume-form-section section-padding overflow-hidden">
            <div className="container">
                <div className="resume-form-main">
                    <h3 className="text-center" data-aos="fade-up" data-aos-duration="800">Submit <span>your cv</span></h3>

                    <form>
                        <div className="resume-form flex-row"> 
                            {/* <!-- Full Name --> */}
                            <div className="form-group" data-aos="fade-up" data-aos-duration="1000">
                                <input 
                                className="form-control"
                                type="text"
                                name="full_name"
                                placeholder="Full Name"
                                required
                                />
                                <span className="error-message d-none">Please enter your full name</span>
                            </div>

                            {/* <!-- Phone Number --> */}
                            <div className="form-group" data-aos="fade-up" data-aos-duration="1000">
                                <input 
                                className="form-control"
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                required
                                />
                                <span className="error-message d-none">Please enter a valid phone number</span>
                            </div>

                            {/* <!-- Email Address --> */}
                            <div className="form-group" data-aos="fade-up" data-aos-duration="1000">
                                <input 
                                className="form-control"
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                                />
                                <span className="error-message d-none">Please enter a valid email address</span>
                            </div>

                            {/* <!-- Job Category --> */}
                            <div className="form-group select-element relative" data-aos="fade-up" data-aos-duration="1000">
                                <select 
                                className="form-control" name="job_category" required>
                                    <option defaultValue="" disabled selected>Select Job Category</option>
                                    <option defaultValue="Civil">Civil</option>
                                    <option defaultValue="Electrical">Electrical</option>
                                    <option defaultValue="Mechanical">Mechanical</option>
                                    <option defaultValue="Plumbing">Plumbing</option>
                                    <option defaultValue="Helper">Helper</option>
                                </select>
                                <span className="error-message d-none">Please select a job category</span>
                            </div>

                             

                            {/* <!-- Upload CV --> */}
                            <div className="form-group file-uploader" data-aos="fade-up" data-aos-duration="1000">
                                <FileUploader />
                                <span className="error-message d-none">Please upload your CV</span>
                            </div>

                            {/* <!-- Message --> */}
                            <div className="form-group" data-aos="fade-up" data-aos-duration="1000">
                                <textarea 
                                className="form-control"
                                name="message"
                                rows="4"
                                placeholder="Message"
                                ></textarea>
                                <span className="error-message d-none"></span>
                            </div>

                            {/* <!-- Submit Button --> */}
                            <div className="form-group w-full text-center " data-aos="fade-up" data-aos-duration="1000">
                                <button type='submit' className="btn-primary">Submit
                                    <svg xmlns="http://www.w3.org/2000/svg" width="59" height="59" viewBox="0 0 59 59" fill="none">
                                    <circle cx="29.5" cy="29.5" r="29.5" fill="#F5821C"/>
                                    <path d="M22 37L36 23M36 23V32M36 23H27" stroke="#F5F5FC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </button>      
                            </div> 
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}