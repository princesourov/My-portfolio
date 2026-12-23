import { useState } from "react";
import {
  FiArrowDownLeft,
  FiArrowUpRight,
  FiShoppingBag,
  FiShoppingCart,
  FiTruck,
  FiPlus,
  FiMinus,
  FiCheck,
  FiSun,
  FiCoffee,
  FiBox,
  FiWifi,
  FiBattery,
  FiBarChart2,
  FiGrid,
  FiCalendar,
  FiMessageCircle,
} from "react-icons/fi";
import { FaDroplet } from "react-icons/fa6";

const money = (value) => "৳" + value.toLocaleString("en-US");

function Hisab() {
  const [paid, setPaid] = useState(false);
  return (
    <>
      <div className="app-top">
        Hisab <FiBarChart2 />
      </div>
      <div className="mini-banner">
        Available balance
        <strong aria-live="polite">{money(paid ? 24530 : 24580)}</strong>
        <div className="mini-kpis">
          <span>
            <FiArrowDownLeft /> Income
            <br />
            <b>৳38,000</b>
          </span>
          <span>
            <FiArrowUpRight /> Spent
            <br />
            <b>{money(paid ? 13470 : 13420)}</b>
          </span>
        </div>
      </div>
      <b className="mini-label">Recent activity</b>
      {paid && (
        <div className="mini-row">
          <FiTruck />
          Bus fare<b>−৳50</b>
        </div>
      )}
      <div className="mini-row">
        <FiShoppingBag />
        Groceries<b>−৳780</b>
      </div>
      <div className="mini-row">
        <FiCoffee />
        Coffee<b>−৳120</b>
      </div>
      <button className="mini-action" onClick={() => setPaid(!paid)}>
        {paid ? "Undo bus fare" : "+  Log ৳50 bus fare"}
      </button>
    </>
  );
}

function Nestify() {
  const [qty, change] = useState(1);
  return (
    <>
      <div className="app-top">
        Nestify <FiShoppingBag />
      </div>
      <div className="mini-banner">
        Order #2001<strong>Rose mirror</strong>
        <span>
          <FiTruck /> Delivery to Dhaka
        </span>
      </div>
      <div className="mini-row">
        <FiBox />
        Quantity
        <div className="quantity">
          <button aria-label="Remove mirror" onClick={() => change(qty - 1)} disabled={qty === 1}>
            <FiMinus />
          </button>
          {qty}
          <button aria-label="Add mirror" onClick={() => change(qty + 1)} disabled={qty === 10}>
            <FiPlus />
          </button>
        </div>
      </div>
      <div className="mini-row">
        Items<b>{money(1500 * qty)}</b>
      </div>
      <div className="mini-row">
        Delivery<b>৳150</b>
      </div>
      <div className="mini-row total">
        Total due<b aria-live="polite">{money(1500 * qty + 150)}</b>
      </div>
    </>
  );
}

