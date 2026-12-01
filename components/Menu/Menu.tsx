"use client";

import { AnimatePresence, m } from "framer-motion";
import "./Menu.scss";

import { scrollToAnchor } from "../../lib/scroll";
import { useState, useRef, useEffect } from "react";
import Sources from "../Sources/Sources";
import Credits from "../Credits/Credits";
import About from "../About/About";
import { useDecodeText } from "../../hooks/useDecodeText";
import { useModalOverlay } from "../../hooks/useModalOverlay";
import type { MenuContent } from "../../types/content";

interface MenuProps {
  menuContent: MenuContent;
}

export default function Menu({ menuContent }: MenuProps) {
  const { links, agency, creditsHtml, sources, about } = menuContent;
  const list = links;
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const [isTopLinkHover, setIsTopLinkHover] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [activeModal, setActiveModal] = useState("close");
  const topItemActive = isOpenMenu;
  const topItemsRef = useRef<HTMLButtonElement[]>([]);

  useModalOverlay(isOpenMenu || activeModal !== "close");

  // While the menu is open the page is locked (body position: fixed), so the
  // jump has to wait until useModalOverlay has unlocked it and restored the
  // old scroll position. This effect is declared after useModalOverlay, so it
  // runs after it in the same commit.
  const pendingAnchorRef = useRef<string | null>(null);
  useEffect(() => {
    if (isOpenMenu || !pendingAnchorRef.current) return;
    const target = pendingAnchorRef.current;
    pendingAnchorRef.current = null;
    scrollToAnchor(target);
  }, [isOpenMenu]);

  const handleMenuItemClick = (action: string) => {
    if (action !== "close") {
      setActiveModal(action);
    } else {
      setActiveModal("close");
    }
  };
  const toggleMenu = () => {
    const newIsOpenMenu = !isOpenMenu;
    setIsOpenMenu(newIsOpenMenu);
    if (!newIsOpenMenu) {
      setIsMounted(true);
    }
  };

  const moveToItem = (e: React.MouseEvent, el: string) => {
    e.preventDefault();
    pendingAnchorRef.current = el;
    setIsOpenMenu(false);
  };


  // const moveToItem = (e: React.MouseEvent, el : string) => {
  //   e.preventDefault();
  //
  //   // gsap.to(window, {duration: 0, scrollTo: {y: el}});
  //
  //   // Disable all ScrollTriggers snapping during scroll
  //   const triggers = ScrollTrigger.getAll();
  //   triggers.forEach(st => {
  //     if (st.vars.snap) {
  //       st.disable(false);
  //     }
  //   });
  //
  //   gsap.to(window, {
  //     duration: 0,
  //     scrollTo: {y: el, autoKill: true},
  //     ease: "power2.inOut",
  //     onComplete: () => {
  //       // Re-enable ScrollTriggers
  //       triggers.forEach(st => {
  //         if (st.vars.snap) {
  //           st.enable(false);
  //         }
  //       });
  //       ScrollTrigger.refresh();
  //     }
  //   });
  // }

  const options = {
    iterations: 8,
    speed: 0.1,
    stagger: 0.02,
    blured: 5,
    changeDelay: 3,
    opacity: 0,
  };
  useDecodeText(topItemsRef, topItemActive, options);

  return (
    <div className="menu-container">
      <button
        className={`menu-button
    ${isOpenMenu ? "menu-button--open" : ""}
    ${isMounted && !isOpenMenu ? "menu-button--close" : ""}`}
        onClick={toggleMenu}
        aria-label="menu button"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="56" height="76" viewBox="0 0 56 76" fill="none">
          <path className="starPulse" d="M10.8452 35.259C23.7792 41.7409 24.3213 43.3142 17.9872 61.1063C17.9592 61.1832 18.0956 61.2391 18.1306 61.1657C26.0316 44.0134 27.5216 43.2652 41.3055 47.6599C41.3964 47.6879 41.4384 47.583 41.3544 47.541C28.4204 41.0591 27.8783 39.4858 34.2124 21.6938C34.2404 21.6168 34.104 21.5609 34.069 21.6343C26.168 38.7866 24.678 39.5348 10.8941 35.1436C10.8032 35.1156 10.7612 35.2205 10.8452 35.2624V35.259Z" fill="url(#paint0_linear_1544_10384)"/>
          <path className="starPulse" d="M6.6174 9.76576C11.4362 12.1245 11.6367 12.6973 9.27832 19.1652C9.26738 19.1937 9.31841 19.215 9.33299 19.1866C12.2782 12.9499 12.8323 12.676 17.9646 14.2734C17.9974 14.284 18.0156 14.2449 17.9828 14.2307C13.164 11.8755 12.9599 11.3027 15.3219 4.83479C15.3328 4.80632 15.2818 4.78498 15.2672 4.81344C12.322 11.0501 11.7679 11.324 6.63563 9.72663C6.60282 9.71596 6.58459 9.75509 6.6174 9.76932V9.76576Z" fill="url(#paint1_linear_1544_10384)"/>
          <path className="starPulse" d="M28.7163 65.5261C32.243 67.2953 32.3907 67.723 30.6643 72.5755C30.6566 72.595 30.6955 72.6105 30.7032 72.5911C32.8573 67.9135 33.2656 67.7074 37.0216 68.905C37.045 68.9128 37.0566 68.8856 37.0333 68.8739C33.5067 67.1047 33.3589 66.677 35.0853 61.8245C35.0931 61.805 35.0542 61.7895 35.0464 61.8089C32.8923 66.4865 32.484 66.6926 28.728 65.495C28.7047 65.4872 28.693 65.5144 28.7163 65.5261Z" fill="url(#paint2_linear_1544_10384)"/>
          <path className="starPulse" d="M47.4082 36.8893C49.9557 38.1663 50.0624 38.4766 48.8145 41.9811C48.808 41.9972 48.8371 42.0069 48.8436 41.994C50.3986 38.6156 50.6928 38.4669 53.4084 39.3333C53.4246 39.3398 53.4343 39.3172 53.4181 39.3107C50.8706 38.0337 50.7639 37.7234 52.0118 34.2189C52.0183 34.2028 51.9892 34.1931 51.9827 34.206C50.4277 37.5844 50.1335 37.7331 47.4179 36.8667C47.4017 36.8602 47.392 36.8828 47.4082 36.8893Z" fill="url(#paint3_linear_1544_10384)"/>
          <defs>
            <linearGradient id="paint0_linear_1544_10384" x1="26.0998" y1="21.6" x2="26.0998" y2="68.4703" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F40FF"/>
              <stop offset="1" stopColor="#000745"/>
            </linearGradient>
            <linearGradient id="paint1_linear_1544_10384" x1="12.3001" y1="4.8" x2="12.3001" y2="21.8438" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F40FF"/>
              <stop offset="1" stopColor="#000745"/>
            </linearGradient>
            <linearGradient id="paint2_linear_1544_10384" x1="32.8748" y1="61.8" x2="32.8748" y2="74.5828" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F40FF"/>
              <stop offset="1" stopColor="#000745"/>
            </linearGradient>
            <linearGradient id="paint3_linear_1544_10384" x1="50.4132" y1="34.2" x2="50.4132" y2="43.432" gradientUnits="userSpaceOnUse">
              <stop stopColor="#4F40FF"/>
              <stop offset="1" stopColor="#000745"/>
            </linearGradient>
          </defs>
        </svg>
        <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40" fill="none">
          <path d="M20.5097 20.839L12.378 28.9707L11.3173 27.91L19.449 19.7783L11.3173 11.6466L12.378 10.5859L20.5097 18.7177L28.2879 10.9395L29.3485 12.0001L21.5704 19.7783L29.3485 27.5565L28.2879 28.6172L20.5097 20.839Z" fill="url(#paint0_linear_1544_10233)"/>
          <defs>
            <linearGradient id="paint0_linear_1544_10233" x1="28.6414" y1="28.2636" x2="8.55518" y2="8.17735" gradientUnits="userSpaceOnUse">
              <stop stopColor="#000D84"/>
              <stop offset="1" stopColor="#4F40FF"/>
            </linearGradient>
          </defs>
        </svg>
      </button>
      <div
        className={`main-menu-overlay
    ${isOpenMenu ? "main-menu-overlay--open" : ""}
    ${isMounted && !isOpenMenu ? "main-menu-overlay--close" : ""}`}
      />
      <AnimatePresence>
        {isOpenMenu && (
          <>
            <m.div
              key="overlay"
              initial={{
                width: "6.4rem",
                height: "6.4rem",
                borderRadius: "64rem",
                opacity: 1,
                left: "4rem",
                bottom: "0%",
                y: "-4rem",
              }}
              animate={{
                y: "50%",
                x: "-4rem",
                left: "0",
                width: "100%",
                height: "100%",
                borderRadius: "0",
                bottom: "50%",
                transition: {
                  duration: 1.5,
                  ease: "easeInOut",
                },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.5 },
              }}
            ></m.div>
            <m.div
              key="menu"
              className="main-menu"
              initial={{
                x: 0,
                y: "30%",
                opacity: 0,
              }}
              animate={{
                x: 0,
                y: 0,
                opacity: 1,
                transition: {
                  duration: 0.5,
                  ease: "easeOut",
                  delay: 1.5,
                },
              }}
              exit={{
                x: 0,
                y: "50%",
                opacity: 0,
                transition: {
                  duration: 0.5,
                  ease: "easeOut",
                },
              }}
            >
              <div className="ia-container">
                <div className="main-menu__in text-center">
                  <svg xmlns="http://www.w3.org/2000/svg" width="56" height="76" viewBox="0 0 56 76" fill="none">
                    <path className="starPulse" d="M10.8452 35.259C23.7792 41.7409 24.3213 43.3142 17.9872 61.1063C17.9592 61.1832 18.0956 61.2391 18.1306 61.1657C26.0316 44.0134 27.5216 43.2652 41.3055 47.6599C41.3964 47.6879 41.4384 47.583 41.3544 47.541C28.4204 41.0591 27.8783 39.4858 34.2124 21.6938C34.2404 21.6168 34.104 21.5609 34.069 21.6343C26.168 38.7866 24.678 39.5348 10.8941 35.1436C10.8032 35.1156 10.7612 35.2205 10.8452 35.2624V35.259Z" fill="url(#paint0_linear_1544_10384)"/>
                    <path className="starPulse" d="M6.6174 9.76576C11.4362 12.1245 11.6367 12.6973 9.27832 19.1652C9.26738 19.1937 9.31841 19.215 9.33299 19.1866C12.2782 12.9499 12.8323 12.676 17.9646 14.2734C17.9974 14.284 18.0156 14.2449 17.9828 14.2307C13.164 11.8755 12.9599 11.3027 15.3219 4.83479C15.3328 4.80632 15.2818 4.78498 15.2672 4.81344C12.322 11.0501 11.7679 11.324 6.63563 9.72663C6.60282 9.71596 6.58459 9.75509 6.6174 9.76932V9.76576Z" fill="url(#paint1_linear_1544_10384)"/>
                    <path className="starPulse" d="M28.7163 65.5261C32.243 67.2953 32.3907 67.723 30.6643 72.5755C30.6566 72.595 30.6955 72.6105 30.7032 72.5911C32.8573 67.9135 33.2656 67.7074 37.0216 68.905C37.045 68.9128 37.0566 68.8856 37.0333 68.8739C33.5067 67.1047 33.3589 66.677 35.0853 61.8245C35.0931 61.805 35.0542 61.7895 35.0464 61.8089C32.8923 66.4865 32.484 66.6926 28.728 65.495C28.7047 65.4872 28.693 65.5144 28.7163 65.5261Z" fill="url(#paint2_linear_1544_10384)"/>
                    <path className="starPulse" d="M47.4082 36.8893C49.9557 38.1663 50.0624 38.4766 48.8145 41.9811C48.808 41.9972 48.8371 42.0069 48.8436 41.994C50.3986 38.6156 50.6928 38.4669 53.4084 39.3333C53.4246 39.3398 53.4343 39.3172 53.4181 39.3107C50.8706 38.0337 50.7639 37.7234 52.0118 34.2189C52.0183 34.2028 51.9892 34.1931 51.9827 34.206C50.4277 37.5844 50.1335 37.7331 47.4179 36.8667C47.4017 36.8602 47.392 36.8828 47.4082 36.8893Z" fill="url(#paint3_linear_1544_10384)"/>
                    <defs>
                      <linearGradient id="paint0_linear_1544_10384" x1="26.0998" y1="21.6" x2="26.0998" y2="68.4703" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4F40FF"/>
                        <stop offset="1" stopColor="#000745"/>
                      </linearGradient>
                      <linearGradient id="paint1_linear_1544_10384" x1="12.3001" y1="4.8" x2="12.3001" y2="21.8438" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4F40FF"/>
                        <stop offset="1" stopColor="#000745"/>
                      </linearGradient>
                      <linearGradient id="paint2_linear_1544_10384" x1="32.8748" y1="61.8" x2="32.8748" y2="74.5828" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4F40FF"/>
                        <stop offset="1" stopColor="#000745"/>
                      </linearGradient>
                      <linearGradient id="paint3_linear_1544_10384" x1="50.4132" y1="34.2" x2="50.4132" y2="43.432" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4F40FF"/>
                        <stop offset="1" stopColor="#000745"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  {list?.[0] && (list[0].large.length > 0 || list[0].small.length > 0) && (
                    <div>
                      {list[0].large.length > 0 && (
                        <ul className={`main-menu__top ${isTopLinkHover ? "main-menu__top--hover" : ""}`}>
                          {list[0].large.map((item, i) => (
                            <li className="h5" key={`large-item-${i}`}>
                              <button
                                  data-id={item.action}

                                ref={(el) => {
                                  if (el) topItemsRef.current[i] = el;
                                }}
                                onClick={(e) => moveToItem(e, "#" + item.action)}
                                onMouseEnter={() => setIsTopLinkHover(true)}
                                onMouseLeave={() => setIsTopLinkHover(false)}
                              >
                                {item.title}
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                      {list[0].small.length > 0 && (
                        <m.div
                          initial={{ opacity: 0, y: 30 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: 1.9 }}
                          exit={{ opacity: 0 }}
                        >
                          <ul className="main-menu__bottom">
                            {list[0].small.map((item, i) => (
                              <li className="p1 mb-0" key={`small-item-${i}`}>
                                <button onClick={() => handleMenuItemClick(item.action)}>
                                  {item.title}
                                </button>
                              </li>
                            ))}
                          </ul>
                        </m.div>
                      )}
                    </div>
                  )}

                  {(agency.footerText || (agency.agencyLogo && agency.agencyUrl)) && (
                  <m.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 1.9 }}
                    exit={{ opacity: 0 }}
                    className="main-menu__side p1 mb-0"
                  >
                    {agency.footerText}
                    {agency.footerText && agency.agencyLogo && agency.agencyUrl ? " " : null}
                    {agency.agencyLogo && agency.agencyUrl && (
                      <a href={agency.agencyUrl} target="_blank" rel="noreferrer">
                        <img
                          src={agency.agencyLogo}
                          alt={agency.agencyLogoAlt ?? ""}
                        />
                      </a>
                    )}
                  </m.div>
                  )}
                </div>
              </div>
            </m.div>
          </>
        )}
        <Sources
          key="sources-modal"
          content={sources}
          isOpen={activeModal === "openSources"}
          handleMenuItemClick={handleMenuItemClick}
        />
        <Credits
          key="credits-modal"
          text={creditsHtml}
          agency={agency}
          isOpen={activeModal === "openCredits"}
          handleMenuItemClick={handleMenuItemClick}
        />
        <About
          key="about-modal"
          content={about}
          isOpen={activeModal === "openAbout"}
          handleMenuItemClick={handleMenuItemClick}
        />
      </AnimatePresence>
    </div>
  );
}
