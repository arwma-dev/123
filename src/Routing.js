import React, { useState } from "react";
export default function Routing() {
  // ✅ مكون Card قابل لإعادة الاستخدام
  const Card = ({ title, children, className = "", icon = "📄" }) => {
    return (
      <div className={`card ${className}`}>
        {title && (
          <div className="card-header">
            <span className="card-icon">{icon}</span>
            <h3>{title}</h3>
          </div>
        )}
        <div className="card-content">{children}</div>
      </div>
    );
  };

  // ✅ حالة لإدارة الصفحة الحالية
  const [currentPage, setCurrentPage] = useState("home");

  // ✅ دالة تغيير الصفحة
  const navigateTo = (page) => {
    setCurrentPage(page);
    window.location.hash = page;
  };

  return (
    <div className="page active">
      <h1>🧭 الـ Routing في React</h1>

      {/* تعريف الـ Routing */}
      <Card title="ما هو الـ Routing؟" icon="🗺️">
        <p>
          الـ Routing يسمح بإنشاء تطبيقات متعددة الصفحات (SPA) دون إعادة تحميل
          الصفحة.
        </p>
        <div className="routing-info">
          <div className="info-item">
            <h4>✅ المميزات</h4>
            <ul>
              <li>تجربة مستخدم سلسة</li>
              <li>تحميل أسرع للصفحات</li>
              <li>إدارة حالة التطبيق</li>
            </ul>
          </div>
          <div className="info-item">
            <h4>📦 المكتبات الشائعة</h4>
            <ul>
              <li>React Router</li>
              <li>Next.js Routing</li>
              <li>React Location</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* محاكاة للتنقل */}
      <Card title="🧪 محاكاة الـ Routing" icon="🔧">
        <div className="routing-demo">
          <div className="current-route">
            <h4>
              الصفحة الحالية: <span className="route-name">{currentPage}</span>
            </h4>
            <p>
              الرابط: <code>http://localhost:3000/#{currentPage}</code>
            </p>
          </div>

          <div className="route-buttons">
            <button onClick={() => navigateTo("home")}>🏠 الرئيسية</button>
            <button onClick={() => navigateTo("props")}>📦 الـ Props</button>
            <button onClick={() => navigateTo("state")}>🔄 الـ State</button>
            <button onClick={() => navigateTo("routing")}>
              🧭 الـ Routing
            </button>
            <button onClick={() => navigateTo("examples")}>💡 الأمثلة</button>
          </div>
        </div>
      </Card>

      {/* مثال عملي */}
      <Card title="📚 مثال عملي" icon="🎯">
        <div className="routing-example">
          <h4>كود التنقل البسيط:</h4>
          <pre>{`const [currentPage, setCurrentPage] = useState('home');

const navigateTo = (page) => {
  setCurrentPage(page);
  window.location.hash = page;
};

<button onClick={() => navigateTo('home')}>
  الانتقال للرئيسية
</button>`}</pre>
        </div>
      </Card>
    </div>
  );
}
