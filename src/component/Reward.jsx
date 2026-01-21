import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { getAuth } from "firebase/auth";
import { toast } from "react-toastify";

function Reward() {
  const auth = getAuth();
  const [coins, setCoins] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);

  const giftCards = [
    {
      img: require("../assets/amazon.png"),
      name: "Amazon",
      details: "Claim Gift Cards worth ₹150",
      price: 150,
    },
    {
      img: require("../assets/dominos.jpeg"),
      name: "Dominos",
      details: "Claim Gift Cards worth ₹150",
      price: 150,
    },
    {
      img: require("../assets/swiggy.png"),
      name: "Swiggy",
      details: "Get ₹200 Gift Cards",
      price: 175,
    },
    {
      img: require("../assets/bigbasket.jpeg"),
      name: "Big Basket",
      details: "Claim Vouchers worth ₹200",
      price: 200,
    },
  ];

  // Fetch coins
  useEffect(() => {
    const fetchCoins = async () => {
      const uid = auth.currentUser?.uid;
      if (!uid) return;
      const ref = doc(db, "users", uid);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const userData = snap.data();
        animateCoins(userData.reward || 0);
      }
    };
    fetchCoins();
  }, []);

  // Animated coins
  const animateCoins = (finalValue) => {
    let start = 0;
    const duration = 600;
    const increment = finalValue / (duration / 16);

    const animate = () => {
      start += increment;
      if (start < finalValue) {
        setCoins(Math.floor(start));
        requestAnimationFrame(animate);
      } else {
        setCoins(finalValue);
      }
    };
    animate();
  };

  return (
<div className="w-full px-4"> 
  <hr className="mt-2" />

  <h2 className="text-xl font-semibold mb-4 mt-3 text-center">
    Reward
  </h2>

  <Swiper
    spaceBetween={20}
    slidesPerView={1.1}
    centeredSlides={true}
    onSlideChange={(swiper) => setCurrentIndex(swiper.activeIndex)}
    modules={[Pagination, FreeMode]}
  >
    {giftCards.map((card, index) => (
      <SwiperSlide key={index}>
        <div className="flex justify-center mb-8">

          <div
            className={`bg-white w-full max-w-[380px] rounded-3xl overflow-hidden transition-all duration-300 ${
              currentIndex === index
                ? "scale-[1.03] shadow-[0_6px_25px_rgba(0,0,0,0.14)]"
                : "scale-[0.96] opacity-90"
            }`}
          >
            {/* Image */}
            <div className="relative w-full">
              <img
                src={card.img}
                alt={card.name}
                className="w-full object-cover"
                style={{ aspectRatio: "16/10" }}
              />

              <div className="absolute bottom-3 left-3 bg-white px-3 py-[2px] text-xs font-semibold rounded-full shadow">
                {card.name}
              </div>
            </div>

            {/* User Coins */}
            <div className="flex w-full justify-between px-4 py-2 items-center">
              <p className="text-lg font-bold">Your Coins</p>

              <div className="text-[#0B6E4F] flex items-center text-lg font-semibold">
                <i className="fa-solid fa-coins mr-1"></i>
                {coins.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
              </div>
            </div>

            {/* Details */}
            <div className="text-center px-4 pb-3">
              <h3 className="text-lg font-bold">{card.name} Gift Card</h3>
              <p className="text-gray-600 text-base mt-1">{card.details}</p>
            </div>

            {/* Button */}
            <div className="p-4">
              <button className="w-full bg-[#0B6E4F] text-white py-3 rounded-2xl font-semibold text-[15px] active:scale-95 transition"
              onClick={()=>{
                toast.error("Insufficient Coins")
              }}
              >
                Unlock with <i className="fa-solid fa-coins mx-1"></i> {card.price}
              </button>
            </div>
          </div>

        </div>
      </SwiperSlide>
    ))}
  </Swiper>
  <hr className="mb-4" />

</div>

  );
}

export default Reward;
