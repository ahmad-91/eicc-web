// src/features/why/WhyIllustration.jsx
 export default function Logo({ logoType }) {
  return (
    <div className={`w-[62px] h-[62px] rounded-[14px] bg-gradient-to-br from-cream to-pale border border-skylight/30 flex items-center justify-center p-[1px] ${logoType}`}>
        <img src="/logo22.png" alt="" />
    </div>
  );
}
 export  function LogoHeader({ logoType }) {
  return (
    <div className={`w-[100px] h-[100px] rounded-[14px]   flex items-center justify-center p-[0px] ${logoType}`}>
        <img src="/logo22.png" alt="" />
    </div>
  );
}