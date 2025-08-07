"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useRef} from "react";

export default function TrendingSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="bg-black text-white px-4 md:px-12 py-6">
      <h2 className="text-xl md:text-2xl font-bold mb-4">Trending Now</h2>

      <div className="relative group flex items-center justify-center">
      
        <button
          ref={prevRef}
          className="z-10 h-[100px] absolute left-40 text-white bg-black hover:bg-white/20 transition p-3 rounded-full"
        >
         &#10094;
        </button>
        <button
          ref={nextRef}
          className="h-[100px] z-10 absolute right-40 text-white bg-black hover:bg-white/20 transition p-3 rounded-full"
        >
          &gt;
        </button>

        <Swiper
          modules={[Navigation]}
          spaceBetween={40}
          slidesPerView={4}x
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          className="w-[60vw] p-8"
        >
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('1.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">1</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('2.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">2</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('3.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">3</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('4.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">4</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('5.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">5</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('6.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">6</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('7.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">7</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div b   
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('8.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">8</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('9.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">9</h1>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="flex items-end overflow-hidden rounded-md bg-cover h-50 transform transition-transform duration-300 hover:scale-110"
              style={{ backgroundImage: "url('10.jpg')" }}
            >
              <h1 className="text-8xl text-black font-extrabold">10</h1>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}