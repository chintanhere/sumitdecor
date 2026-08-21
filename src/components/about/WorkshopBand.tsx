import { getImageSrc } from "@/lib/utils";
import workshopImg from "@/assets/workshop.jpg";
import projectImg from "@/assets/project-2.jpg";

export function WorkshopBand() {
  return (
    <section className="bg-background py-8 sm:py-12">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <figure>
            <img
              src={getImageSrc(workshopImg)}
              alt="Panels being finished under quality control at the Sumit Decor workshop"
              loading="lazy"
              width={1600}
              height={1100}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-4 text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
              Quality control — every panel checked before dispatch
            </figcaption>
          </figure>
          <figure>
            <img
              src={getImageSrc(projectImg)}
              alt="A finished Sumit Decor interior installed on site"
              loading="lazy"
              width={1600}
              height={1100}
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="mt-4 text-[10px] tracking-[0.24em] text-muted-foreground uppercase">
              Installation — by the same team that made it
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
