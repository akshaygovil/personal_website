// components/PhysiqueSection.tsx
import Image from "next/image";

const PHOTOS = [
    { src: "/physique/front.jpg", width: 480, height: 600, alt: "Akshay, mirror selfie, front" },
    { src: "/physique/mirror.jpg", width: 456, height: 570, alt: "Akshay, mirror selfie, relaxed" },
];

export function PhysiqueSection() {
    return (
        <section className="section" id="training">
            <div className="container">
                <div className="sectionContent">
                    <article className="phy">
                        <div className="phyCopy">
                            <p className="phyLabel">Outside of work</p>
                            <h2 className="phyTitle">I'm quite jacked</h2>
                        </div>

                        <div className="phyPhotos">
                            {PHOTOS.map((p) => (
                                <figure key={p.src} className="phyShot">
                                    <Image
                                        src={p.src}
                                        alt={p.alt}
                                        width={p.width}
                                        height={p.height}
                                        sizes="(max-width: 900px) 48vw, 460px"
                                    />
                                </figure>
                            ))}
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
}
