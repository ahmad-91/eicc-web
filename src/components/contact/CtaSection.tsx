import React from "react";
import { Link } from "lucide-react";

import { Icon } from "../common/Icon";

export function CtaSection() {
  return (
    <section className="  bg-cream">
      <div className="max-w-8xl mx-auto rounded-3xl bg-gradient-to-br from-navy via-primary to-navy p-10 md:p-16 text-center text-white">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4">
          جاهز لبدء مشروعك القادم؟
        </h2>
        <p className="text-white/80 mb-8 max-w-xl mx-auto">
          فريقنا مستعد لتقديم استشارة مجانية وعرض سعر مخصص يناسب متطلباتك.
        </p>
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-skylight text-navy font-bold hover:bg-white transition"
        >
          <Icon name="send" size={18} /> اتصل بنا الآن
        </Link>
      </div>
    </section>
  );
}
