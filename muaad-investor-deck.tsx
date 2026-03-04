import { useState, useEffect, useCallback } from "react";

const YELLOW = "#F5C518";
const BLACK = "#1A1A1A";
const DARK = "#2D2D2D";
const GRAY = "#6B7280";
const LIGHT = "#F8F8F8";
const WHITE = "#FFFFFF";

const MuaadLogo = ({ size = 48, color = BLACK }) => (
  <svg width={size} height={size * 0.7} viewBox="0 0 120 84" fill="none">
    <text x="60" y="65" textAnchor="middle" fontFamily="serif" fontSize="58" fontWeight="bold" fill={color}>مُعاد</text>
    <circle cx="62" cy="12" r="8" fill={YELLOW} />
    <path d="M58 12 L62 20 L66 12" fill={YELLOW} />
  </svg>
);

const SlideNumber = ({ current, total }) => (
  <div style={{ position: "absolute", bottom: 20, left: 40, fontSize: 13, color: GRAY, fontFamily: "system-ui", direction: "ltr" }}>
    {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
  </div>
);

const Footer = () => (
  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: `linear-gradient(to left, ${YELLOW}, ${BLACK})` }} />
);

const YellowAccent = ({ style }) => (
  <div style={{ width: 60, height: 5, background: YELLOW, borderRadius: 3, ...style }} />
);

const Tag = ({ children, dark }) => (
  <span style={{
    display: "inline-block", padding: "6px 16px", borderRadius: 20,
    background: dark ? BLACK : `${YELLOW}22`, color: dark ? YELLOW : BLACK,
    fontSize: 13, fontWeight: 600, margin: "3px 4px"
  }}>{children}</span>
);

const Card = ({ title, children, accent, icon, style }) => (
  <div style={{
    background: WHITE, borderRadius: 16, padding: "28px 24px",
    boxShadow: "0 2px 20px rgba(0,0,0,0.06)", position: "relative", overflow: "hidden",
    border: `1px solid ${accent ? YELLOW : "#eee"}`, ...style
  }}>
    {accent && <div style={{ position: "absolute", top: 0, right: 0, left: 0, height: 4, background: YELLOW }} />}
    {icon && <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>}
    {title && <div style={{ fontSize: 16, fontWeight: 700, color: BLACK, marginBottom: 10 }}>{title}</div>}
    <div style={{ fontSize: 14, color: DARK, lineHeight: 1.8 }}>{children}</div>
  </div>
);

const StatBox = ({ value, label, dark }) => (
  <div style={{
    background: dark ? BLACK : YELLOW, borderRadius: 14, padding: "22px 18px",
    textAlign: "center", minWidth: 130, flex: 1
  }}>
    <div style={{ fontSize: 28, fontWeight: 800, color: dark ? YELLOW : BLACK, marginBottom: 4 }}>{value}</div>
    <div style={{ fontSize: 12, color: dark ? "#ccc" : DARK, fontWeight: 500 }}>{label}</div>
  </div>
);

const FlowStep = ({ num, title, desc, isLast }) => (
  <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: isLast ? 0 : 20 }}>
    <div style={{
      minWidth: 36, height: 36, borderRadius: "50%", background: YELLOW,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 800, fontSize: 15, color: BLACK, position: "relative"
    }}>
      {num}
      {!isLast && <div style={{ position: "absolute", top: 36, left: "50%", width: 2, height: 20, background: "#ddd", transform: "translateX(-50%)" }} />}
    </div>
    <div>
      <div style={{ fontWeight: 700, fontSize: 15, color: BLACK, marginBottom: 2 }}>{title}</div>
      <div style={{ fontSize: 13, color: GRAY, lineHeight: 1.7 }}>{desc}</div>
    </div>
  </div>
);

const CompareCol = ({ title, items, dark }) => (
  <div style={{
    flex: 1, background: dark ? BLACK : WHITE, borderRadius: 16, padding: "24px 20px",
    border: dark ? "none" : `2px solid ${YELLOW}`
  }}>
    <div style={{
      fontSize: 17, fontWeight: 800, color: dark ? YELLOW : BLACK,
      marginBottom: 18, textAlign: "center", paddingBottom: 12,
      borderBottom: `2px solid ${dark ? "#333" : YELLOW}`
    }}>{title}</div>
    {items.map((it, i) => (
      <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 12 }}>
        <span style={{ color: dark ? YELLOW : BLACK, fontSize: 16, marginTop: 2 }}>◆</span>
        <span style={{ fontSize: 13, color: dark ? "#ddd" : DARK, lineHeight: 1.7 }}>{it}</span>
      </div>
    ))}
  </div>
);

const slideBase = {
  width: "100%", height: "100%", direction: "rtl", fontFamily: "'Segoe UI', Tahoma, Arial, sans-serif",
  position: "relative", overflow: "hidden", boxSizing: "border-box"
};

