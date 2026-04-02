import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const Testmonials = () => {
  return (
    <div className="testimonial pt-5">
      <div className="container">
        <div className="text-center my-5">
          <h2>Client Testimonial</h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 2000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          <SwiperSlide>
            <Card
              name="Shilpa Khurana"
              role="Co-founder, Skillofy.com"
              img="https://www.legalraasta.com/img/Rahul.webp"
              text=" Since Legalraasta's service fees are reasonable for a variety of
                legal services and they have a great team and a hassle-free
                experience, I would recommend them over others. I had a
                wonderful time and felt that the hour-long free consultation was
                worth it. Thanks for your help with Firm Reg.."
            />
          </SwiperSlide>

          <SwiperSlide>
            <Card
              name="Shikha Bhatia"
              role="Founder, Shiksha Learning "
              img="https://www.legalraasta.com/img/user2.webp"
              text=" Since Legalraasta's service fees are reasonable for a variety of
                legal services and they have a great team and a hassle-free
                experience, I would recommend them over others. I had a
                wonderful time and felt that the hour-long free consultation was
                worth it. Thanks for your help with Firm Reg.."
            />
          </SwiperSlide>

          <SwiperSlide>
            <Card
              name="Dinesh Singh"
              role="CEO, Cilpra Tech Pvt. Ltd."
              img="https://www.legalraasta.com/img/user3.webp"
              text=" Since Legalraasta's service fees are reasonable for a variety of
                legal services and they have a great team and a hassle-free
                experience, I would recommend them over others. I had a
                wonderful time and felt that the hour-long free consultation was
                worth it. Thanks for your help with Firm Reg.."
            />
          </SwiperSlide>

          <SwiperSlide>
            <Card
              name="Nitin Batra"
              role="CEO, CaterWow Pvt. Ltd."
              img="https://www.legalraasta.com/img/Rahul.webp"
              text=" Since Legalraasta's service fees are reasonable for a variety of
                legal services and they have a great team and a hassle-free
                experience, I would recommend them over others. I had a
                wonderful time and felt that the hour-long free consultation was
                worth it. Thanks for your help with Firm Reg.."
            />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

const Card = ({ name, role, img, text }) => {
  return (
    <div className="p-3  rounded bg-white h-100 shadow-sm item">
      <div className="d-flex border-bottom pb-2">
        <img
          src={img}
          alt={name}
          style={{ width: 60, height: 60 }}
          className="rounded-circle"
        />
        <div className="ps-3">
          <h5 className="text-primary mb-1">{name}</h5>
          <p className="mb-0">{role}</p>
        </div>
      </div>
      <p className="pt-3">{text}</p>
    </div>
  );
};

export default Testmonials;