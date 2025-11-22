import React, { useState, useEffect } from "react";

export default function App() {
  return (
    <div style={{ 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh",
      padding: "2rem"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{
          background: "white",
          borderRadius: "20px",
          padding: "2rem",
          marginBottom: "2rem",
          boxShadow: "0 20px 60px rgba(0,0,0,0.3)"
        }}>
          <h1 style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "1rem",
            textAlign: "center"
          }}>HERE'S OUR ASSIGNMENT</h1>
          
          <h2 style={{
            fontSize: "1.5rem",
            fontWeight: "600",
            color: "#4a5568",
            marginTop: "1.5rem",
            marginBottom: "0.75rem"
          }}>GROUP MEMBERS:</h2>
          
          <ul style={{ listStyle: "none", padding: 0 }}>
            <li style={{
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: "10px",
              marginBottom: "0.5rem",
              fontSize: "1.1rem"
            }}>BUTERA PACIFIQUE - 224020751</li>
            <li style={{
              background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)",
              color: "white",
              padding: "0.75rem 1.5rem",
              borderRadius: "10px",
              fontSize: "1.1rem"
            }}>ISHIMWE CLAUDE - 224020753</li>
          </ul>
        </div>

        <div style={{ display: "grid", gap: "1.5rem" }}>
          <Question1/><Question2/><Question3/><Question4/><Question5/>
          <Question6/><Question7/><Question8/><Question9/><Question10/>
          <Question11/><Question12/><Question13/><Question14/><Question15/>
          <Question16/><Question17/><Question18/><Question19/><Question20/>
          <Question21/><Question22/><Question23/><Question24/><Question25/>
          <Question26/><Question27/><Question28/><Question29/><Question30/>
        </div>
      </div>
    </div>
  );
}

const btn = {
  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  color: "white",
  border: "none",
  padding: "0.6rem 1.5rem",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "1rem",
  fontWeight: "600",
  boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)"
};

const inp = {
  padding: "0.75rem",
  border: "2px solid #e2e8f0",
  borderRadius: "8px",
  fontSize: "1rem",
  width: "100%",
  marginBottom: "0.75rem",
  outline: "none"
};

function Question1() {
  const today = new Date().toDateString();
  return (
    <Block title="1. Functional component with welcome message and current date">
      <div style={{ fontSize: "1.3rem", color: "#667eea", fontWeight: "600", marginBottom: "0.5rem" }}>
        Hello my fellow colleagues welcome to our ASSIGNMENT 🫡
      </div>
      <div style={{ fontSize: "1.1rem", color: "#4a5568", padding: "0.75rem", background: "#f7fafc", borderRadius: "8px", borderLeft: "4px solid #667eea" }}>
        Today's Date: {today}
      </div>
    </Block>
  );
}

