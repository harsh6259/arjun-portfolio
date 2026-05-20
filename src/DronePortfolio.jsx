import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Projects", "Skills", "Contact"];

const PROJECTS = [
  {
    id: 1,
    tag: "BMS Firmware",
    title: "Battery Management System — BQ76952 + STM32",
    subtitle: "Full-stack BMS firmware with GUI monitoring and BLDC motor integration",
    icon: "🔋",
    accent: "#0ea5e9",
    accentDark: "#0369a1",
    bg: "linear-gradient(135deg,#f0f9ff 0%,#e0f2fe 100%)",
    border: "#bae6fd",
    lightBg: "#e0f2fe",
    desc: "Developed end-to-end firmware for a Battery Management System using Texas Instruments BQ76952 AFE paired with STM32 microcontroller. The system handles cell monitoring, protection thresholds, state-of-charge estimation, and fault handling. Also integrated with TI C2000 motor controller for BLDC motor tuning in the same embedded ecosystem.",
    highlights: [
      "Implemented BQ76952 AFE driver over I2C — cell voltage, temperature, and current measurement with hardware protection thresholds",
      "Designed STM32 firmware with UART, ADC, I2C, Timer and PWM peripheral drivers written from scratch",
      "Built a Python-based GUI desktop application for real-time BMS data monitoring, threshold configuration, and firmware programming",
      "Tuned and optimized BLDC motor parameters on TI C2000 motor controller — adjusted PI gains, deadband, and protection limits",
      "Added new features and functionalities iteratively based on hardware validation and customer requirements",
    ],
    metrics: [
      { label: "AFE", value: "BQ76952", sub: "TI cell monitor" },
      { label: "MCU", value: "STM32", sub: "ARM Cortex-M" },
      { label: "Protocols", value: "4+", sub: "UART I2C ADC PWM" },
      { label: "Domain", value: "EV / BMS", sub: "battery systems" },
    ],
    tech: ["Embedded C", "STM32", "BQ76952", "TI C2000", "I2C", "UART", "ADC", "PWM", "Python", "GUI", "BLDC", "Keil"],
    status: "Deployed",
    duration: "11 months",
    role: "Embedded Engineer",
  },
  {
    id: 2,
    tag: "EV Charger Firmware",
    title: "EV Charger — STM32G0 → MSPM0 Migration",
    subtitle: "HAL driver development, MATLAB model-based codegen, and FCT integration",
    icon: "⚡",
    accent: "#10b981",
    accentDark: "#065f46",
    bg: "linear-gradient(135deg,#f0fdf4 0%,#dcfce7 100%)",
    border: "#bbf7d0",
    lightBg: "#dcfce7",
    desc: "Led the firmware development and cross-platform migration of an EV charger product from STM32G0 to the TI MSPM0 microcontroller. Developed complete HAL libraries for the MSPM0 from scratch, implemented CAN communication per customer-provided matrix, and used MATLAB model-based development to generate and merge production-grade C code. Also built a Functional Compliance Test (FCT) framework and integrated calibration data into flash memory.",
    highlights: [
      "Developed full HAL library for MSPM0 — ADC, Flash, RGB LED, CAN, Timer drivers written from scratch, enabling clean firmware portability",
      "Migrated STM32G0 EV charger firmware to MSPM0 with zero functional regression — validated across all operating modes",
      "Implemented CAN communication per customer-supplied CAN matrix using J1939 protocol; verified with Python-based simulator",
      "Used MATLAB Simulink for model-based development — auto-generated C code merged with hand-written firmware for charger control loop",
      "Designed and integrated Functional Test (FCT) firmware and stored calibration factors in non-volatile flash memory for production use",
      "Proposed and implemented multi CC-CV charging feature — extended product capability and directly addressed a customer feature request",
    ],
    metrics: [
      { label: "Platform", value: "MSPM0", sub: "migrated from STM32G0" },
      { label: "Protocol", value: "J1939", sub: "CAN matrix" },
      { label: "Toolchain", value: "MATLAB", sub: "model-based dev" },
      { label: "Feature", value: "Multi CC-CV", sub: "new charging mode" },
    ],
    tech: ["Embedded C", "MSPM0", "STM32G0", "CAN / J1939", "MATLAB Simulink", "Python", "ADC", "Flash", "FCT", "HAL", "CCS", "Keil"],
    status: "Production",
    duration: "15 months",
    role: "Embedded Software Developer",
  },
  {
    id: 3,
    tag: "BMS + EV Charger",
    title: "OZ3717 BMS & CM6805A EV Charger Firmware",
    subtitle: "Hardware + software design for next-gen BMS and PFC-based EV charger",
    icon: "🔌",
    accent: "#8b5cf6",
    accentDark: "#5b21b6",
    bg: "linear-gradient(135deg,#faf5ff 0%,#ede9fe 100%)",
    border: "#ddd6fe",
    lightBg: "#ede9fe",
    desc: "Designed both hardware and firmware for a BMS based on the OZ3717 DFE paired with HC32L0KATA microcontroller, and developed firmware for an EV charger using the CM6805A PFC and PWM controller alongside STM32G0. The projects required deep integration of power electronics knowledge with embedded systems — spanning low-level driver development, hardware debugging, CAN/RS485 communication, and cloud-connected IoT data logging.",
    highlights: [
      "Designed hardware schematic and firmware architecture for BMS using OZ3717 DFE and HC32L0KATA microcontroller from ground up",
      "Developed LL (Low-Level) drivers and application code for BMS — CAN, SPI, RS485 protocol integration and threshold management",
      "Created a real-time BMS dashboard for data monitoring and configurable threshold settings via PC interface",
      "Developed EV charger firmware on CM6805A PFC + PWM controller with STM32G0 — resolved Current Soft Start and CV mode hardware issues",
      "Integrated Quectel EC200U SDK for GTI IoT data logger — implemented MQTT for JSON cloud telemetry and HTTPS for dashboard access",
      "Delivered complete IoT pipeline: edge data collection → MQTT broker → cloud dashboard for remote power house monitoring",
    ],
    metrics: [
      { label: "BMS MCU", value: "HC32L0", sub: "OZ3717 DFE" },
      { label: "Charger", value: "CM6805A", sub: "PFC + PWM ctrl" },
      { label: "IoT Module", value: "EC200U", sub: "Quectel 4G" },
      { label: "Protocols", value: "5+", sub: "CAN SPI RS485 MQTT HTTPS" },
    ],
    tech: ["Embedded C", "HC32L0KATA", "STM32G0", "OZ3717", "CM6805A", "CAN", "SPI", "RS485", "MQTT", "HTTPS", "Quectel EC200U", "IoT", "JSON"],
    status: "Active",
    duration: "Present",
    role: "Embedded Software Developer",
  },
  {
    id: 4,
    tag: "IoT / Cloud",
    title: "GTI IoT Data Logger — Quectel EC200U",
    subtitle: "Edge-to-cloud telemetry pipeline with MQTT and HTTPS dashboard integration",
    icon: "📡",
    accent: "#f59e0b",
    accentDark: "#92400e",
    bg: "linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%)",
    border: "#fde68a",
    lightBg: "#fef3c7",
    desc: "Independently developed an IoT data logger for GTI power house infrastructure using the Quectel EC200U 4G LTE module and its proprietary SDK. The system collects real-time electrical parameters from power equipment, serializes them as JSON payloads, and transmits to a cloud broker via MQTT. A separate HTTPS channel feeds a web dashboard for visualization and alerting — enabling remote monitoring of distributed GTI power house sites.",
    highlights: [
      "Integrated Quectel EC200U SDK — initialized modem, managed 4G LTE bearer, and implemented AT command abstraction layer in C",
      "Implemented MQTT client from scratch: broker connection, topic subscription, QoS-1 publish of JSON sensor payloads at configurable intervals",
      "HTTPS REST client for pushing structured data to cloud dashboard endpoint — handled TLS handshake, certificate validation, and HTTP chunked responses",
      "JSON serialization of multi-channel power data (voltage, current, frequency, energy counters) with timestamp and device ID metadata",
      "Robust error-handling and auto-reconnect logic for network dropouts — ensured data integrity across intermittent 4G coverage at remote sites",
    ],
    metrics: [
      { label: "Module", value: "EC200U", sub: "Quectel 4G LTE" },
      { label: "Protocol", value: "MQTT", sub: "cloud telemetry" },
      { label: "Interface", value: "HTTPS", sub: "dashboard API" },
      { label: "Format", value: "JSON", sub: "structured payload" },
    ],
    tech: ["Embedded C", "Quectel EC200U", "MQTT", "HTTPS / TLS", "JSON", "4G LTE", "AT Commands", "CoAP", "TCP/IP", "Cloud IoT", "REST API"],
    status: "Deployed",
    duration: "3 months",
    role: "Embedded IoT Developer",
  },
];

