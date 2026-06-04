 import {useState} from "react";
 import "./App.css";
 function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass,setShowPass] =useState(false);
  const [status, setStatus] = useState(null);
  const [remember, setRemember] = useState(false);
  const [loading, setLoading] = useState(false);
  return (
    <div>
      <div className="logo-row">
        <div className="logo-mark">R</div>
        <span className="logo-name">Raees-project</span>
      </div>

      <h1 className="heading">Welcome back</h1>
      <p className="subheading">Sign in to your account to continue</p>

      {status && (
        <div className={status.type === "error" ? "error-msg" : "success-msg"}>
          <i className={`ti ${status.type === "error" ? "ti-alert-circle" : "ti-circle-check"}`} />
          {status.msg}
        </div>
      )}

      <div className="field">
        <label htmlFor="email">Email</label>
        <div className="input-wrap">
          <i className="ti ti-mail icon" />
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
           onChange={e => setEmail(e.target.value)}
           autoComplete="email"
          />
        </div>
      </div>
      <div className = "field">
        <label htmlFor="password">Password</label>
        <div className = "input-wrap">
          <i className = "ti ti-lock icon" />
          <input 
          id ="password" 
          type ={showPass ? "text":"password"}
          placeholder = "enter password"
          value = {password}
          onChange={e => setPassword(e.target.value)}
          autoComplete = "current-password"/>
        </div>
      </div>
      <div className = "row-between">
        <label className ="remember">
          <input 
          type ="checkbox"
          checked ={remember}
          onChange= {e => setRemember(e.target.checked)}/>
          <span>remember me</span>
        </label>

      </div>
      <button type = "button" className = "forgot">forgot password? </button>
      <button
      type="submit"
      className={`btn-login${loading ? " loading" : ""}`}
      disabled={loading}>
      <span className="btn-text">Sign in</span>
      </button>
    </div>
  );
}
export default App;