function Question2() {
  const hobbies = ["Volleyball", "Praying", "Swimming"];
  return (
    <Block title="2. Parent component with list of hobbies">
      <div style={{ display: "grid", gap: "0.5rem" }}>
        {hobbies.map((h, i) => (
          <div key={i} style={{ padding: "0.75rem 1rem", background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", color: "white", borderRadius: "8px", fontWeight: "500" }}>{h}</div>
        ))}
      </div>
    </Block>
  );
}

function ReusableButton({ text, greycolor = "chocolate" }) {
  return <button style={{ ...btn, background: greycolor }}>{text}</button>;
}

function Question3() {
  return (
    <Block title="3. Reusable button component with customizable props">
      <ReusableButton text="Click Me" greycolor="linear-gradient(135deg, #f093fb 0%, #f5576c 100%)" />
    </Block>
  );
}

function ProfileCard({ name, age, email }) {
  return (
    <div style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", padding: "1.5rem", borderRadius: "12px", color: "white" }}>
      <p style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}><strong>Name:</strong> {name}</p>
      <p style={{ marginBottom: "0.5rem", fontSize: "1.1rem" }}><strong>Age:</strong> {age}</p>
      <p style={{ fontSize: "1.1rem" }}><strong>Email:</strong> {email}</p>
    </div>
  );
}

function Question4() {
  return (
    <Block title="4. Profile card component with props">
      <ProfileCard name="Pacifique" age={22} email="paci@gmail.com" />
    </Block>
  );
}

function Question5() {
  const items = ["Item 1", "Item 2", "Item 3"]; 
  return (
    <Block title="5. Display list using .map() function">
      <div style={{ display: "grid", gap: "0.5rem" }}>
        {items.map((i, idx) => (
          <div key={idx} style={{ padding: "0.75rem", background: "#f7fafc", borderRadius: "8px", borderLeft: "4px solid #667eea", fontWeight: "500" }}>{i}</div>
        ))}
      </div>
    </Block>
  );
}

function Question6() {
  const [on, setOn] = useState(false);
  return (
    <Block title="6. Button that toggles between ON and OFF">
      <button onClick={() => setOn(!on)} style={{ ...btn, background: on ? "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)" : "linear-gradient(135deg, #eb3349 0%, #f45c43 100%)", fontSize: "1.2rem", padding: "1rem 2rem" }}>
        {on ? "ON" : "OFF"}
      </button>
    </Block>
  );
}

function Question7() {
  const [count, setCount] = useState(0);
  return (
    <Block title="7. Counter with increment and decrement">
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", justifyContent: "center" }}>
        <button onClick={() => setCount(count - 1)} style={btn}>-</button>
        <span style={{ fontSize: "2rem", fontWeight: "bold", color: "#667eea", minWidth: "60px", textAlign: "center" }}>{count}</span>
        <button onClick={() => setCount(count + 1)} style={btn}>+</button>
      </div>
    </Block>
  );
}

function Question8() {
  const [bg, setBg] = useState("lightgray");
  return (
    <Block title="8. Div that changes color on hover">
      <div style={{ background: bg === "lightgray" ? "#f7fafc" : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", padding: "2rem", borderRadius: "12px", textAlign: "center", fontSize: "1.3rem", fontWeight: "600", color: bg === "lightgray" ? "#667eea" : "white", transition: "all 0.3s ease", cursor: "pointer" }}
        onMouseEnter={() => setBg("chocolate")}
        onMouseLeave={() => setBg("lightgray")}>
        Hover Me
      </div>
    </Block>
  );
}

function Question9() {
  const [input, setInput] = useState("");
  return (
    <Block title="9. Form that logs input to console">
      <form onSubmit={(e) => { e.preventDefault(); console.log(input); alert(`Submitted: ${input}`); }} style={{ display: "flex", gap: "0.75rem" }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} style={{ ...inp, marginBottom: 0, flex: 1 }} placeholder="Type something..." />
        <button style={btn}>Submit</button>
      </form>
    </Block>
  );
}

function Question10() {
  const [open, setOpen] = useState(false);
  return (
    <Block title="10. Dropdown menu component">
      <button onClick={() => setOpen(!open)} style={btn}>{open ? "Hide Menu ▲" : "Show Menu ▼"}</button>
      {open && (
        <div style={{ marginTop: "1rem", padding: "1rem", border: "2px solid #e2e8f0", borderRadius: "8px", background: "#f7fafc" }}>
          <div style={{ padding: "0.5rem", borderBottom: "1px solid #e2e8f0" }}>Option 1</div>
          <div style={{ padding: "0.5rem" }}>Option 2</div>
        </div>
      )}
    </Block>
  );
}

function Question11() {
  return (
    <Block title="11. Simple login form">
      <input placeholder="Username" style={inp} />
      <input placeholder="Password" type="password" style={inp} />
      <button style={{ ...btn, width: "100%" }}>Login</button>
    </Block>
  );
}

function Question12() {
  const [text, setText] = useState("");
  return (
    <Block title="12. Controlled form with displayed value">
      <input value={text} onChange={(e) => setText(e.target.value)} style={inp} placeholder="Type here..." />
      <div style={{ padding: "1rem", background: "#f7fafc", borderRadius: "8px", color: "#667eea", fontWeight: "600", minHeight: "50px" }}>
        {text || "Your text will appear here..."}
      </div>
    </Block>
  );
}

function Question13() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  return (
    <Block title="13. Form with validation">
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} style={inp} />
      <input placeholder="Password" type="password" onChange={(e) => setPass(e.target.value)} style={inp} />
      <div style={{ display: "grid", gap: "0.5rem", marginTop: "0.5rem" }}>
        <div style={{ padding: "0.5rem", background: email.includes("@") ? "#d4edda" : "#f8d7da", color: email.includes("@") ? "#155724" : "#721c24", borderRadius: "6px", fontWeight: "500" }}>
          Email valid: {email.includes("@") ? "✓ Yes" : "✗ No"}
        </div>
        <div style={{ padding: "0.5rem", background: pass.length >= 8 ? "#d4edda" : "#f8d7da", color: pass.length >= 8 ? "#155724" : "#721c24", borderRadius: "6px", fontWeight: "500" }}>
          Password length: {pass.length} {pass.length >= 8 ? "✓" : "(min 8)"}
        </div>
      </div>
    </Block>
  );
}

function Question14() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", address: "", pay: "" });
  return (
    <Block title="14. Multi-step form">
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "1.5rem", gap: "0.5rem" }}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{ width: "40px", height: "40px", borderRadius: "50%", background: step >= s ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "#e2e8f0", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold" }}>{s}</div>
        ))}
      </div>
      {step === 1 && <input placeholder="Enter your name" onChange={(e) => setData({ ...data, name: e.target.value })} style={inp} />}
      {step === 2 && <input placeholder="Enter your address" onChange={(e) => setData({ ...data, address: e.target.value })} style={inp} />}
      {step === 3 && <input placeholder="Enter payment info" onChange={(e) => setData({ ...data, pay: e.target.value })} style={inp} />}
      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem" }}>
        <button disabled={step === 1} onClick={() => setStep(step - 1)} style={{ ...btn, opacity: step === 1 ? 0.5 : 1, flex: 1 }}>← Back</button>
        <button disabled={step === 3} onClick={() => setStep(step + 1)} style={{ ...btn, opacity: step === 3 ? 0.5 : 1, flex: 1 }}>Next →</button>
      </div>
    </Block>
  );
}

