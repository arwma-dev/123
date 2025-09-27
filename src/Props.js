import React from "react";

// 🃏 مكون البطاقة العامة
const Card = ({ title, children, icon = "📄", className = "" }) => {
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

// 👤 مكون بطاقة المستخدم
const UserCard = ({
  name,
  age,
  email,
  avatar = "👤",
  onEdit,
  className = "",
}) => (
  <div className={`user-card-props ${className}`}>
    <div className="user-avatar-props">{avatar}</div>
    <div className="user-info-props">
      <h4>{name}</h4>
      <p>العمر: {age} سنة</p>
      {email && <p>البريد: {email}</p>}
      {onEdit && (
        <button className="btn-edit" onClick={onEdit}>
          ✏️ تعديل
        </button>
      )}
    </div>
  </div>
);

// 📦 صفحة شرح الـ Props
export default function Props() {
  // بيانات مستخدم للتجربة
  const user = {
    name: "يوسف محمود",
    age: 28,
    email: "youssef@test.com",
    avatar: "🧑‍💼",
  };

  return (
    <div className="page">
      <h1 className="">📦 الـ Props في React</h1>

      <Card className="title" title="ما هي الـ Props؟" icon="❓">
        <p>
          الـ <b>Props</b> (اختصار لـ Properties) هي وسيلة لتمرير البيانات من
          المكون <b>الأب</b> إلى المكون <b>الابن</b>.
        </p>
        <div className="info-box">
          <h4>خصائص الـ Props:</h4>
          <ul>
            <li>للقراءة فقط (Read-Only)</li>
            <li>تأتي من المكون الأب</li>
            <li>لا يمكن تعديلها في المكون الابن</li>
          </ul>
        </div>
      </Card>

      <Card title="🎯 مثال عملي - بطاقات المستخدمين" icon="👥">
        <div className="props-demo">
          <UserCard
            className="HomeCard title card"
            name="أحمد محمد"
            age={25}
            email="ahmed@example.com"
            avatar="👨‍💻"
          />
          <UserCard
            className="HomeCard title card"
            name="فاطمة علي"
            age={30}
            email="fatima@company.com"
            avatar="👩‍🔬"
          />
          <UserCard
            className="HomeCard title card"
            name="خالد سعيد"
            age={22}
            email="khaled@edu.sa"
            avatar="👨‍🎓"
          />
        </div>

        <div className="code-example" style={{ marginTop: "20px" }}>
          <h4>كود الاستخدام:</h4>
          <pre>{`<UserCard 
  name="أحمد محمد" 
  age={25} 
  email="ahmed@example.com"
  avatar="👨‍💻"
/>`}</pre>
        </div>
      </Card>
    </div>
  );
}