const slides = [
  // ===== 1: COVER =====
  ({ w, h }) => (
    <div style={{ ...slideBase, background: `linear-gradient(135deg, ${BLACK} 0%, #0a0a0a 100%)`, display: "flex" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 60px", zIndex: 2 }}>
        <div style={{ width: 70, height: 5, background: YELLOW, borderRadius: 3, marginBottom: 30 }} />
        <div style={{ fontSize: Math.min(w * 0.07, 64), fontWeight: 900, color: WHITE, marginBottom: 16, lineHeight: 1.1 }}>مُعاد</div>
        <div style={{ fontSize: Math.min(w * 0.022, 22), color: "#ccc", lineHeight: 1.8, marginBottom: 30, maxWidth: 500 }}>
          منصة استثمارية ذكية في السكراب والهدم
          <br />عبر المزادات الحكومية الرسمية
        </div>
        <div style={{ display: "inline-flex", background: YELLOW, color: BLACK, padding: "12px 30px", borderRadius: 30, fontWeight: 700, fontSize: 15, width: "fit-content" }}>
          عرض استثماري — المستثمرين الأفراد
        </div>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "45%", background: `linear-gradient(to right, rgba(0,0,0,0.8), transparent)`, zIndex: 1 }} />
      <div style={{
        position: "absolute", left: 0, top: 0, bottom: 0, width: "50%",
        background: `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><rect fill="${BLACK}"/><circle cx="200" cy="200" r="150" fill="none" stroke="${YELLOW}" stroke-width="0.5" opacity="0.3"/><circle cx="200" cy="200" r="100" fill="none" stroke="${YELLOW}" stroke-width="0.3" opacity="0.2"/><circle cx="200" cy="200" r="50" fill="none" stroke="${YELLOW}" stroke-width="0.3" opacity="0.15"/></svg>`)}')`,
        opacity: 0.4
      }} />
      <div style={{ position: "absolute", top: 40, right: 60, zIndex: 3 }}>
        <div style={{ fontSize: 14, color: YELLOW, fontWeight: 600 }}>عبدالله آل صافي</div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 2: EXECUTIVE SUMMARY =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>EXECUTIVE SUMMARY</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: BLACK, marginBottom: 30 }}>الملخص التنفيذي</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 30 }}>
        <Card accent icon="🏗️" title="ما هو معاد؟">
          شركة متخصصة في شراء السكراب وتنفيذ أعمال الهدم عبر المزادات الحكومية الرسمية في منصة اعتماد، ثم إعادة بيع المواد بمكسب مضمون.
        </Card>
        <Card accent icon="💡" title="كيف يحقق القيمة؟">
          خبرة ميدانية في تقييم المواد + تمويل جماعي ذكي عبر منصات معتمدة + دورة استثمارية قصيرة بعائد مستهدف ٢٠٪ خلال ٣ أشهر.
        </Card>
        <Card accent icon="⏰" title="لماذا الآن؟">
          المزادات الحكومية في نمو مستمر عبر منصة اعتماد + فرص السكراب والهدم تتجدد باستمرار + نموذج مالي جاهز للتوسع.
        </Card>
      </div>
      <div style={{ background: `${YELLOW}15`, borderRadius: 14, padding: "18px 24px", borderRight: `4px solid ${YELLOW}` }}>
        <span style={{ fontWeight: 700, color: BLACK }}>الخلاصة: </span>
        <span style={{ color: DARK, fontSize: 14 }}>معاد يجمع بين خبرة التقييم الميداني والتمويل الجماعي الذكي لتحويل فرص السكراب والهدم إلى عوائد استثمارية ملموسة للمستثمر الفرد.</span>
      </div>
      <Footer />
    </div>
  ),

  // ===== 3: WHAT IS MUAAD =====
  ({ w }) => (
    <div style={{ ...slideBase, background: BLACK, display: "flex" }}>
      <div style={{ flex: 1.2, padding: "50px 50px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 13, color: YELLOW, fontWeight: 700, marginBottom: 10, letterSpacing: 1 }}>ABOUT</div>
        <div style={{ fontSize: 36, fontWeight: 800, color: WHITE, marginBottom: 24, lineHeight: 1.3 }}>ما هو مُعاد؟</div>
        <div style={{ fontSize: 15, color: "#ccc", lineHeight: 2, marginBottom: 28 }}>
          شركة سعودية متخصصة في الاستحواذ على السكراب وتنفيذ مشاريع الهدم من خلال المزادات الحكومية الرسمية عبر منصة اعتماد. نقوم بتقييم الفرص ميدانيًا، ثم نشتري بسعر يضمن مكسبًا مجزيًا بعد المعالجة وإعادة البيع.
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <Tag dark>سكراب حكومي</Tag>
          <Tag dark>أعمال هدم</Tag>
          <Tag dark>تمويل جماعي</Tag>
          <Tag dark>مزادات رسمية</Tag>
          <Tag dark>عوائد قصيرة المدى</Tag>
        </div>
      </div>
      <div style={{
        flex: 0.8, background: YELLOW, display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "50px 40px", position: "relative"
      }}>
        <div style={{ fontSize: 18, fontWeight: 800, color: BLACK, marginBottom: 24 }}>فلسفة المشروع</div>
        {["تحويل الفائض الحكومي إلى قيمة استثمارية", "خبرة ميدانية تسبق كل قرار شراء", "تمويل ذكي يحمي المستثمر ويضمن العائد", "شفافية كاملة عبر منصات رسمية موثقة"].map((t, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ minWidth: 28, height: 28, borderRadius: "50%", background: BLACK, color: YELLOW, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>{i + 1}</div>
            <span style={{ fontSize: 14, fontWeight: 600, color: BLACK }}>{t}</span>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  ),

  // ===== 4: PROBLEM / OPPORTUNITY =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>OPPORTUNITY</span>
      </div>
      <div style={{ fontSize: 32, fontWeight: 800, color: BLACK, marginBottom: 10 }}>المشكلة والفرصة</div>
      <div style={{ fontSize: 15, color: GRAY, marginBottom: 30, maxWidth: 600 }}>
        السوق مليء بفرص لم تُستغل بعد — والمستثمر الفرد محروم منها
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div style={{ background: "#FEF3C7", borderRadius: 16, padding: 28 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: BLACK, marginBottom: 18 }}>⚡ المشكلة</div>
          {["المزادات الحكومية تتطلب خبرة ميدانية في التقييم وتكلفة أولية", "المستثمر الفرد لا يملك الوصول أو الخبرة للمشاركة", "فرص السكراب والهدم تذهب لتجار محدودين يحتكرون السوق", "لا توجد آلية سهلة لتمويل هذه الصفقات بشكل جماعي"].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
              <span style={{ color: "#D97706", fontSize: 10, marginTop: 6 }}>●</span>
              <span style={{ fontSize: 14, color: DARK, lineHeight: 1.7 }}>{t}</span>
            </div>
          ))}
        </div>
        <div style={{ background: BLACK, borderRadius: 16, padding: 28 }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: YELLOW, marginBottom: 18 }}>🎯 الفرصة</div>
          {["منصة اعتماد توفر مزادات رسمية مستمرة ومتجددة", "التمويل الجماعي يفتح الباب للمستثمر الفرد بمبالغ مناسبة", "خبرة معاد الميدانية تحول الفرص إلى صفقات رابحة", "دورة استثمارية قصيرة (٣ أشهر) مع عائد مستهدف ٢٠٪"].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 12, alignItems: "flex-start" }}>
              <span style={{ color: YELLOW, fontSize: 10, marginTop: 6 }}>●</span>
              <span style={{ fontSize: 14, color: "#ddd", lineHeight: 1.7 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 5: VALUE PROPOSITION =====
  ({ w }) => (
    <div style={{ ...slideBase, background: `linear-gradient(180deg, ${BLACK} 50%, ${YELLOW} 50%)`, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 60 }}>
      <div style={{ background: WHITE, borderRadius: 24, padding: "50px 60px", maxWidth: 700, width: "100%", textAlign: "center", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
        <div style={{ fontSize: 13, color: YELLOW, fontWeight: 700, marginBottom: 12, letterSpacing: 2 }}>VALUE PROPOSITION</div>
        <div style={{ fontSize: 30, fontWeight: 900, color: BLACK, marginBottom: 20, lineHeight: 1.4 }}>
          نشتري بخبرة. نموّل بذكاء.
          <br />نربح معًا.
        </div>
        <div style={{ width: 60, height: 4, background: YELLOW, margin: "0 auto 24px", borderRadius: 2 }} />
        <div style={{ fontSize: 16, color: GRAY, lineHeight: 1.9, marginBottom: 28 }}>
          معاد تجلب لك فرص المزادات الحكومية المقيّمة ميدانيًا، وتمكّنك من المشاركة في تمويلها عبر منصات رسمية، بعائد مستهدف ٢٠٪ خلال ٣ أشهر.
        </div>
        <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
          {["تقييم ميداني دقيق", "مزادات حكومية رسمية", "تمويل جماعي آمن", "عائد مستهدف ٢٠٪"].map((t, i) => (
            <div key={i} style={{ background: `${YELLOW}20`, padding: "10px 20px", borderRadius: 20, fontSize: 13, fontWeight: 600, color: BLACK }}>{t}</div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 6: HOW IT WORKS =====
  ({ w }) => (
    <div style={{ ...slideBase, background: LIGHT, padding: "50px 50px" }}>
      <div style={{ textAlign: "center", marginBottom: 36 }}>
        <div style={{ fontSize: 13, color: YELLOW, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>HOW IT WORKS</div>
        <div style={{ fontSize: 30, fontWeight: 800, color: BLACK }}>كيف يعمل معاد؟</div>
      </div>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
        {[
          { icon: "🔍", title: "اختيار الفرصة", sub: "من منصة اعتماد" },
          { icon: "📋", title: "المعاينة الميدانية", sub: "تقييم المواد والأوزان" },
          { icon: "💰", title: "تحديد السعر", sub: "سعر يضمن المكسب" },
          { icon: "🏷️", title: "المزايدة", sub: "مغلقة أو مفتوحة" },
          { icon: "🤝", title: "التمويل الجماعي", sub: "عبر منصة تعميد" },
          { icon: "⚙️", title: "المعالجة والتنفيذ", sub: "سكراب أو هدم" },
          { icon: "📈", title: "البيع وتوزيع العوائد", sub: "عائد مستهدف ٢٠٪" }
        ].map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 0 }}>
            <div style={{
              background: WHITE, borderRadius: 16, padding: "20px 16px", textAlign: "center",
              width: 120, boxShadow: "0 2px 12px rgba(0,0,0,0.06)", border: `1px solid #eee`
            }}>
              <div style={{ fontSize: 30, marginBottom: 8 }}>{s.icon}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: BLACK, marginBottom: 4 }}>{s.title}</div>
              <div style={{ fontSize: 11, color: GRAY }}>{s.sub}</div>
            </div>
            {i < 6 && <div style={{ fontSize: 18, color: YELLOW, fontWeight: 800, margin: "0 4px", transform: "scaleX(-1)" }}>←</div>}
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: 28 }}>
        <div style={{ display: "inline-block", background: `${YELLOW}20`, borderRadius: 12, padding: "14px 28px", fontSize: 14, color: BLACK, fontWeight: 600, border: `1px dashed ${YELLOW}` }}>
          جميع المعاملات تتم عبر منصة اعتماد الحكومية الرسمية — شفافية ١٠٠٪
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 7: SCRAP PATH - COMPARISON =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>SCRAP TRACK</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: BLACK, marginBottom: 8 }}>مسار السكراب</div>
      <div style={{ fontSize: 14, color: GRAY, marginBottom: 28 }}>نوعان من المزايدات — كلاهما عبر منصة اعتماد الرسمية</div>
      <div style={{ display: "flex", gap: 24 }}>
        <CompareCol title="المزايدات المغلقة" items={[
          "تقديم عروض في مظاريف مغلقة",
          "لا يعرف أي مشارك قيمة عرض الآخرين",
          "يتم فتح جميع المظاريف بعد انتهاء العداد",
          "أعلى عرض يفوز بالبضاعة",
          "مدة المزايدة تصل لشهر وأكثر",
          "يتطلب مذكرة مرفقة بالعرض"
        ]} />
        <CompareCol dark title="المزايدات المفتوحة" items={[
          "تحديد قيمة المزايدة بشكل علني",
          "الزيادة بمضاعفات القيمة المحددة فقط",
          "السعر عادةً لا يرتفع إلا في الساعات الأخيرة",
          "صاحب أعلى مزايدة عند الانتهاء يفوز",
          "مدة المزايدة تصل لشهر وأكثر",
          "مراقبة مستمرة للأسعار والمنافسة"
        ]} />
      </div>
      <Footer />
    </div>
  ),

  // ===== 8: CLOSED AUCTIONS =====
  ({ w }) => (
    <div style={{ ...slideBase, background: LIGHT, padding: "50px 50px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>CLOSED AUCTIONS</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: BLACK, marginBottom: 28 }}>المزايدات المغلقة — الخطوات والضمانات</div>
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ flex: 1 }}>
          <FlowStep num="1" title="الدخول في المزاد" desc="سداد ٢٪ من القيمة التقديرية كضمان دخول عبر منصة اعتماد" />
          <FlowStep num="2" title="المعاينة الميدانية" desc="يذهب رئيس المشروع لتقييم البضاعة وتحديد أوزان وأنواع وقيمة المواد" />
          <FlowStep num="3" title="تحديد السعر الأقصى" desc="تحديد مبلغ يضمن المكسب بعد خصم تكاليف المعالجة والتشغيل" />
          <FlowStep num="4" title="تقديم المذكرة" desc="رفع العرض في مذكرة مغلقة بمبلغ يعادل أو يتجاوز القيمة التقديرية" />
          <FlowStep num="5" title="الترسية والتأمين" desc="عند الفوز: رفع الضمان من ٢٪ إلى ٥٪ ثم سداد المبلغ الكامل" isLast />
        </div>
        <div style={{ flex: 0.7 }}>
          <div style={{ background: BLACK, borderRadius: 16, padding: 24 }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: YELLOW, marginBottom: 16 }}>⛨ نقاط ضبط المخاطر</div>
            {["التقييم الميداني يسبق كل عرض", "السعر دائمًا أقل من قيمة البيع المتوقعة", "احتساب كامل التكاليف التشغيلية مسبقًا", "المذكرة تحمي من المزايدة العشوائية", "الضمان التدريجي (٢٪ ثم ٥٪) يقلل المخاطرة المبكرة"].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <span style={{ color: YELLOW }}>✓</span>
                <span style={{ fontSize: 13, color: "#ddd", lineHeight: 1.6 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 9: OPEN AUCTIONS =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 50px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>OPEN AUCTIONS</span>
      </div>
      <div style={{ fontSize: 28, fontWeight: 800, color: BLACK, marginBottom: 28 }}>المزايدات المفتوحة — الخطوات والديناميكية</div>
      <div style={{ display: "flex", gap: 30 }}>
        <div style={{ flex: 1 }}>
          <FlowStep num="1" title="الدخول في المزاد" desc="سداد ٢٪ من القيمة التقديرية كضمان عبر منصة اعتماد" />
          <FlowStep num="2" title="المعاينة والتقييم" desc="زيارة ميدانية لتحديد القيمة الحقيقية للبضاعة والمكسب المتوقع" />
          <FlowStep num="3" title="المزايدة التدريجية" desc="الزيادة بمضاعفات القيمة المحددة — مع حد أقصى محدد مسبقًا يضمن الربح" />
          <FlowStep num="4" title="المراقبة الاستراتيجية" desc="الأسعار عادةً ترتفع في الساعات الأخيرة — نراقب ونقرر بناءً على حدنا" />
          <FlowStep num="5" title="الترسية والتأمين" desc="عند الفوز: رفع الضمان من ٢٪ إلى ٥٪ ثم سداد المبلغ الكامل" isLast />
        </div>
        <div style={{ flex: 0.7 }}>
          <div style={{ background: `${YELLOW}15`, borderRadius: 16, padding: 24, border: `2px solid ${YELLOW}` }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: BLACK, marginBottom: 16 }}>⚖️ ضبط المخاطر</div>
            {["حد أقصى للمزايدة محدد مسبقًا لا نتجاوزه", "تقييم ميداني شامل يسبق أي مزايدة", "احتساب جميع التكاليف في السعر الأقصى", "لا نتنافس عاطفيًا — نلتزم بالأرقام", "الانسحاب ممكن إن تجاوز السعر حدنا"].map((t, i) => (
              <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10 }}>
                <span style={{ color: BLACK }}>✓</span>
                <span style={{ fontSize: 13, color: DARK, lineHeight: 1.6 }}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 10: DEMOLITION =====
  ({ w }) => (
    <div style={{ ...slideBase, background: BLACK, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>DEMOLITION TRACK</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: WHITE, marginBottom: 28 }}>مسار الهدم والحفر</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: YELLOW, marginBottom: 16 }}>مصادر المشاريع</div>
          <Card style={{ marginBottom: 16 }} icon="🏛️" title="مزادات منصة اعتماد">
            إزالة مبانٍ ومشاريع حكومية عبر المزادات الرسمية
          </Card>
          <Card icon="🏢" title="التقديم المباشر">
            التقديم الرسمي على الجهات التي تبحث عن مشتري لمنشآتها لشرائها وهدمها وإزالتها
          </Card>
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: YELLOW, marginBottom: 16 }}>طريقة التقييم</div>
          <div style={{ background: "#222", borderRadius: 16, padding: 24 }}>
            {[
              { step: "زيارة ميدانية", desc: "رئيس المشروع يزور المنشأة المراد إزالتها" },
              { step: "تقييم السكراب", desc: "تقدير قيمة الأسلاك والنحاس والحديد والستيل" },
              { step: "حساب التكاليف", desc: "تكاليف الإزالة وترحيل الأنقاض والبضاعة" },
              { step: "تحديد السعر", desc: "سعر يضمن مكسب مجزي بعد خصم جميع التكاليف" }
            ].map((s, i) => (
              <div key={i} style={{ display: "flex", gap: 14, marginBottom: 16, alignItems: "flex-start" }}>
                <div style={{ minWidth: 30, height: 30, borderRadius: 8, background: YELLOW, color: BLACK, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>{i + 1}</div>
                <div>
                  <div style={{ fontWeight: 700, color: WHITE, fontSize: 14, marginBottom: 2 }}>{s.step}</div>
                  <div style={{ fontSize: 12, color: "#999" }}>{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background: YELLOW, borderRadius: 12, padding: "14px 20px", marginTop: 16, fontSize: 13, fontWeight: 600, color: BLACK }}>
            ⚡ أعمال الحفر تُحسب كخدمة إضافية منفصلة يدفعها صاحب المنشأة
          </div>
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 11: FINANCIAL MODEL =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>FINANCIAL MODEL</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: BLACK, marginBottom: 8 }}>النموذج المالي الذكي</div>
      <div style={{ fontSize: 14, color: GRAY, marginBottom: 24 }}>تمويل جماعي عبر منصات رسمية تدعم اعتماد (مثل تعميد)</div>
      <div style={{ display: "flex", gap: 16, marginBottom: 24, flexWrap: "wrap" }}>
        <StatBox value="٢٠٪" label="العائد المستهدف" />
        <StatBox value="٣ أشهر" label="مدة الدورة" dark />
        <StatBox value="٣٠٪" label="تعهد معاد بالسداد" />
        <StatBox value="٥٠٪" label="حد أدنى من الممولين" dark />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div style={{ background: "#F9FAFB", borderRadius: 16, padding: 24, border: "1px solid #eee" }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: BLACK, marginBottom: 14 }}>🛡️ حماية الممولين</div>
          <div style={{ fontSize: 13, color: DARK, lineHeight: 2 }}>
            إن لم يُجمع ٥٠٪ من قيمة الفرصة من الممولين → معاد تخسر ٥٪ (قيمة الضمان النهائي) والممولين يسترجعون أموالهم كاملة.
            <br /><br />
            إن اكتمل ٥٠٪ وانتهى الوقت → معاد تدفع المتبقي بالكامل.
          </div>
        </div>
        <div style={{ background: BLACK, borderRadius: 16, padding: 24 }}>
          <div style={{ fontWeight: 700, fontSize: 16, color: YELLOW, marginBottom: 14 }}>📋 آلية التمويل</div>
          <div style={{ fontSize: 13, color: "#ddd", lineHeight: 2 }}>
            عند ترسية فرصة من اعتماد → يُطرح التمويل على منصة تعميد → المستثمرون يموّلون مباشرة عبر اعتماد → أموال تذهب للمنصة الرسمية.
          </div>
          <div style={{ background: `${YELLOW}20`, borderRadius: 10, padding: "10px 14px", marginTop: 14, fontSize: 12, color: YELLOW }}>
            ⚠️ العائد المذكور "مستهدف" وليس مضمونًا — مع إخطار بفرصة السداد المبكر
          </div>
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 12: INVESTOR JOURNEY =====
  ({ w }) => (
    <div style={{ ...slideBase, background: `linear-gradient(135deg, ${YELLOW} 0%, #E8B000 100%)`, padding: "50px 60px" }}>
      <div style={{ fontSize: 13, fontWeight: 700, color: BLACK, marginBottom: 8, letterSpacing: 1, opacity: 0.7 }}>INVESTOR JOURNEY</div>
      <div style={{ fontSize: 32, fontWeight: 800, color: BLACK, marginBottom: 10 }}>لماذا المستثمر الفرد؟</div>
      <div style={{ fontSize: 15, color: DARK, marginBottom: 30 }}>رحلتك مع معاد — من الاطلاع إلى العائد</div>
      <div style={{ display: "flex", gap: 20 }}>
        {[
          { step: "١", title: "الاطلاع", desc: "تعرّف على فرص معاد عبر مجتمع واتساب أو المنصة", icon: "👀" },
          { step: "٢", title: "المشاركة", desc: "اختر الفرصة المناسبة وموّلها عبر منصة تعميد", icon: "🤝" },
          { step: "٣", title: "المتابعة", desc: "تابع تنفيذ الصفقة بشفافية كاملة عبر القنوات الرسمية", icon: "📊" },
          { step: "٤", title: "العائد", desc: "استلم عائدك المستهدف ٢٠٪ خلال ٣ أشهر أو أقل", icon: "💰" }
        ].map((s, i) => (
          <div key={i} style={{ flex: 1, background: WHITE, borderRadius: 20, padding: "28px 22px", textAlign: "center", boxShadow: "0 4px 24px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>{s.icon}</div>
            <div style={{ background: BLACK, color: YELLOW, width: 32, height: 32, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, margin: "0 auto 12px" }}>{s.step}</div>
            <div style={{ fontSize: 16, fontWeight: 800, color: BLACK, marginBottom: 8 }}>{s.title}</div>
            <div style={{ fontSize: 13, color: GRAY, lineHeight: 1.7 }}>{s.desc}</div>
          </div>
        ))}
      </div>
      <Footer />
    </div>
  ),

  // ===== 13: COMMUNITY =====
  ({ w }) => (
    <div style={{ ...slideBase, background: BLACK, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>COMMUNITY</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: WHITE, marginBottom: 8 }}>مجتمع معاد</div>
      <div style={{ fontSize: 14, color: "#999", marginBottom: 28 }}>قناة واتساب تبني الثقة وتكرر الفرص</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 24 }}>
        {[
          { icon: "💬", title: "مشاركة الفرص", desc: "كل فرصة جديدة يُشارك رابطها + ملف الصفقة في قروب الواتساب فورًا" },
          { icon: "🔄", title: "فرص متكررة", desc: "مع الوقت يتوسع الأعضاء ويتكرر التمويل بثقة أكبر في كل مرة" },
          { icon: "📜", title: "مزادات موثقة", desc: "كل الفرص مزادات رسمية من منصة اعتماد — الأموال تذهب مباشرة للمنصة" }
        ].map((c, i) => (
          <div key={i} style={{ background: "#1a1a1a", borderRadius: 16, padding: 24, borderTop: `3px solid ${YELLOW}` }}>
            <div style={{ fontSize: 30, marginBottom: 12 }}>{c.icon}</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: WHITE, marginBottom: 8 }}>{c.title}</div>
            <div style={{ fontSize: 13, color: "#aaa", lineHeight: 1.8 }}>{c.desc}</div>
          </div>
        ))}
      </div>
      <div style={{ background: `${YELLOW}15`, borderRadius: 14, padding: "18px 24px", borderRight: `4px solid ${YELLOW}`, display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontSize: 28 }}>🎯</span>
        <div>
          <div style={{ fontWeight: 700, color: WHITE, fontSize: 15, marginBottom: 4 }}>تاريخ ممتاز يحفز رؤوس الأموال</div>
          <div style={{ fontSize: 13, color: "#bbb" }}>كل صفقة ناجحة تبني سجلًا يحفز المزيد من المستثمرين على الثقة والدخول في فرص جديدة</div>
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 14: GOVERNANCE =====
  ({ w }) => (
    <div style={{ ...slideBase, background: WHITE, padding: "50px 60px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
        <YellowAccent />
        <span style={{ fontSize: 13, color: YELLOW, fontWeight: 700, letterSpacing: 1 }}>GOVERNANCE & RISK</span>
      </div>
      <div style={{ fontSize: 30, fontWeight: 800, color: BLACK, marginBottom: 24 }}>الحوكمة والشفافية وإدارة المخاطر</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: BLACK, marginBottom: 14 }}>✅ ما نلتزم به</div>
          {[
            "جميع المزادات عبر منصة اعتماد الحكومية الرسمية",
            "الأموال تذهب مباشرة للمنصة — لا تمر عبر حسابات شخصية",
            "تقييم ميداني لكل فرصة قبل المزايدة",
            "تحديد سعر أقصى يضمن المكسب بعد كل التكاليف",
            "تعهد بسداد ٣٠٪ من كل فرصة",
            "حماية الممولين: استرجاع الأموال إن لم يكتمل ٥٠٪",
            "إخطار بفرصة السداد المبكر",
            "مشاركة ملف الصفقة مع المجتمع بشفافية"
          ].map((t, i) => (
            <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
              <span style={{ color: "#16A34A", fontSize: 14, marginTop: 2 }}>●</span>
              <span style={{ fontSize: 13, color: DARK, lineHeight: 1.7 }}>{t}</span>
            </div>
          ))}
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 700, color: BLACK, marginBottom: 14 }}>🛡️ ضوابط إدارة المخاطر</div>
          {[
            { ctrl: "ضمان تدريجي", desc: "٢٪ دخول → ٥٪ ترسية — يقلل الالتزام المبكر" },
            { ctrl: "حد مزايدة صارم", desc: "لا نتجاوز السعر المحدد مسبقًا أبدًا" },
            { ctrl: "تقييم ميداني", desc: "كل فرصة تُقيّم ماديًا بأوزان وأنواع دقيقة" },
            { ctrl: "تكاليف شاملة", desc: "نحسب المعالجة والنقل والتشغيل مسبقًا" },
            { ctrl: "منصات رسمية فقط", desc: "اعتماد + تعميد — لا تعاملات خارج المنصات" }
          ].map((c, i) => (
            <div key={i} style={{ background: "#F9FAFB", borderRadius: 12, padding: "14px 16px", marginBottom: 10, border: "1px solid #eee" }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: BLACK, marginBottom: 4 }}>{c.ctrl}</div>
              <div style={{ fontSize: 12, color: GRAY }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 15: INVESTMENT ASK =====
  ({ w }) => (
    <div style={{ ...slideBase, background: LIGHT, padding: "50px 60px" }}>
      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 13, color: YELLOW, fontWeight: 700, marginBottom: 8, letterSpacing: 1 }}>INVESTMENT ASK</div>
        <div style={{ fontSize: 32, fontWeight: 800, color: BLACK }}>شارك في الفرصة</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 28 }}>
        {[
          { label: "الحد الأدنى للمشاركة", value: "[حقل مطلوب]", note: "يحدد حسب حجم الصفقة" },
          { label: "مدة الدورة الاستثمارية", value: "٣ أشهر", note: "مع إخطار بالسداد المبكر" },
          { label: "العائد المستهدف", value: "٢٠٪", note: "عائد مستهدف — ليس مضمونًا" },
          { label: "تاريخ البدء", value: "[حقل مطلوب]", note: "عند ترسية الفرصة" },
          { label: "منصة التمويل", value: "تعميد", note: "عبر منصة اعتماد الرسمية" },
          { label: "تعهد معاد", value: "٣٠٪", note: "سداد من رأسمال معاد" }
        ].map((s, i) => (
          <div key={i} style={{ background: WHITE, borderRadius: 16, padding: "24px 20px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.04)", border: "1px solid #eee" }}>
            <div style={{ fontSize: 12, color: GRAY, marginBottom: 8 }}>{s.label}</div>
            <div style={{ fontSize: 22, fontWeight: 800, color: s.value.includes("حقل") ? "#D97706" : BLACK, marginBottom: 6 }}>{s.value}</div>
            <div style={{ fontSize: 11, color: GRAY }}>{s.note}</div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <div style={{ display: "inline-block", background: YELLOW, color: BLACK, padding: "14px 40px", borderRadius: 30, fontWeight: 700, fontSize: 16 }}>
          ابدأ رحلتك الاستثمارية مع معاد الآن →
        </div>
      </div>
      <Footer />
    </div>
  ),

  // ===== 16: CLOSING =====
  ({ w }) => (
    <div style={{ ...slideBase, background: BLACK, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: 60 }}>
      <div style={{ width: 80, height: 5, background: YELLOW, borderRadius: 3, marginBottom: 30 }} />
      <div style={{ fontSize: 42, fontWeight: 900, color: WHITE, marginBottom: 16 }}>مُعاد</div>
      <div style={{ fontSize: 20, color: YELLOW, fontWeight: 600, marginBottom: 8 }}>نشتري بخبرة. نموّل بذكاء. نربح معًا.</div>
      <div style={{ fontSize: 15, color: "#888", marginBottom: 40, maxWidth: 500, lineHeight: 1.8 }}>
        منصة استثمارية ذكية في السكراب والهدم عبر المزادات الحكومية الرسمية
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 20, marginBottom: 40, width: "100%", maxWidth: 500 }}>
        {[
          { label: "البريد الإلكتروني", value: "[حقل مطلوب]" },
          { label: "رقم التواصل", value: "[حقل مطلوب]" },
          { label: "واتساب المجتمع", value: "[حقل مطلوب]" }
        ].map((c, i) => (
          <div key={i}>
            <div style={{ fontSize: 11, color: "#666", marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: 14, color: YELLOW, fontWeight: 600 }}>{c.value}</div>
          </div>
        ))}
      </div>
      <div style={{ fontSize: 12, color: "#555" }}>عبدالله آل صافي — رئيس مشروع معاد</div>
      <Footer />
    </div>
  ),
];

export default function MuaadDeck() {
  const [idx, setIdx] = useState(0);
  const [dims, setDims] = useState({ w: 960, h: 540 });
  const total = slides.length;

  const next = useCallback(() => setIdx(p => Math.min(p + 1, total - 1)), [total]);
  const prev = useCallback(() => setIdx(p => Math.max(p - 1, 0)), []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowLeft") next();
      else if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev]);

  const Slide = slides[idx];

  return (
    <div style={{ width: "100%", maxWidth: 1000, margin: "0 auto", fontFamily: "system-ui, sans-serif" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", direction: "rtl" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontWeight: 800, fontSize: 18, color: BLACK }}>مُعاد</span>
          <span style={{ fontSize: 12, color: GRAY }}>عرض استثماري</span>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={prev} disabled={idx === 0} style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid ${idx === 0 ? "#ddd" : BLACK}`, background: "transparent", cursor: idx === 0 ? "default" : "pointer", fontSize: 16, color: idx === 0 ? "#ddd" : BLACK, display: "flex", alignItems: "center", justifyContent: "center" }}>→</button>
          <span style={{ fontSize: 13, color: GRAY, minWidth: 50, textAlign: "center", direction: "ltr" }}>{idx + 1} / {total}</span>
          <button onClick={next} disabled={idx === total - 1} style={{ width: 36, height: 36, borderRadius: "50%", border: `1px solid ${idx === total - 1 ? "#ddd" : BLACK}`, background: "transparent", cursor: idx === total - 1 ? "default" : "pointer", fontSize: 16, color: idx === total - 1 ? "#ddd" : BLACK, display: "flex", alignItems: "center", justifyContent: "center" }}>←</button>
        </div>
      </div>

      {/* Slide Container */}
      <div style={{ width: "100%", aspectRatio: "16/9", borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.15)", position: "relative", background: WHITE }}>
        <Slide w={dims.w} h={dims.h} />
        <SlideNumber current={idx + 1} total={total} />
      </div>

      {/* Progress Bar */}
      <div style={{ marginTop: 10, height: 3, background: "#eee", borderRadius: 2 }}>
        <div style={{ height: "100%", width: `${((idx + 1) / total) * 100}%`, background: YELLOW, borderRadius: 2, transition: "width 0.3s" }} />
      </div>

      {/* Slide Thumbnails */}
      <div style={{ display: "flex", gap: 6, marginTop: 12, overflowX: "auto", paddingBottom: 8, direction: "ltr" }}>
        {slides.map((_, i) => (
          <button key={i} onClick={() => setIdx(i)} style={{
            minWidth: 44, height: 28, borderRadius: 6, border: i === idx ? `2px solid ${YELLOW}` : "1px solid #ddd",
            background: i === idx ? `${YELLOW}30` : WHITE, cursor: "pointer", fontSize: 11, fontWeight: 600,
            color: i === idx ? BLACK : GRAY, display: "flex", alignItems: "center", justifyContent: "center"
          }}>{i + 1}</button>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 16, fontSize: 12, color: GRAY, direction: "rtl" }}>
        استخدم الأسهم ← → للتنقل بين الشرائح | اضغط على رقم الشريحة للانتقال مباشرة
      </div>
    </div>
  );
}