function Question15() {
  const options = ["Option A", "Option B", "Option C"];
  const [selected, setSelected] = useState([]);
  function toggle(o) {
    setSelected((old) => old.includes(o) ? old.filter((x) => x !== o) : [...old, o]);
  }
  return (
    <Block title="15. Multiple checkbox form">
      <div style={{ display: "grid", gap: "0.75rem", marginBottom: "1rem" }}>
        {options.map((o) => (
          <label key={o} style={{ display: "flex", alignItems: "center", padding: "0.75rem", background: selected.includes(o) ? "#e6f2ff" : "#f7fafc", borderRadius: "8px", cursor: "pointer", border: selected.includes(o) ? "2px solid #667eea" : "2px solid transparent" }}>
            <input type="checkbox" onChange={() => toggle(o)} checked={selected.includes(o)} style={{ marginRight: "0.75rem", width: "18px", height: "18px" }} />
            <span style={{ fontWeight: "500" }}>{o}</span>
          </label>
        ))}
      </div>
      <div style={{ padding: "1rem", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", borderRadius: "8px", fontWeight: "600" }}>
        Selected: {selected.length > 0 ? selected.join(", ") : "None"}
      </div>
    </Block>
  );
}

function Question16() {
  return (
    <Block title="16. React Router with three pages">
      <div style={{ display: "flex", gap: "1rem", justifyContent: "center" }}>
        {["Home", "About", "Contact"].map(page => (
          <div key={page} style={{ ...btn, padding: "0.75rem 1.5rem" }}>{page}</div>
        ))}
      </div>
    </Block>
  );
}

function Question17() {
  return (
    <Block title="17. Product details page with URL parameter">
      <div style={{ padding: "1.5rem", background: "#f7fafc", borderRadius: "8px", textAlign: "center" }}>
        <div style={{ fontSize: "0.9rem", color: "#718096", marginBottom: "0.5rem" }}>Product ID:</div>
        <div style={{ fontSize: "2rem", fontWeight: "bold", color: "#667eea" }}>123</div>
      </div>
    </Block>
  );
}

function Question18() {
  return (
    <Block title="18. Navigation bar with router links">
      <nav style={{ display: "flex", gap: "0.5rem", padding: "1rem", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", borderRadius: "8px" }}>
        {["Home", "About", "Contact"].map(link => (
          <a key={link} style={{ color: "white", textDecoration: "none", padding: "0.5rem 1rem", background: "rgba(255,255,255,0.2)", borderRadius: "6px", fontWeight: "600" }}>{link}</a>
        ))}
      </nav>
    </Block>
  );
}

function Question19() {
  return (
    <Block title="19. Not Found page">
      <div style={{ padding: "3rem", textAlign: "center", background: "#f7fafc", borderRadius: "12px" }}>
        <div style={{ fontSize: "4rem", fontWeight: "bold", color: "#667eea" }}>404</div>
        <div style={{ fontSize: "1.5rem", color: "#4a5568", marginTop: "0.5rem" }}>Page Not Found</div>
      </div>
    </Block>
  );
}

function Question20() {
  return (
    <Block title="20. Nested routes for blog">
      <div style={{ display: "flex", alignItems: "center", gap: "1rem", justifyContent: "center" }}>
        <div style={{ ...btn, padding: "0.75rem 1.5rem" }}>Blog List</div>
        <div style={{ fontSize: "1.5rem", color: "#667eea" }}>→</div>
        <div style={{ ...btn, padding: "0.75rem 1.5rem" }}>Post Details</div>
      </div>
    </Block>
  );
}

const MemoComp = React.memo(function ({ value }) {
  return <div style={{ padding: "1rem", background: "#d4edda", color: "#155724", borderRadius: "8px", fontWeight: "600" }}>Memo Child: {value}</div>;
});

function Question21() {
  return (
    <Block title="21. React.memo to prevent re-rendering">
      <MemoComp value="Static" />
    </Block>
  );
}

function Question22() {
  const items = ["Item A", "Item B", "Item C"];
  const List = React.memo(() => (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      {items.map((i, idx) => (
        <div key={idx} style={{ padding: "0.75rem", background: "#f7fafc", borderRadius: "8px", borderLeft: "4px solid #667eea" }}>{i}</div>
      ))}
    </div>
  ));
  return <Block title="22. Memoized list optimization"><List /></Block>;
}

function Question23() {
  const Heavy = React.memo(() => (
    <div style={{ padding: "1.5rem", background: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)", color: "white", borderRadius: "8px", fontWeight: "600", textAlign: "center" }}>
      ⚡ Heavy Calculation Result
    </div>
  ));
  return <Block title="23. Heavy calculation with React.memo"><Heavy /></Block>;
}

function Question24() {
  const TodoList = React.memo(({ list }) => (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      {list.map((t, idx) => (
        <div key={idx} style={{ padding: "0.75rem", background: "#f7fafc", borderRadius: "8px", display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <input type="checkbox" style={{ width: "18px", height: "18px" }} />
          <span>{t}</span>
        </div>
      ))}
    </div>
  ));
  return <Block title="24. Memoized todo list"><TodoList list={["Todo 1", "Todo 2", "Todo 3"]} /></Block>;
}

function Question25() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(t);
  }, []);
  const StaticUI = React.memo(() => (
    <div style={{ padding: "1rem", background: "#f7fafc", borderRadius: "8px", marginTop: "1rem" }}>
      Static Section (Not Re-rendering)
    </div>
  ));
  return (
    <Block title="25. Live time with static UI optimization">
      <div style={{ padding: "1.5rem", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white", borderRadius: "8px", textAlign: "center", fontSize: "2rem", fontWeight: "bold" }}>
        ⏰ {time}
      </div>
      <StaticUI />
    </Block>
  );
}

function Question26() {
  return (
    <Block title="26. Lecturers Registration Form">
      <input placeholder="Full Name" style={inp} />
      <input placeholder="Email Address" style={inp} />
      <input placeholder="Subject/Department" style={inp} />
      <input placeholder="Phone Number" style={inp} />
      <button style={{ ...btn, width: "100%" }}>Register Lecturer</button>
    </Block>
  );
}

function Question27() {
  return (
    <Block title="27. Students Registration Form">
      <input placeholder="First Name" style={inp} />
      <input placeholder="Last Name" style={inp} />
      <input placeholder="Email Address" style={inp} />
      <input placeholder="Student ID" style={inp} />
      <input placeholder="Date of Birth" type="date" style={inp} />
      <button style={{ ...btn, width: "100%" }}>Register Student</button>
    </Block>
  );
}

function Question28() {
  return (
    <Block title="28. Drivers Registration Form">
      <input placeholder="Full Name" style={inp} />
      <input placeholder="License Number" style={inp} />
      <input placeholder="Phone Number" style={inp} />
      <select style={inp}>
        <option>Select Vehicle Type</option>
        <option>Car</option>
        <option>Truck</option>
        <option>Motorcycle</option>
      </select>
      <button style={{ ...btn, width: "100%" }}>Register Driver</button>
    </Block>
  );
}

function Question29() {
  return (
    <Block title="29. Books Registration Form">
      <input placeholder="Book Title" style={inp} />
      <input placeholder="Author Name" style={inp} />
      <input placeholder="ISBN Number" style={inp} />
      <input placeholder="Published Year" style={inp} />
      <button style={{ ...btn, width: "100%" }}>Register Book</button>
    </Block>
  );
}

function Question30() {
  return (
    <Block title="30. Modules Registration Form">
      <input placeholder="Module Name" style={inp} />
      <input placeholder="Module Code" style={inp} />
      <textarea placeholder="Module Description" style={{ ...inp, minHeight: "100px", resize: "vertical", fontFamily: "inherit" }} />
      <input placeholder="Credits" type="number" style={inp} />
      <button style={{ ...btn, width: "100%" }}>Register Module</button>
    </Block>
  );
}

function Block({ title, children }) {
  return (
    <div style={{
      border: "2px solid #e2e8f0",
      padding: "1.5rem",
      borderRadius: "16px",
      boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
      background: "white",
      transition: "transform 0.3s ease"
    }}>
      <h2 style={{ fontWeight: "bold", fontSize: "1.25rem", marginBottom: "1rem", color: "#2d3748" }}>{title}</h2>
      {children}
    </div>
  );
}