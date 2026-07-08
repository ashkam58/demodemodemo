import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Mousewheel, Pagination, Keyboard } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import BuildTheWebLesson from './components/BuildTheWebLesson';
import CodingLesson from './components/CodingLesson';
import PythonLesson from './components/PythonLesson';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="w-full h-screen bg-black">
      <Swiper
        direction={'vertical'}
        slidesPerView={1}
        spaceBetween={0}
        mousewheel={true}
        keyboard={{
          enabled: true,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Mousewheel, Pagination, Keyboard]}
        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
        className="mySwiper"
      >
        <SwiperSlide>
          <div className="w-full h-full">
            <CodingLesson isActive={activeIndex === 0} />
          </div>
        </SwiperSlide>
        
        <SwiperSlide>
          <div className="w-full h-full">
             <BuildTheWebLesson isActive={activeIndex === 1} />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="w-full h-full">
            <PythonLesson isActive={activeIndex === 2} />
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
