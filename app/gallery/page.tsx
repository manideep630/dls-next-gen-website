import Image from "next/image";
import { Container } from "@/components/ui/Container";

export default function GalleryPage() {
  const imageOrder = [1, 2, 3, 4, 1, 2];

  return (
    <div className="animate-fade-in bg-gray-50 min-h-screen py-12 sm:py-16 lg:py-20">
      <Container size="xl">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12">
          <h1 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl text-navy-900 uppercase tracking-wider mb-4">
            GALLERY
          </h1>
          <div className="w-16 sm:w-20 h-[3px] bg-gold-500 mx-auto" />
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10 sm:mb-12">
          <div className="inline-flex rounded-full p-1.5 bg-white border border-gray-200 shadow-sm">
            <button
              type="button"
              className="px-5 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gold-500 text-navy-900 text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              PHOTOS
            </button>
            <button
              type="button"
              className="px-5 sm:px-8 py-2.5 sm:py-3 rounded-full bg-gray-100 text-navy-900 text-xs sm:text-sm font-bold uppercase tracking-wider"
            >
              VIDEOS
            </button>
          </div>
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mb-10 sm:mb-12">
          {imageOrder.map((imgNum, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-t-xl">
                <Image
                  src={`/images/gallery-placeholder-${imgNum}.svg`}
                  alt={`Gallery placeholder image ${idx + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        <div className="flex justify-center">
          <button
            type="button"
            className="px-6 sm:px-8 py-3 bg-navy-900 text-white rounded-md text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-navy-800 transition-colors"
          >
            VIEW MORE PHOTOS
          </button>
        </div>
      </Container>
    </div>
  );
}
