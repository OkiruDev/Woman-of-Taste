import { motion } from "framer-motion";

const galleryImages = [
  {
    src: "/images/events/taste-cape-town.webp",
    alt: "A past Woman of Taste event at Taste of Cape Town",
    caption: "Rooms worth showing up for",
  },
  {
    src: "/images/events/food-lovers.webp",
    alt: "Food lovers gathering at a past Woman of Taste event",
    caption: "The tables we gather around",
  },
];

export default function EventGallery() {
  return (
    <section className="py-20 bg-[hsl(35,15%,93%)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="font-sans text-[11px] font-semibold tracking-[0.3em] uppercase text-[hsl(38,45%,50%)] mb-2 block">
            The Gallery
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light text-[hsl(225,50%,22%)]">
            Moments from past gatherings.
          </h2>
          <p className="font-sans text-base font-normal text-[hsl(28,18%,25%)] max-w-2xl mt-4 leading-relaxed">
            A look back at the tables, rooms and conversations that made previous Woman of Taste events what they were.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {galleryImages.map((image, i) => (
            <motion.figure
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.5 }}
              className="wot-tile-static overflow-hidden rounded-3xl border border-[hsl(35,15%,86%)] bg-[hsl(40,30%,98%)]"
            >
              <div className="h-[340px] sm:h-[420px] overflow-hidden bg-[hsl(225,50%,22%)]">
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <figcaption className="px-6 py-5 font-serif text-lg font-light italic text-[hsl(225,50%,28%)]">
                {image.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
