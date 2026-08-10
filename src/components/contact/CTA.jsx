   

export default function CTA() {
 
  return (
    <>
      {/* CTA */}
      <section className="bg-cream dark:bg-darkbg  "
      >
        <div className="max-w-4xl mx-auto rounded-[32px] bg-gradient-to-br from-primary to-sky text-center px-8 py-16 md:py-20 relative overflow-hidden shadow-lift"
         data-aos="zoom-in">
          <div className="absolute -top-16 -right-16 w-72 h-72 rounded-full bg-white/10"></div>
          <div className="absolute -bottom-20 -left-10 w-96 h-96 rounded-full bg-white/5"></div>
          <h2 className="relative z-10 text-2xl md:text-4xl font-black text-white mb-4">
            هل تحتاج حلاً هندسياً مخصصاً؟
          </h2>
          <p className="relative z-10 text-white/85 mb-9">
            فريقنا المتخصص جاهز لتقديم الاستشارة المجانية وتصميم الحل الأمثل لمشروعك
          </p>
          <button
            className="relative z-10 px-12 py-4 bg-white text-primary font-extrabold rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            احصل على عرض سعر مجاني
          </button>
        </div>
      </section>

       
     </>
  );
}
     
