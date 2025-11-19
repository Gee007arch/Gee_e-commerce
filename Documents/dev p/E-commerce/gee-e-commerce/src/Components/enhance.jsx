import { useEffect, useState } from 'react';
import speakerImg from '../assets/jbl.png';

function Enhance() {
  const [timeLeft, setTimeLeft] = useState({ days: 5, hours: 23, minutes: 59, seconds: 35 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const Circle = ({ value, label }) => (
    <div className="w-16 h-16 sm:w-16 sm:h-16 rounded-full bg-white text-black flex flex-col items-center justify-center shadow-md ring-1 ring-gray-200">
      <p className="text-xl sm:text-xl font-bold tracking-tight">{String(value).padStart(2, '0')}</p>
      <p className="text-xs font-semibold text-center">{label}</p>
    </div>
  );

  return (
    <section className="px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-7xl mx-auto">
        <div className=" overflow-hidden bg-black ">
          

          <div className=" grid grid-cols-1 lg:grid-cols-2 items-center ">
            {/* Left content */}
            <div className=" text-white p-6 sm:p-10 lg:p-14">
              
              <p className="text-[#00FF66] font-semibold mb-4">Categories</p>
              <h1 className="text-4xl sm:text-6xl font-semibold leading-tight tracking-tight">
                Enhance Your
              </h1>
              <h2 className="text-4xl sm:text-6xl font-semibold leading-tight tracking-tight mt-2">
                Music Experience
              </h2>

              <div className="mt-8 flex sm:gap-6 max-md:space-x-3">
                <Circle value={timeLeft.hours} label="Hours" />
                <Circle value={timeLeft.days} label="Days" />
                <Circle value={timeLeft.minutes} label="Minutes" />
                <Circle value={timeLeft.seconds} label="Seconds" /> 
              </div>

              <button className="mt-8 inline-flex items-center justify-center bg-[#00FF66] hover:bg-[#00c96a] text-white font-semibold px-12 py-4 rounded-md transition-colors shadow-lg">
                Buy Now!
              </button>
            </div>

            {/* Right image */}
<div className="sm:p-10 lg:p-14 flex items-center justify-center custom-gradient  ">
  {/* Animated circular glow */}
  {/* <div className="absolute inset-0 flex items-center justify-center">
    <div className="w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle_at_70%_50%,rgba(255,255,255,0.35)_0%,rgba(0,0,0,1)_80%)] animate-pulse-slow"></div>
  </div> */}

  <img
    src={speakerImg}
    alt="JBL speaker"
    className=" w-full lg:max-w-[820px] max-h-[460px] object-contain "
  />
</div>








            
          </div>
        </div>
      </div>
    </section>
  );
}

export default Enhance;