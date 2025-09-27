// import React, { useState } from "react";

// export default function State() {
//   // 🔢 State للعداد
//   const [count, setCount] = useState(0);

//   // 👤 State لبيانات المستخدم
//   const [user, setUser] = useState({
//     name: "أحمد",
//     age: 20,
//     email: "ahmed@example.com",
//     avatar: "👤",
//   });

//   // 📦 مكون الكارت
//   const Card = ({
//     title,
//     children,
//     className = "",
//     icon = "📄",
//     gradient = "default",
//   }) => {
//     const gradients = {
//       default: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
//       success: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
//       warning: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
//       info: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
//     };

//     return (
//       <div className={`card ${className}`}>
//         {title && (
//           <div
//             className="card-header"
//             style={{ background: gradients[gradient] || gradients.default }}
//           >
//             <span className="card-icon">{icon}</span>
//             <h3>{title}</h3>
//           </div>
//         )}
//         <div className="card-content">{children}</div>
//       </div>
//     );
//   };

//   // 🔢 مكون العداد
//   const Counter = ({ value, onIncrement, onDecrement, label = "العداد" }) => (
//     <div className="counter-widget">
//       <h4>{label}</h4>
//       <div className="counter-controls">
//         <button onClick={onDecrement}>-</button>
//         <span className="counter-value">{value}</span>
//         <button onClick={onIncrement}>+</button>
//       </div>
//       <div className="counter-stats">
//         <span>القيمة: {value}</span>
//         <span>المربع: {value * value}</span>
//         <span>النسبة: {value}%</span>
//       </div>
//     </div>
//   );

//   // 👤 مكون بطاقة المستخدم
//   const UserCard = ({ name, age, email, avatar = "👤", onEdit }) => (
//     <div className="user-card">
//       <div className="user-avatar">{avatar}</div>
//       <div className="user-info">
//         <h4>{name}</h4>
//         <p>العمر: {age} سنة</p>
//         {email && <p>البريد: {email}</p>}
//         {onEdit && (
//           <button onClick={onEdit} style={{ marginTop: "10px" }}>
//             ✏️ تعديل
//           </button>
//         )}
//       </div>
//     </div>
//   );

//   // 🖼️ محتوى الصفحة
//   return (
//     <div className="page active">
//       <h1>🔄 إدارة الـ State في React</h1>

//       <Card title="ما هو الـ State؟" icon="💭">
//         <p>
//           الـ State يمثل البيانات المحلية داخل المكون التي يمكن تحديثها وتسبب
//           إعادة render عند التغيير.
//         </p>
//         <div className="state-comparison">
//           <div className="comparison-item">
//             <h4>الـ Props</h4>
//             <p>بيانات تأتي من الخارج</p>
//             <p>للقراءة فقط</p>
//           </div>
//           <div className="comparison-item">
//             <h4>الـ State</h4>
//             <p>بيانات محلية داخلية</p>
//             <p>قابلة للتحديث</p>
//           </div>
//         </div>
//       </Card>

//       <Card title="🔢 مثال العداد" icon="🎰">
//         <Counter
//           value={count}
//           onIncrement={() => setCount(count + 1)}
//           onDecrement={() => setCount(count - 1)}
//           label="عداد تفاعلي"
//         />

//         <div className="counter-actions">
//           <button onClick={() => setCount(0)}>إعادة التعيين</button>
//           <button onClick={() => setCount(count + 5)}>+5</button>
//           <button onClick={() => setCount(count - 5)}>-5</button>
//           <button onClick={() => setCount(count * 2)}>مضاعفة</button>
//         </div>
//       </Card>

//       <Card title="👤 تعديل بيانات المستخدم" icon="✏️">
//         <div className="user-editor">
//           <div className="editor-controls">
//             <div className="input-group">
//               <label>الاسم:</label>
//               <input
//                 type="text"
//                 value={user.name}
//                 onChange={(e) => setUser({ ...user, name: e.target.value })}
//               />
//             </div>
//             <div className="input-group">
//               <label>العمر:</label>
//               <input
//                 type="number"
//                 value={user.age}
//                 onChange={(e) =>
//                   setUser({ ...user, age: parseInt(e.target.value) || 0 })
//                 }
//               />
//             </div>
//             <div className="input-group">
//               <label>البريد:</label>
//               <input
//                 type="email"
//                 value={user.email}
//                 onChange={(e) => setUser({ ...user, email: e.target.value })}
//               />
//             </div>
//           </div>

