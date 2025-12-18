import React, { useLayoutEffect, useMemo, useState } from "react";
import { Form } from "react-bootstrap";
import MetricPanel from "./components/MetricPanel";
import BorderBeam from "./components/BorderBeam";
import AuthModal from "./components/AuthModal";
import platformsData from "./data/platforms.json";
import "./App.css";

/* =========================
   HEADER
   ========================= */
function Header({ user, onLoginClick, onLogout }) {
  const [lang, setLang] = useState("KO");

  const changeLang = (value) => {
    setLang(value);
    console.log("선택된 언어:", value);
  };

  return (
    <header className="header">
      <div className="wrap headerin">
        <div className="headerleft">
          <div className="headerlogo">LOGO</div>
        </div>

        {/* ===================박유진===================  */}
        <div className="headerright">
          {/* 언어 선택 */}
          <div className="dropdown">
            <button
              className="headertxt"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="Language selector"
            >
              <i className="bi bi-globe"></i>
            </button>

            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => changeLang("KO")}
                >
                  한국어
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item"
                  onClick={() => changeLang("EN")}
                >
                  English
                </button>
              </li>
            </ul>
          </div>
          {/* ===================박유진===================  */}

          {!user ? (
            <button className="headertxt" type="button" onClick={onLoginClick}>
              로그인
            </button>
          ) : (
            <button className="headertxt" type="button" onClick={onLogout}>
              로그아웃
            </button>
          )}
        </div>
      </div>
    </header>
  );
}


/* =========================
   MAIN SECTION
   ========================= */
