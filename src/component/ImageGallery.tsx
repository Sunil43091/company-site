export default function ImageGallery() {
  return (
    <section
      className="max-w-7xl mx-auto px-6 py-16"
      data-aos="fade-up"
      data-aos-duration="3000"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {/* Big Image */}
        <div className="group col-span-1 sm:col-span-2 rounded-2xl overflow-hidden shadow-lg relative">
          <img
            src="https://images.unsplash.com/photo-1603201667141-5a2d4c673378?q=80&w=1196&auto=format&fit=crop"
            alt=""
            className="w-full md:h-96 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>
        </div>

        {/* Right Big Image */}
        <div className="group rounded-2xl overflow-hidden shadow-lg relative">
          <img
            src="https://images.unsplash.com/photo-1637855195094-992d3d578f42?q=80&w=1170&auto=format&fit=crop"
            alt=""
            className="w-full md:h-96 object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition duration-500"></div>
        </div>

        {/* Small Images */}
        {images.map((img, i) => (
          <div
            key={i}
            className="group rounded-2xl overflow-hidden shadow-md relative"
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition duration-500"></div>
          </div>
        ))}
      </div>
    </section>
  );
}

const images = [ "https://images.unsplash.com/photo-1659241869140-3cb7cdff42fd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGl0JTIwY29tcGFueXxlbnwwfHwwfHx8MA%3D%3D",
   "https://media.istockphoto.com/id/1677375088/photo/data-lake-big-data-warehouse-data-lake-platform-analytics-technology.webp?a=1&b=1&s=612x612&w=0&k=20&c=7G6jgTE7qUIIeaTcehrdSvFlJraRqE_vgV2a95ZbCX0=",
   "https://media.istockphoto.com/id/2200128716/photo/ai-powers-big-data-analysis-and-automation-workflows-showcasing-neural-networks-and-data.webp?a=1&b=1&s=612x612&w=0&k=20&c=Wct3RqstuZiHOEexd0kSDNufRHJZ_ZcCeBUAkbWKjDo=", ];