//           <div className="user-preview">
//             <h4>المعاينة:</h4>
//             <UserCard {...user} />
//           </div>
//         </div>
//       </Card>
//     </div>
//   );
// }
import React, { useState } from "react";

// 📦 مكون البطاقة العامة
const Card = ({ title, children, icon = "📄", gradient = "default" }) => {
  const gradients = {
    default: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    success: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    warning: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
    info: "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
  };

  return (
    <div className="card">
      {title && (
        <div
          className="card-header"
          style={{ background: gradients[gradient] || gradients.default }}
        >
          <span className="card-icon">{icon}</span>
          <h3>{title}</h3>
        </div>
      )}
      <div className="card-content">{children}</div>
    </div>
  );
};

// 🔢 مكون العداد
const Counter = ({ value, onIncrement, onDecrement, label = "العداد" }) => (
  <div className="counter-widget">
    <h4>{label}</h4>
    <div className="counter-controls">
      <button onClick={onDecrement}>-</button>
      <span className="counter-value">{value}</span>
      <button onClick={onIncrement}>+</button>
    </div>
    <div className="counter-stats">
      <span>القيمة: {value}</span>
      <span>المربع: {value * value}</span>
      <span>النسبة: {value}%</span>
    </div>
  </div>
);

// 👤 مكون بطاقة المستخدم
const UserCard = ({ name, age, email, avatar = "👤", onEdit }) => (
  <div className="user-card">
    <div className="user-avatar">{avatar}</div>
    <div className="user-info">
      <h4>{name}</h4>
      <p>العمر: {age} سنة</p>
      {email && <p>البريد: {email}</p>}
      {onEdit && (
        <button onClick={onEdit} style={{ marginTop: "10px" }}>
          ✏️ تعديل
        </button>
      )}
    </div>
  </div>
);

// 🖼️ الصفحة الرئيسية لإدارة State
export default function State() {
  // 🔢 State للعداد
  const [count, setCount] = useState(0);

  // 👤 State لبيانات المستخدم
  const [user, setUser] = useState({
    name: "أحمد",
    age: 20,
    email: "ahmed@example.com",
    avatar: "👤",
  });

  return (
    <div className="page active">
      <h1>🔄 إدارة الـ State في React</h1>

      {/* تعريف ما هو الـ State */}
      <Card title="ما هو الـ State؟" icon="💭">
        <p>
          الـ State يمثل البيانات المحلية داخل المكون التي يمكن تحديثها وتسبب
          إعادة render عند التغيير.
        </p>
        <div className="state-comparison">
          <div className="comparison-item">
            <h4>الـ Props</h4>
            <p>بيانات تأتي من الخارج</p>
            <p>للقراءة فقط</p>
          </div>
          <div className="comparison-item">
            <h4>الـ State</h4>
            <p>بيانات محلية داخلية</p>
            <p>قابلة للتحديث</p>
          </div>
        </div>
      </Card>

      {/* مثال العداد */}
      <Card title="🔢 مثال العداد" icon="🎰">
        <Counter
          value={count}
          onIncrement={() => setCount(count + 1)}
          onDecrement={() => setCount(count - 1)}
          label="عداد تفاعلي"
        />
        <div className="counter-actions">
          <button onClick={() => setCount(0)}>إعادة التعيين</button>
          <button onClick={() => setCount(count + 5)}>+5</button>
          <button onClick={() => setCount(count - 5)}>-5</button>
          <button onClick={() => setCount(count * 2)}>مضاعفة</button>
        </div>
      </Card>

      {/* تعديل بيانات المستخدم */}
      <Card title="👤 تعديل بيانات المستخدم" icon="✏️">
        <div className="user-editor">
          <div className="editor-controls">
            <div className="input-group">
              <label>الاسم:</label>
              <input
                type="text"
                value={user.name}
                onChange={(e) => setUser({ ...user, name: e.target.value })}
              />
            </div>
            <div className="input-group">
              <label>العمر:</label>
              <input
                type="number"
                value={user.age}
                onChange={(e) =>
                  setUser({ ...user, age: parseInt(e.target.value) || 0 })
                }
              />
            </div>
            <div className="input-group">
              <label>البريد:</label>
              <input
                type="email"
                value={user.email}
                onChange={(e) => setUser({ ...user, email: e.target.value })}
              />
            </div>
          </div>

          <div className="user-preview">
            <h4>المعاينة:</h4>
            <UserCard {...user} />
          </div>
        </div>
      </Card>
    </div>
  );
}