function Main() {
  return (
    <section className="main">
      <div className="wrap mainin">
        <div className="mainlogo">MAIN LOGO</div>

        <div className="search">
          <BorderBeam duration={4} beamSize={16} borderWidth={1} radiusPx={18} color="#ffffff" />
          <Form.Control placeholder="Search..." aria-label="Search" className="searchin" />
        </div>

        <div className="maintext">
          <div className="text">CONTENTS TEXT</div>
          <div id="metric-anchor" className="mainbtns">
            <button className="mainbtn" type="button">
              PROMPT NODE
            </button>
            <button className="mainbtn" type="button">
              PROMPT SET
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu({ menuselect, onmenuclick }) {
  return (
    <nav className="menu">
      <div className="menuline" />
      <div className="wrap menuin">
        <div className="menuitems">
          <span className={`menuitem ${menuselect === "ALL" ? "active" : ""}`} onClick={() => onmenuclick("ALL")}>
            ALL
          </span>
          <span className={`menuitem ${menuselect === "LLM" ? "active" : ""}`} onClick={() => onmenuclick("LLM")}>
            LLM
          </span>
          <span className={`menuitem ${menuselect === "IMAGE" ? "active" : ""}`} onClick={() => onmenuclick("IMAGE")}>
            IMAGE
          </span>
          <span className={`menuitem ${menuselect === "VIDEO" ? "active" : ""}`} onClick={() => onmenuclick("VIDEO")}>
            VIDEO
          </span>
          <span className={`menuitem ${menuselect === "AUDIO" ? "active" : ""}`} onClick={() => onmenuclick("AUDIO")}>
            AUDIO
          </span>
          <span className={`menuitem ${menuselect === "ETC" ? "active" : ""}`} onClick={() => onmenuclick("ETC")}>
            ETC
          </span>
        </div>
      </div>
      <div className="menuline" />
    </nav>
  );
}

/* =========================
   PLATFORM DATA (VIDEO)
   ========================= */
function getVideoPlatforms() {
  const list = platformsData?.platforms ? platformsData.platforms : [];

  // modality에 Video가 포함된 항목
  const byModality = list.filter((p) => {
    const m = p?.modality;
    if (Array.isArray(m)) return m.some((x) => String(x).toLowerCase() === "video");
    if (typeof m === "string") return m.toLowerCase().includes("video");
    return false;
  });

  if (byModality.length > 0) return byModality;

  // fallback: category에 "영상" 포함
  return list.filter((p) => typeof p?.category === "string" && p.category.includes("영상"));
}

function CTAButton({ item, fallbackLabel }) {
  const title = item?.name || fallbackLabel;
  const imgSrc = item?.image_url || null;

  const ctaStyle = { display: "flex", alignItems: "center", gap: "12px", paddingLeft: "35px" };
  const logoStyle = { flex: "0 0 44px", width: "44px", height: "44px", display: "inline-flex", alignItems: "center", justifyContent: "center" };
  const titleStyle = { flex: "1 1 auto", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" };
  const logoImgStyle = { width: "70%", height: "70%", objectFit: "contain", display: "block" };

  return (
    <button className="cta" type="button" style={ctaStyle}>
      <span className="ctalogo" style={logoStyle}>
        {imgSrc ? <img src={imgSrc} alt={title} className="ctalogoimg" style={logoImgStyle} /> : "AI"}
      </span>
      <span className="ctaname" style={titleStyle}>
        {title}
      </span>
    </button>
  );
}

/* =========================
   LLM SECTION
   ========================= */
function Llm() {
  return (
    <section className="llmsection">
      <div className="wrap center">
        <h2 className="title">LLM</h2>

        <div className="ctarow">
          <button className="cta" type="button">
            <span className="ctalogo">AI</span>
            <span className="ctaname">LLM CTA 1</span>
          </button>
          <button className="cta" type="button">
            <span className="ctalogo">AI</span>
            <span className="ctaname">LLM CTA 2</span>
          </button>
          <button className="cta" type="button">
            <span className="ctalogo">AI</span>
            <span className="ctaname">LLM CTA 3</span>
          </button>
        </div>
      </div>

      <div className="band">
        <div className="bandin center">
          <div>복잡한 연산의 컴퓨터 용 텍스트 1</div>
          <div>복잡한 연산의 컴퓨터 용 텍스트 2</div>
        </div>
      </div>

      <div className="band">
        <div className="bandin center">
          <div className="ctascroll" role="region" aria-label="LLM CTA">
            {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
              <button key={n} className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">LLM CTA {n}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   CATEGORY SECTION
   ========================= */
function Category({ categoryname }) {
  const videoPlatforms = useMemo(() => getVideoPlatforms(), []);

  if (categoryname === "VIDEO") {
    return (
      <section className="llmsection">
        <div className="wrap center">
          <div>
            <MetricPanel category={categoryname} />
          </div>

          <h2 className="title">{categoryname}</h2>

          <div className="ctagrid">
            {videoPlatforms.map((p) => (
              <CTAButton key={p.id ?? p.name} item={p} fallbackLabel="VIDEO CTA" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="llmsection">
      <div className="wrap center">
        <div>
          <MetricPanel category={categoryname} />
        </div>

        <h2 className="title">{categoryname}</h2>

        <div className="ctagrid">
          {Array.from({ length: 32 }, (_, i) => i + 1).map((n) => (
            <button key={n} className="cta" type="button">
              <span className="ctalogo">AI</span>
              <span className="ctaname">
                {categoryname} CTA {n}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================
   IMAGE SECTION
   ========================= */
function Image() {
  return (
    <section className="imagesection">
      <div className="wrap center">
        <h2 className="title">IMAGE</h2>
      </div>

      <div className="image">
        <div className="imagein imagegrid">
          <div className="imageleft">
            <div className="box imagebox">IMAGE BOX</div>

            <div className="ctalayout">
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 1</span>
              </button>
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 2</span>
              </button>
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 3</span>
              </button>
            </div>
          </div>

          <div className="imageright">
            <div className="ctalayout">
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 4</span>
              </button>
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 5</span>
              </button>
              <button className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">IMAGE CTA 6</span>
              </button>
            </div>

            <div className="box imagebox imageboxbottom">IMAGE BOX</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   VIDEO SECTION
   ========================= */
function Video() {
  const videoPlatforms = useMemo(() => getVideoPlatforms(), []);
  const items = videoPlatforms.slice(0, 6);

  return (
    <section className="videosection">
      <div className="wrap center">
        <h2 className="title">VIDEO</h2>
        <div className="box videobox">VIDEO BOX</div>
      </div>

      <div className="band">
        <div className="bandin center">
          <div className="ctascroll" role="region" aria-label="VIDEO CTA">
            {items.map((p) => (
              <CTAButton key={p.id ?? p.name} item={p} fallbackLabel="VIDEO CTA" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   AUDIO SECTION
   ========================= */
function Audio() {
  return (
    <section className="audiosection">
      <div className="wrap center">
        <h2 className="title">AUDIO</h2>

{/* ===================박유진===================  */}
        <div className="audio">
          <div className="audiobox">
            <audio
              controls
              controlsList="nodownload noplaybackrate"
              className="audioplayer"
            >
              <source src="/sample.mp3" type="audio/mpeg" />
              브라우저가 오디오 태그를 지원하지 않습니다.
            </audio>

          </div>
        </div>
      </div>
{/* ===================박유진===================  */}

      <div className="band">
        <div className="bandin center">
          <div className="ctascroll" role="region" aria-label="AUDIO CTA">
            {Array.from({ length: 6 }, (_, i) => i + 1).map((n) => (
              <button key={n} className="cta" type="button">
                <span className="ctalogo">AI</span>
                <span className="ctaname">AUDIO CTA {n}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
   FOOTER
   ========================= */
function Footer() {
  return (
    <footer className="footer">
      <div className="footerin">
        <div className="wrap footerrow">
          <div className="footerleft">
            <div className="footerlogo">LOGO</div>
          </div>

          <div className="footermenu">
            <span className="footertxt">ALL</span>
            <span className="footertxt">LLM</span>
            <span className="footertxt">IMAGE</span>
            <span className="footertxt">VIDEO</span>
            <span className="footertxt">AUDIO</span>
          </div>
          {/* ===================박유진===================  */}
          <div className="footerright">
            <div className="snslogo">
              <div className="snslogo">
                <span aria-label="YouTube">
                  <i className="bi bi-youtube"></i>
                </span>

                <span aria-label="Facebook">
                  <i className="bi bi-facebook"></i>
                </span>

                <span aria-label="X">
                  <i className="bi bi-twitter-x"></i>
                </span>

                <span aria-label="instagram">
                  <i className="bi bi-instagram"></i>
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>
      {/* ===================박유진===================  */}
      <div className="footercopy">
        <div className="wrap copy">@2025 All right reserved</div>
      </div>
    </footer>
  );
}

/* =========================
   APP
   ========================= */
export default function App() {
  const [menuselect, setmenuselect] = useState("ALL");

  // 로그인 모달/유저 상태 추가
  const [authOpen, setAuthOpen] = useState(false);
  const [user, setUser] = useState(null);

  function onmenuclick(categoryname) {
    setmenuselect(categoryname);
  }

  useLayoutEffect(() => {
    if (menuselect === "ALL") return;
    const el = document.getElementById("metric-anchor");
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [menuselect]);

  function openAuth() {
    setAuthOpen(true);
  }

  function logout() {
    window.localStorage.removeItem("access_token");
    window.sessionStorage.removeItem("access_token");
    setUser(null);
  }

  return (
    <div className="app">
      <Header user={user} onLoginClick={openAuth} onLogout={logout} />

      <main>
        <Main />
        <Menu menuselect={menuselect} onmenuclick={onmenuclick} />

        {menuselect === "ALL" ? (
          <>
            <Llm />
            <Image />
            <Video />
            <Audio />
          </>
        ) : (
          <Category categoryname={menuselect} />
        )}
      </main>

      <Footer />

      <AuthModal
        show={authOpen}
        onHide={() => setAuthOpen(false)}
        onAuthed={(u) => setUser(u)}
      />
    </div>
  );
}