const SKILLS_LIST = [
  { name: "Embedded C / C++", pct: 93 },
  { name: "STM32 / MSPM0 / HC32L0", pct: 90 },
  { name: "CAN / J1939 / RS485", pct: 87 },
  { name: "BMS & EV Charger Firmware", pct: 88 },
  { name: "RTOS / Bare-Metal RTOS", pct: 82 },
  { name: "IoT — MQTT / HTTPS / CoAP", pct: 78 },
];

const SKILL_CHIPS = [
  "Embedded C","C++","STM32","MSPM0","HC32L0","ESP32","TI C2000","BQ76952","OZ3717","CM6805A",
  "CAN","J1939","I2C","SPI","UART","RS485","ADC","Flash","PWM","Timer","Bootloader",
  "FreeRTOS","RTOS","MQTT","CoAP","HTTPS","TCP/IP","BLE","WiFi","Modbus",
  "Python","MATLAB Simulink","Git","Jira","Keil","CCS","VS Code",
  "EV Charger","BMS","FCT","Sensors","Debugging","HAL / LL Drivers",
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(255,255,255,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid #e0f2fe" : "1px solid transparent",
      transition: "all 0.3s ease", padding: "0 5vw",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, background: "linear-gradient(135deg,#0ea5e9,#0369a1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚙️</div>
          <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 20, letterSpacing: "-0.03em", color: "#0c4a6e" }}>Arjun Singh</span>
          <span style={{ fontSize: 11, background: "#e0f2fe", color: "#0369a1", borderRadius: 999, padding: "2px 8px", fontWeight: 600, letterSpacing: "0.05em" }}>EMBEDDED DEV</span>
        </div>
        <div style={{ display: "flex", gap: 4 }} className="nav-links">
          {NAV_LINKS.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setActive(n)}
              style={{
                padding: "6px 14px", borderRadius: 8, fontSize: 14, fontWeight: 500,
                color: active === n ? "#0369a1" : "#475569",
                background: active === n ? "#e0f2fe" : "transparent",
                textDecoration: "none", transition: "all 0.2s",
                fontFamily: "'Space Grotesk',sans-serif",
              }}>{n}</a>
          ))}
        </div>
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@400;700;800&display=swap');
        html{scroll-behavior:smooth}
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family:'Space Grotesk',sans-serif;background:#f8fafc}
        ::selection{background:#bae6fd}
        @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.4}}
        @keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}
        .float{animation:floatY 4s ease-in-out infinite}
        .btn-primary:hover{background:#0369a1!important;transform:translateY(-1px);box-shadow:0 8px 24px rgba(14,165,233,0.35)!important}
        .btn-ghost:hover{background:#e0f2fe!important;color:#0369a1!important}
        .skill-bar{transition:width 1.2s cubic-bezier(.4,0,.2,1)}
        input,textarea{outline:none;font-family:'Space Grotesk',sans-serif}
        input:focus,textarea:focus{border-color:#0ea5e9!important;box-shadow:0 0 0 3px rgba(14,165,233,0.15)!important}
        .social-icon:hover{background:#0ea5e9!important;color:#fff!important;transform:translateY(-2px)}
        .tag{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;padding:3px 10px;border-radius:999px}
        @media(max-width:768px){.two-col{grid-template-columns:1fr!important}.hero-grid{grid-template-columns:1fr!important}.hide-mobile{display:none!important}}
      `}</style>
    </nav>
  );
}

function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      background: "linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 45%,#f8fafc 100%)",
      padding: "80px 5vw 40px", position: "relative", overflow: "hidden",
    }}>
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          position: "absolute",
          width: [280,160,220,100,180][i], height: [280,160,220,100,180][i],
          borderRadius: "50%",
          border: `${[2,1.5,1,2,1][i]}px solid rgba(14,165,233,${[0.07,0.05,0.09,0.04,0.06][i]})`,
          top: ["8%","62%","28%","78%","5%"][i],
          left: ["68%","78%","12%","8%","42%"][i],
          animation: `floatY ${[5,7,4,6,8][i]}s ease-in-out infinite`,
          animationDelay: `${i * 0.8}s`,
        }} />
      ))}
      <div style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="hero-grid">
        <div style={{ animation: "fadeUp 0.8s ease forwards" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "1px solid #bae6fd", borderRadius: 999, padding: "6px 14px", marginBottom: 24 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#10b981", animation: "pulse 1.5s ease-in-out infinite", display: "inline-block" }} />
            <span style={{ fontSize: 13, color: "#0369a1", fontWeight: 600 }}>Open to opportunities</span>
          </div>
          <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2.2rem,5vw,3.6rem)", fontWeight: 800, lineHeight: 1.1, color: "#0c4a6e", marginBottom: 20, letterSpacing: "-0.03em" }}>
            Arjun Singh<br /><span style={{ color: "#0ea5e9" }}>Embedded</span><br />Software Developer
          </h1>
          <p style={{ fontSize: 16, color: "#475569", lineHeight: 1.8, marginBottom: 32, maxWidth: 460 }}>
            2.6 years of hands-on firmware engineering across EV Chargers, Battery Management Systems, and IoT platforms. Proficient from bare-metal drivers to cloud-connected embedded products.
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <a href="#projects" className="btn-primary" style={{
              background: "#0ea5e9", color: "#fff", padding: "12px 28px", borderRadius: 10,
              fontWeight: 600, fontSize: 15, textDecoration: "none", transition: "all 0.2s",
              display: "inline-flex", alignItems: "center", gap: 8, boxShadow: "0 4px 16px rgba(14,165,233,0.3)",
            }}>View Projects →</a>
            <a href="#contact" className="btn-ghost" style={{
              background: "#fff", color: "#0369a1", padding: "12px 28px", borderRadius: 10,
              fontWeight: 600, fontSize: 15, textDecoration: "none", transition: "all 0.2s",
              display: "inline-flex", alignItems: "center", gap: 8, border: "1px solid #bae6fd",
            }}>Contact Me</a>
          </div>
          <div style={{ display: "flex", gap: 32, marginTop: 40, paddingTop: 32, borderTop: "1px solid #e0f2fe", flexWrap: "wrap" }}>
            {[["2.6+","Years Exp."],["4","Projects"],["10+","Protocols"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 28, fontWeight: 800, color: "#0c4a6e" }}>{n}</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 2 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Chip board illustration */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }} className="hide-mobile">
          <div className="float" style={{ position: "relative", width: 320, height: 320 }}>
            <svg width="320" height="320" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* PCB traces */}
              <rect x="60" y="60" width="200" height="200" rx="18" fill="#e0f2fe" stroke="#7dd3fc" strokeWidth="1.5"/>
              <rect x="80" y="80" width="160" height="160" rx="12" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1"/>
              {/* Main chip */}
              <rect x="105" y="105" width="110" height="110" rx="8" fill="#0369a1"/>
              <rect x="113" y="113" width="94" height="94" rx="5" fill="#075985"/>
              <text x="160" y="158" textAnchor="middle" fill="#7dd3fc" fontSize="10" fontWeight="700" fontFamily="monospace">STM32</text>
              <text x="160" y="173" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="monospace">ARM M4</text>
              {/* Pin rows */}
              {[0,1,2,3,4,5,6].map(i => (
                <g key={i}>
                  <rect x={60} y={80+i*22} width={20} height={8} rx={2} fill="#0ea5e9" opacity="0.7"/>
                  <rect x={240} y={80+i*22} width={20} height={8} rx={2} fill="#0ea5e9" opacity="0.7"/>
                  <rect x={80+i*22} y={60} width={8} height={20} rx={2} fill="#0ea5e9" opacity="0.7"/>
                  <rect x={80+i*22} y={240} width={8} height={20} rx={2} fill="#0ea5e9" opacity="0.7"/>
                </g>
              ))}
              {/* Trace lines */}
              <line x1="80" y1="84" x2="105" y2="130" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
              <line x1="240" y1="84" x2="215" y2="130" stroke="#38bdf8" strokeWidth="1" opacity="0.5"/>
              <line x1="84" y1="240" x2="130" y2="215" stroke="#10b981" strokeWidth="1" opacity="0.5"/>
              <line x1="236" y1="240" x2="190" y2="215" stroke="#10b981" strokeWidth="1" opacity="0.5"/>
              {/* Small components */}
              <rect x="72" y="155" width="14" height="8" rx="2" fill="#f59e0b"/>
              <rect x="234" y="155" width="14" height="8" rx="2" fill="#f59e0b"/>
              <circle cx="92" cy="240" r="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5"/>
              <circle cx="228" cy="240" r="8" fill="#0c4a6e" stroke="#38bdf8" strokeWidth="1.5"/>
              {/* Signal rings */}
              <circle cx="160" cy="160" r="140" stroke="#bae6fd" strokeWidth="1" strokeDasharray="5 8" opacity="0.5"/>
            </svg>
            {/* HUD tags */}
            {[
              { label: "CAN BUS", top: 10, left: -70, color: "#0369a1" },
              { label: "RTOS ✓", top: "45%", left: -85, color: "#10b981" },
              { label: "J1939", bottom: 30, right: -65, color: "#f59e0b" },
            ].map((t, i) => (
              <div key={i} style={{
                position: "absolute", ...t, background: "rgba(255,255,255,0.92)",
                border: `1px solid ${t.color}40`, borderRadius: 8, padding: "4px 10px",
                fontSize: 11, fontWeight: 700, color: t.color, letterSpacing: "0.06em", fontFamily: "monospace",
              }}>{t.label}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  const [ref, vis] = useInView();
  return (
    <section id="about" ref={ref} style={{ padding: "100px 5vw", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, alignItems: "center" }} className="two-col">
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(-24px)", transition: "all 0.7s ease" }}>
          <div style={{ position: "relative", borderRadius: 24, overflow: "hidden", background: "linear-gradient(135deg,#0c4a6e,#0369a1)", padding: 40, aspectRatio: "4/5", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
            <div style={{ position: "absolute", inset: 0, opacity: 0.07, backgroundImage: "radial-gradient(circle at 2px 2px,#fff 1px,transparent 0)", backgroundSize: "20px 20px" }} />
            <div style={{ position: "relative" }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, marginBottom: 20 }}>⚙️</div>
              <div style={{ color: "#bae6fd", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", marginBottom: 8 }}>EMBEDDED SOFTWARE DEVELOPER</div>
              <div style={{ fontFamily: "'Syne',sans-serif", color: "#fff", fontSize: 28, fontWeight: 800, lineHeight: 1.2, marginBottom: 16 }}>Arjun Singh</div>
              <div style={{ color: "#7dd3fc", fontSize: 14, lineHeight: 1.7 }}>B.E. Electronics & Communication<br />Govt. Engineering College, Patan<br />2.6 Years · Noida, UP</div>
            </div>
            <div style={{ position: "absolute", top: 24, right: 24, display: "flex", flexDirection: "column", gap: 8 }}>
              {["🔋","📡","⚡"].map((e,i) => (
                <div key={i} style={{ width: 36, height: 36, borderRadius: 10, background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{e}</div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateX(24px)", transition: "all 0.7s 0.15s ease" }}>
          <span className="tag" style={{ background: "#e0f2fe", color: "#0369a1", marginBottom: 16, display: "inline-block" }}>About Me</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.15, marginBottom: 20, letterSpacing: "-0.02em" }}>
            Firmware Engineer<br />Building Smarter<br />Embedded Systems
          </h2>
          <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.85, marginBottom: 16 }}>
            Dedicated Embedded Software Engineer with 2.6 years of experience in firmware development across automotive and embedded domains. Proficient in designing and implementing firmware for ECUs, integrating communication protocols, and developing custom drivers.
          </p>
          <p style={{ color: "#475569", fontSize: 15, lineHeight: 1.85, marginBottom: 32 }}>
            Experienced in debugging, managing internal projects, and collaborating with cross-functional teams. Seeking to contribute technical expertise and innovative thinking to a dynamic engineering team.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[
              ["🎓", "B.E. Electronics & Comm."],
              ["📍", "Noida, Uttar Pradesh"],
              ["📞", "+91 93288 87296"],
              ["✉️", "albertarjun8@gmail.com"],
              ["🏆", "Master in C + DSA — GFG"],
              ["🌐", "English & Hindi"],
            ].map(([ic,txt]) => (
              <div key={txt} style={{ display: "flex", alignItems: "center", gap: 10, background: "#f8fafc", borderRadius: 10, padding: "10px 14px", border: "1px solid #e0f2fe" }}>
                <span style={{ fontSize: 17 }}>{ic}</span>
                <span style={{ fontSize: 12.5, color: "#334155", fontWeight: 500 }}>{txt}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectsSection() {
  const [current, setCurrent] = useState(0);
  const [animDir, setAnimDir] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [ref, vis] = useInView(0.05);

  const go = (dir) => {
    if (animating) return;
    setAnimDir(dir);
    setAnimating(true);
    setTimeout(() => {
      setCurrent(c => dir === "right" ? (c + 1) % PROJECTS.length : (c - 1 + PROJECTS.length) % PROJECTS.length);
      setAnimDir(null);
      setAnimating(false);
    }, 320);
  };

  const p = PROJECTS[current];

  return (
    <section id="projects" ref={ref} style={{ padding: "100px 5vw", background: "linear-gradient(180deg,#f8fafc,#f0f9ff)", overflow: "hidden" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <span className="tag" style={{ background: "#e0f2fe", color: "#0369a1", marginBottom: 16, display: "inline-block" }}>Projects</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#0c4a6e", letterSpacing: "-0.02em" }}>Firmware Projects</h2>
          <p style={{ color: "#64748b", fontSize: 16, marginTop: 12 }}>BMS, EV Chargers, IoT data loggers — real production firmware.</p>
        </div>

        {/* Dot nav */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 40 }}>
          {PROJECTS.map((proj, i) => (
            <button key={proj.id} onClick={() => { if (i !== current && !animating) { setAnimDir(i > current ? "right" : "left"); setAnimating(true); setTimeout(() => { setCurrent(i); setAnimDir(null); setAnimating(false); }, 320); } }}
              style={{ width: i === current ? 32 : 10, height: 10, borderRadius: 999, border: "none", cursor: "pointer", transition: "all 0.3s", background: i === current ? p.accent : "#cbd5e1", padding: 0 }} />
          ))}
        </div>

        {/* Main card */}
        <div style={{
          background: "#fff", borderRadius: 28, border: `1.5px solid ${p.border}`,
          boxShadow: `0 24px 64px ${p.accent}18`, overflow: "hidden",
          opacity: animating ? 0 : (vis ? 1 : 0),
          transform: animating ? `translateX(${animDir === "right" ? "-40px" : "40px"})` : "translateX(0)",
          transition: "opacity 0.32s ease, transform 0.32s ease",
        }}>
          <div style={{ height: 5, background: `linear-gradient(90deg,${p.accent},${p.accentDark})` }} />

          {/* Header row */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 24, padding: "36px 40px 28px", borderBottom: `1px solid ${p.border}`, background: p.bg }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: "#fff", border: `1.5px solid ${p.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: `0 4px 16px ${p.accent}22` }}>{p.icon}</div>
                <div>
                  <span className="tag" style={{ background: p.lightBg, color: p.accent, border: `1px solid ${p.border}` }}>{p.tag}</span>
                  <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#64748b", background: "#f1f5f9", borderRadius: 6, padding: "2px 8px" }}>⏱ {p.duration}</span>
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#64748b", background: "#f1f5f9", borderRadius: 6, padding: "2px 8px" }}>👤 {p.role}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: p.accent, background: p.lightBg, borderRadius: 6, padding: "2px 8px", border: `1px solid ${p.border}` }}>● {p.status}</span>
                  </div>
                </div>
              </div>
              <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.2rem,2.2vw,1.8rem)", fontWeight: 800, color: "#0c4a6e", lineHeight: 1.2, marginBottom: 6 }}>{p.title}</h3>
              <p style={{ fontSize: 14, color: "#64748b", fontWeight: 500 }}>{p.subtitle}</p>
            </div>
            <div style={{ textAlign: "right", minWidth: 80 }} className="hide-mobile">
              <span style={{ fontFamily: "'Syne',sans-serif", fontSize: 48, fontWeight: 800, color: p.accent, opacity: 0.2, lineHeight: 1 }}>0{current + 1}</span>
              <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 4 }}>of 0{PROJECTS.length}</div>
            </div>
          </div>

          {/* Body */}
          <div style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 0 }} className="two-col">
            {/* Left */}
            <div style={{ padding: "32px 40px", borderRight: `1px solid ${p.border}` }}>
              <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Overview</h4>
              <p style={{ fontSize: 14, color: "#334155", lineHeight: 1.85, marginBottom: 30 }}>{p.desc}</p>
              <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Key Engineering Highlights</h4>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {p.highlights.map((h, i) => (
                  <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                    <span style={{ width: 20, height: 20, borderRadius: 6, background: p.lightBg, border: `1px solid ${p.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 800, color: p.accent, flexShrink: 0, marginTop: 1 }}>{i + 1}</span>
                    <span style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.7 }}>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Right */}
            <div style={{ padding: "32px 36px", display: "flex", flexDirection: "column", gap: 28 }}>
              <div>
                <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Key Specs</h4>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {p.metrics.map(m => (
                    <div key={m.label} style={{ background: p.bg, border: `1px solid ${p.border}`, borderRadius: 14, padding: "14px 16px" }}>
                      <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 18, fontWeight: 800, color: p.accent, lineHeight: 1 }}>{m.value}</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#0c4a6e", marginTop: 4 }}>{m.label}</div>
                      <div style={{ fontSize: 10, color: "#94a3b8", marginTop: 2 }}>{m.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 style={{ fontFamily: "'Syne',sans-serif", fontSize: 12, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 14 }}>Tech Stack</h4>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
                  {p.tech.map(t => (
                    <span key={t} style={{ fontSize: 11, fontWeight: 600, background: "#f8fafc", color: "#334155", borderRadius: 8, padding: "5px 10px", border: "1px solid #e2e8f0", fontFamily: "monospace" }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: "auto" }}>
                <a href="https://github.com/albertarjun8" target="_blank" rel="noreferrer" style={{ flex: 1, textAlign: "center", padding: "11px 0", background: p.accent, color: "#fff", borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: "none" }}>GitHub Profile</a>
                <a href="#contact" style={{ flex: 1, textAlign: "center", padding: "11px 0", background: p.lightBg, color: p.accent, borderRadius: 10, fontSize: 13, fontWeight: 700, textDecoration: "none", border: `1px solid ${p.border}` }}>Discuss →</a>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 32 }}>
          <button onClick={() => go("left")} disabled={animating} style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "12px 22px", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 14, color: "#475569", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#475569"; }}>
            ← Previous
          </button>
          <div style={{ display: "flex", gap: 10 }}>
            {PROJECTS.map((proj, i) => (
              <button key={proj.id} onClick={() => { if (i !== current && !animating) { setAnimDir(i > current ? "right" : "left"); setAnimating(true); setTimeout(() => { setCurrent(i); setAnimDir(null); setAnimating(false); }, 320); } }}
                style={{ width: 40, height: 40, borderRadius: 10, border: `2px solid ${i === current ? proj.accent : "#e2e8f0"}`, background: i === current ? proj.lightBg : "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, transition: "all 0.2s" }}>{proj.icon}</button>
            ))}
          </div>
          <button onClick={() => go("right")} disabled={animating} style={{ display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1.5px solid #e2e8f0", borderRadius: 12, padding: "12px 22px", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 14, color: "#475569", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = p.accent; e.currentTarget.style.color = p.accent; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "#e2e8f0"; e.currentTarget.style.color = "#475569"; }}>
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  const [ref, vis] = useInView(0.1);
  return (
    <section id="skills" ref={ref} style={{ padding: "100px 5vw", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }} className="two-col">
        <div>
          <span className="tag" style={{ background: "#e0f2fe", color: "#0369a1", marginBottom: 16, display: "inline-block" }}>Expertise</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(1.8rem,3vw,2.6rem)", fontWeight: 800, color: "#0c4a6e", marginBottom: 16, letterSpacing: "-0.02em", lineHeight: 1.15 }}>Technical Skill Set</h2>
          <p style={{ color: "#64748b", fontSize: 15, lineHeight: 1.8, marginBottom: 36 }}>Full-stack embedded proficiency — from bare silicon drivers to cloud-connected IoT firmware and production tooling.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {SKILLS_LIST.map((s, i) => (
              <div key={s.name} style={{ opacity: vis ? 1 : 0, transition: `opacity 0.5s ${i*0.1}s ease` }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#334155" }}>{s.name}</span>
                  <span style={{ fontSize: 13, color: "#0ea5e9", fontWeight: 700 }}>{s.pct}%</span>
                </div>
                <div style={{ height: 7, background: "#e0f2fe", borderRadius: 999, overflow: "hidden" }}>
                  <div className="skill-bar" style={{ height: "100%", width: vis ? `${s.pct}%` : "0%", background: "linear-gradient(90deg,#0ea5e9,#0369a1)", borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div style={{ marginTop: 48 }}>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18 }}>Key Achievements</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "⚡", title: "EV Charger Development", desc: "Optimized architecture to reduce controller cost — delivered production firmware from scratch." },
                { icon: "🔋", title: "BMS Firmware", desc: "Built BMS with optimized architecture, reducing overall system cost significantly." },
                { icon: "📡", title: "GTI IoT Data Logger", desc: "Developed and deployed data logger integrated across multiple GTI power house sites." },
              ].map(a => (
                <div key={a.title} style={{ display: "flex", gap: 14, background: "#f8fafc", borderRadius: 14, padding: "16px 18px", border: "1px solid #e0f2fe" }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "#0c4a6e", marginBottom: 4 }}>{a.title}</div>
                    <div style={{ fontSize: 13, color: "#64748b", lineHeight: 1.6 }}>{a.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: chip cloud + domain cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 14, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18 }}>Full Tech Stack</h3>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {SKILL_CHIPS.map(s => (
                <span key={s} style={{ fontSize: 11.5, fontWeight: 600, background: "#f8fafc", color: "#334155", borderRadius: 8, padding: "5px 11px", border: "1px solid #e2e8f0", fontFamily: "monospace" }}>{s}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            {[
              { icon: "🔌", title: "Protocols", desc: "CAN J1939 I2C SPI UART RS485 Modbus", color: "#0ea5e9" },
              { icon: "🧠", title: "MCUs", desc: "STM32 MSPM0 HC32L0 ESP32 C2000", color: "#8b5cf6" },
              { icon: "☁️", title: "IoT / Cloud", desc: "MQTT CoAP HTTPS TCP/IP BLE WiFi", color: "#10b981" },
              { icon: "🛠", title: "Tooling", desc: "Keil CCS VS Code Git Jira Python MATLAB", color: "#f59e0b" },
              { icon: "🔋", title: "Domains", desc: "BMS EV Charger Power Electronics Automotive", color: "#ef4444" },
              { icon: "📋", title: "Practices", desc: "FCT Bootloader Debugging Model-based Dev", color: "#0369a1" },
            ].map((card) => (
              <div key={card.title} style={{ background: "#f8fafc", borderRadius: 16, padding: "18px 16px", border: "1px solid #e2e8f0", opacity: vis ? 1 : 0, transition: "opacity 0.5s ease" }}>
                <div style={{ fontSize: 24, marginBottom: 8 }}>{card.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 13, color: "#0c4a6e", marginBottom: 4 }}>{card.title}</div>
                <div style={{ fontSize: 11.5, color: "#64748b", lineHeight: 1.6 }}>{card.desc}</div>
              </div>
            ))}
          </div>

          {/* Education + Training */}
          <div style={{ background: "linear-gradient(135deg,#f0f9ff,#e0f2fe)", borderRadius: 18, padding: 24, border: "1px solid #bae6fd" }}>
            <h3 style={{ fontFamily: "'Syne',sans-serif", fontSize: 13, fontWeight: 700, color: "#94a3b8", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>Education & Training</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ fontSize: 22 }}>🎓</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0c4a6e" }}>B.E. — Electronics & Communication</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Govt. Engineering College, Patan · 2018–2022</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ fontSize: 22 }}>📘</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0c4a6e" }}>Master in C with DSA</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>GeeksforGeeks — Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [ref, vis] = useInView(0.1);

  const handle = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSent(true);
  };

  const inputStyle = {
    width: "100%", padding: "12px 16px", border: "1px solid #cbd5e1",
    borderRadius: 10, fontSize: 14, color: "#334155", background: "#fff", transition: "all 0.2s",
    fontFamily: "'Space Grotesk',sans-serif",
  };

  return (
    <section id="contact" ref={ref} style={{ padding: "100px 5vw", background: "linear-gradient(180deg,#f0f9ff,#e0f2fe)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <span className="tag" style={{ background: "#fff", color: "#0369a1", marginBottom: 16, display: "inline-block", border: "1px solid #bae6fd" }}>Contact</span>
          <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 800, color: "#0c4a6e", letterSpacing: "-0.02em" }}>Let's Work Together</h2>
          <p style={{ color: "#64748b", fontSize: 16, marginTop: 12 }}>Have an embedded project or opportunity? I'd love to hear from you.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: 40, alignItems: "start" }} className="two-col">
          <div style={{ opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: "all 0.6s ease" }}>
            <div style={{ background: "#0c4a6e", borderRadius: 20, padding: 32, color: "#fff", marginBottom: 20 }}>
              <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, marginBottom: 6 }}>Arjun Singh</div>
              <div style={{ color: "#7dd3fc", fontSize: 13, marginBottom: 28 }}>Embedded Software Developer · Noida, UP</div>
              {[
                ["✉️", "albertarjun8@gmail.com"],
                ["📞", "+91 93288 87296"],
                ["📍", "Noida, Uttar Pradesh, India"],
                ["⏰", "Mon–Sat · 10AM–7PM IST"],
              ].map(([ic,txt]) => (
                <div key={txt} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                  <span style={{ fontSize: 17 }}>{ic}</span>
                  <span style={{ fontSize: 13, color: "#bae6fd" }}>{txt}</span>
                </div>
              ))}
              <div style={{ display: "flex", gap: 10, marginTop: 22, paddingTop: 18, borderTop: "1px solid rgba(255,255,255,0.1)" }}>
                {["GitHub","LinkedIn","Email"].map(s => (
                  <a key={s} href={s === "GitHub" ? "https://github.com/albertarjun8" : s === "Email" ? "mailto:albertarjun8@gmail.com" : "#"} className="social-icon" style={{
                    flex: 1, textAlign: "center", padding: "9px 0", background: "rgba(255,255,255,0.1)",
                    borderRadius: 10, fontSize: 12, fontWeight: 600, color: "#bae6fd",
                    textDecoration: "none", transition: "all 0.2s",
                  }}>{s}</a>
                ))}
              </div>
            </div>
            <div style={{ background: "#fff", borderRadius: 16, padding: 20, border: "1px solid #e0f2fe", display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 44, height: 44, borderRadius: 12, background: "#dcfce7", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>✅</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: 14, color: "#0c4a6e" }}>Open to Opportunities</div>
                <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Full-time · Contract · Firmware consulting</div>
              </div>
            </div>
          </div>
          <div style={{ background: "#fff", borderRadius: 20, padding: 36, border: "1px solid #bae6fd", boxShadow: "0 8px 32px rgba(14,165,233,0.07)", opacity: vis ? 1 : 0, transform: vis ? "none" : "translateY(20px)", transition: "all 0.6s 0.15s ease" }}>
            {sent ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 56, marginBottom: 16 }}>🚀</div>
                <h3 style={{ fontFamily: "'Syne',sans-serif", color: "#0c4a6e", fontSize: 22, fontWeight: 800, marginBottom: 8 }}>Message Sent!</h3>
                <p style={{ color: "#64748b", fontSize: 15 }}>I'll get back to you within 24 hours.</p>
                <button onClick={() => { setSent(false); setForm({ name:"",email:"",subject:"",message:"" }); }} style={{ marginTop: 24, background: "#0ea5e9", color: "#fff", border: "none", borderRadius: 10, padding: "10px 24px", fontWeight: 600, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif" }}>Send Another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Full Name *</label>
                    <input name="name" value={form.name} onChange={handle} placeholder="Your name" required style={inputStyle} />
                  </div>
                  <div>
                    <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" required style={inputStyle} />
                  </div>
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Subject</label>
                  <input name="subject" value={form.subject} onChange={handle} placeholder="e.g. Firmware role / BMS project / collaboration" style={inputStyle} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#475569", display: "block", marginBottom: 6 }}>Message *</label>
                  <textarea name="message" value={form.message} onChange={handle} required rows={5} placeholder="Tell me about the project, role, or opportunity..." style={{ ...inputStyle, resize: "vertical", minHeight: 130 }} />
                </div>
                <button type="submit" className="btn-primary" style={{
                  width: "100%", background: "#0ea5e9", color: "#fff", border: "none", borderRadius: 10,
                  padding: "13px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer",
                  transition: "all 0.2s", boxShadow: "0 4px 16px rgba(14,165,233,0.3)",
                  fontFamily: "'Space Grotesk',sans-serif",
                }}>Send Message 🚀</button>
                <p style={{ fontSize: 12, color: "#94a3b8", marginTop: 14, textAlign: "center" }}>Typically responds within 24 hours · No spam, ever.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ background: "#0c4a6e", color: "#7dd3fc", padding: "40px 5vw" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, background: "rgba(255,255,255,0.12)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚙️</div>
          <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18, color: "#fff" }}>Arjun Singh</span>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          {NAV_LINKS.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} style={{ color: "#7dd3fc", textDecoration: "none", fontSize: 13, fontWeight: 500, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color="#fff"}
              onMouseLeave={e => e.target.style.color="#7dd3fc"}>{n}</a>
          ))}
        </div>
        <div style={{ fontSize: 13, color: "#38bdf8" }}>© 2025 Arjun Singh · Embedded Software Developer</div>
      </div>
    </footer>
  );
}

export default function App() {
  const [active, setActive] = useState("Home");
  useEffect(() => {
    const sections = NAV_LINKS.map(n => document.getElementById(n.toLowerCase()));
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1)); });
    }, { threshold: 0.35 });
    sections.forEach(s => s && obs.observe(s));
    return () => obs.disconnect();
  }, []);
  return (
    <div style={{ fontFamily: "'Space Grotesk',sans-serif" }}>
      <Navbar active={active} setActive={setActive} />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}