import React from "react";
import HomeCard from "./HomeCard";
function HomeCards() {
  return (
    <div>
      <div className="HomeCards">
        <HomeCard title="الـ Props" icon="📦">
          <p>تعلم كيفية تمرير البيانات بين المكونات باستخدام الـ Props</p>
          <ul>
            <li>تمرير البيانات من الأب إلى الابن</li>
            <li>القيم الافتراضية للـ Props</li>
            <li>التحقق من أنواع البيانات</li>
          </ul>
        </HomeCard>

        <HomeCard title="الـ State" icon="🔄">
          <p>إدارة الحالة المحلية داخل المكونات</p>
          <ul>
            <li>useState Hook</li>
            <li>تحديث الـ State</li>
            <li>الـ State والـ Render</li>
          </ul>
        </HomeCard>

        <HomeCard title="الـ Routing" icon="🧭">
          <p>التنقل بين الصفحات في تطبيقات SPA</p>
          <ul>
            <li>React Router</li>
            <li>الروابط الديناميكية</li>
            <li>حماية المسارات</li>
          </ul>
        </HomeCard>
      </div>
    </div>
  );
}

export default HomeCards;
