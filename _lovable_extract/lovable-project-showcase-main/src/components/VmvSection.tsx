import { Icon } from "@/components/Icon";
import { Kicker } from "@/components/SectionHeading";
import { vision, mission } from "@/data/eicc";

/**
 * Sticky-stack VMV section — matches HTML reference exactly.
 *
 * NOTE: sticky cards MUST NOT be wrapped with `data-aos` (or any ancestor
 * with `transform`), because CSS `position: sticky` breaks when any
 * parent between the sticky element and its scroll container has a
 * transform applied.
 */
export function VmvSection() {
  return (
    <section className="vmv-section">
      <div className="max-w-[1280px] mx-auto">
        <div className="section-head">
          <Kicker num="02 · رؤيتنا · مهمتنا · قيمنا" center />
          <h2 className="section-title" data-aos="wipe-right">
            نقود <em>بالتزام وابتكار</em>
          </h2>
        </div>
        <div className="sticky-stack">
          <article className="sticky-card" style={{ top: 96 }}>
            <div className="sticky-card-head">
              <div className="vmv-icon style-a"><Icon name="diamond" size={22} /></div>
              <div>
                <span className="vmv-tag">VISION</span>
                <h3 className="vmv-title">رؤيتنا</h3>
              </div>
            </div>
            <p className="vmv-body">{vision}</p>
          </article>
          <article className="sticky-card" style={{ top: 120 }}>
            <div className="sticky-card-head">
              <div className="vmv-icon style-b"><Icon name="target" size={22} /></div>
              <div>
                <span className="vmv-tag">MISSION</span>
                <h3 className="vmv-title">رسالتنا</h3>
              </div>
            </div>
            <p className="vmv-body">{mission}</p>
          </article>
          <article className="sticky-card" style={{ top: 144 }}>
            <div className="sticky-card-head">
              <div className="vmv-icon style-a"><Icon name="shield" size={22} /></div>
              <div>
                <span className="vmv-tag">VALUES</span>
                <h3 className="vmv-title">قيمنا</h3>
              </div>
            </div>
            <p className="vmv-body">
              نلتزم بمجموعة من القيم التي تحكم عملنا وعلاقتنا مع عملائنا وشركائنا.
            </p>
            <div className="vmv-chips">
              <span className="vmv-chip"><Icon name="target" size={13} />الاحترافية</span>
              <span className="vmv-chip"><Icon name="check" size={13} />الشفافية</span>
              <span className="vmv-chip"><Icon name="bulb" size={13} />الابتكار</span>
              <span className="vmv-chip"><Icon name="shield" size={13} />السلامة</span>
              <span className="vmv-chip"><Icon name="leaf" size={13} />الاستدامة</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