const donors = [
  ["Mina", "A+"],
  ["Rafi", "B+"],
  ["Ayan", "O+"],
  ["Nila", "B+"],
];
function Blood() {
  const [type, filter] = useState("All");
  return (
    <>
      <div className="app-top">
        Blood Bond <FaDroplet />
      </div>
      <div className="mini-banner">
        Kurigram campus<strong>Find a donor</strong>
      </div>
      <div className="group-options">
        {["All", "A+", "B+", "O+"].map((t) => (
          <button key={t} aria-pressed={t === type} onClick={() => filter(t)}>
            {t}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {donors
          .filter(([, t]) => type === "All" || t === type)
          .map(([name, t]) => (
            <div key={name} className="mini-row">
              <FaDroplet />
              {name}
              <b>{t}</b>
            </div>
          ))}
      </div>
    </>
  );
}

function Chat() {
  const [reply, setReply] = useState("");
  return (
    <>
      <div className="app-top">
        Kotha <FiMessageCircle />
      </div>
      <div className="mini-row">
        <span className="avatar">R</span> Raihan <b>Online</b>
      </div>
      <p className="bubble">Did you finish the app?</p>
      <p className="bubble outgoing">Just the last screen left!</p>
      <p className="bubble">Want to test it together?</p>
      <div aria-live="polite">{reply && <p className="bubble outgoing">{reply}</p>}</div>
      <div className="group-options">
        {["Yes, let’s go!", "After class?"].map((text) => (
          <button key={text} aria-pressed={reply === text} onClick={() => setReply(text)}>
            {text}
          </button>
        ))}
      </div>
    </>
  );
}

function Tasks() {
  const tasks = ["Sketch the layout", "Test the filters", "Review feedback", "Publish the update"];
  const [done, setDone] = useState([tasks[0]]);
  return (
    <>
      <div className="app-top">
        My tasks <FiCalendar />
      </div>
      <div className="mini-banner">
        Today<strong aria-live="polite">{done.length} of 4 complete</strong>
        <div className="mini-meter">
          <div style={{ width: done.length * 25 + "%" }} />
        </div>
      </div>
      {tasks.map((task) => {
        const checked = done.includes(task);
        return (
          <button
            key={task}
            className="mini-row task"
            aria-pressed={checked}
            onClick={() => setDone(checked ? done.filter((t) => t !== task) : [...done, task])}
          >
            <span>{checked && <FiCheck />}</span>
            {task}
          </button>
        );
      })}
    </>
  );
}

function Store() {
  const [basket, add] = useState([]);
  const products = [
    ["Table lamp", 990, FiSun],
    ["Wall mirror", 1400, FiGrid],
    ["Ceramic cup", 640, FiCoffee],
  ];
  return (
    <>
      <div className="app-top">
        MAIQ <FiShoppingCart />
      </div>
      <div className="mini-banner">
        The home collection<strong>Décor essentials</strong>
      </div>
      {products.map(([name, price, Icon]) => (
        <button
          key={name}
          className="mini-row"
          aria-label={"Add " + name}
          onClick={() => add([...basket, price])}
        >
          <Icon />
          {name}
          <b>{money(price)}</b>
          <FiPlus />
        </button>
      ))}
      <div className="mini-row total" aria-live="polite">
        Bag ({basket.length})<b>{money(basket.reduce((sum, p) => sum + p, 0))}</b>
      </div>
    </>
  );
}

const addaModes = [
  ["সত্যি", "বন্ধুদের সঙ্গে তোর সবচেয়ে মজার স্মৃতি কোনটা?"],
  ["ডেয়ার", "দশ সেকেন্ডে একটা মজার অভিনয় কর!"],
  ["ভোটিং", "কে সবসময় আড্ডায় সবার শেষে আসে?"],
  ["৫ সেকেন্ড", "পাঁচ সেকেন্ডে তিনটা বাংলা সিনেমার নাম বল!"],
];

function Adda() {
  const [mode, select] = useState(0);
  return (
    <div className="adda-screen" lang="bn">
      <div className="app-top">
        Adda! <FiMessageCircle />
      </div>
      <div className="adda-poster">
        <b>আড্ডা জমুক!</b>
        <span>বন্ধুদের সঙ্গে মজার সময়</span>
        <strong>🎉</strong>
      </div>
      <div className="adda-options">
        {addaModes.map(([label], index) => (
          <button key={label} aria-pressed={mode === index} onClick={() => select(index)}>{label}</button>
        ))}
      </div>
      <div className="adda-prompt" aria-live="polite" key={mode}>
        <b>{addaModes[mode][0]}</b>
        <span>{addaModes[mode][1]}</span>
      </div>
    </div>
  );
}

const screens = {
  hisab: Hisab, nestify: Nestify, kotha: Chat, blood: Blood, tasks: Tasks, maiq: Store, "adda-jomuk": Adda,
};

export default function Device({ id, interactive = false }) {
  const Screen = screens[id];
  return (
    <div className={"device device-" + id} {...(interactive ? {} : { inert: "" })}>
      <div className="surface">
        <div className="statusbar" aria-hidden="true">
          9:41 <span />
          <FiWifi />
          <FiBattery />
        </div>
        <Screen />
        <div className="home-bar" aria-hidden="true" />
      </div>
    </div>
  );
}
