import SocialLinks from "@/shared/elements/SocialLinks";
import { Link } from "react-router-dom";

// Footer 5 - Talha Speaks AI Nova (light style with grid background)

const DECO_SVG_1 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.1" d="M0 0L56.4024 33.572V90.336L0 56.46V0Z" fill="#515151" />
    </svg>
);

const DECO_SVG_2 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="113" height="68" viewBox="0 0 113 68" fill="none">
        <path
            opacity="0.3"
            d="M0 33.876L56.4024 0L112.805 33.876V34.1294L56.4024 68.0054L0 34.1294V33.876Z"
            fill="#515151"
        />
    </svg>
);

const DECO_SVG_3 = (
    <svg xmlns="http://www.w3.org/2000/svg" width="57" height="91" viewBox="0 0 57 91" fill="none">
        <path opacity="0.2" d="M56.4009 0L8.7738e-05 33.5367V90.2413L56.4009 56.4008V0Z" fill="#515151" />
    </svg>
);

export default function Footer5() {
    return (
        <footer className="container-2200">

            <div className="at-footer-area mp-footer-style pt-120 pb-20 bg-neutral-0 rounded-5 mx-lg-3 mx-2 p-relative fix">

                {/* Background grid */}
                <div className="position-absolute w-100 h-100 d-grid top-0 md:grid-cols-7 gap-0 z-0 opacity-10">

                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                            key={i}
                            className={
                                i === 3
                                    ? "position-relative h-100 border-r border-dark/01 md:border-none"
                                    : "position-relative h-100 overflow-hidden d-md-block border-dark/01"
                            }
                        >
                            <div className="absolute bottom-0 left-0 right-0 border-white/10" />

                            {i === 3 && (
                                <div className="absolute top-[20%] left-0 right-0 h-[30%] bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
                            )}
                        </div>
                    ))}

                </div>

                <div className="container p-relative z-index-1">

                    <div className="row g-4">

                        <div className="col-xxl-3 col-md-6">

                        </div>


                        <div className="col-xxl-3 col-lg-5 col-md-6 d-flex flex-column justify-content-between p-relative z-3">
                            <div>
                                <p className="fw-600 mb-2">Follow Talha Speaks AI</p>
                                <p className="mb-3">Build with AI. Learn by doing. Turn ideas into products.</p>
                                <SocialLinks />
                            </div>
                        </div>


                    </div>

                    <div className="at-footer-copyright-area pt-40">
                        <nav aria-label="Legal" className="d-flex flex-wrap justify-content-center gap-4 pb-4 fz-font-md">
                            <Link to="/privacy" className="text-decoration-underline">Privacy Policy</Link>
                            <Link to="/terms" className="text-decoration-underline">Terms of Service</Link>
                            <span style={{ opacity: 0.7 }}>© 2026 Talha Speaks AI</span>
                        </nav>

                        <div className="row">

                            <div className="col-12">

                                <div className="d-flex align-items-end justify-content-center lh-1 fz-200 mb-0 text-nowrap">

                                    I&apos;m{" "}

                                    <img
                                        src="/assets/imgs/pages/footer.png"
                                        alt="Talha Speaks AI"
                                        width={205}
                                        height={315}
                                        className="d-none d-md-block"
                                        style={{ width: "auto", height: "auto" }}
                                        loading="lazy"
                                    />{" "}

                                    Talha{" "}

                                    <sup className="fz-80 fw-400">
                                        ®
                                    </sup>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            <div className="bg-neutral-50 pt-20" />

        </footer>
    );
}