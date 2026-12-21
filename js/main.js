// One animation player and one interaction store serve the complete page.
const animationPlayers = new WeakMap();

window.Webflow.define("lottie", () => ({
  createInstance(element) {
    if (animationPlayers.has(element)) return animationPlayers.get(element);
    const animation = window.lottie.loadAnimation({
      container: element,
      renderer: element.dataset.renderer || "svg",
      loop: element.dataset.loop === "1",
      autoplay: element.dataset.autoplay === "1",
      path: element.dataset.src,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
    });
    const instance = {
      get frames() {
        return animation.totalFrames;
      },
      stop() {
        animation.stop();
      },
      setSubframe(value) {
        animation.setSubframe(value);
      },
      goToFrame(frame) {
        animation.goToAndStop(frame, true);
      },
    };
    animationPlayers.set(element, instance);
    return instance;
  },
}));

document
  .querySelectorAll('[data-animation-type="lottie"]')
  .forEach((element) => {
    window.Webflow.require("lottie").createInstance(element);
  });

window.Webflow.require("ix2").init(window.siteInteractions);
/* Keep the mobile banner collage aligned while revealing its tiles on entry. */
document.addEventListener("DOMContentLoaded", function () {
  var mobileHero = document.querySelector(".site-architecture .arch-home-hero");
  if (!mobileHero || !window.matchMedia("(max-width: 479px)").matches) return;
  var mobileHeroFrame = mobileHero.querySelector(".arch-hero-content") || mobileHero;

  var revealMobileHero = function () {
    mobileHero.classList.add("hirola-mobile-animate");
  };

  if (!("IntersectionObserver" in window)) {
    revealMobileHero();
    return;
  }

  var mobileHeroObserver = new IntersectionObserver(
    function (entries, observer) {
      if (!entries[0].isIntersecting) return;
      revealMobileHero();
      observer.disconnect();
    },
    { threshold: 0.55 },
  );
  mobileHeroObserver.observe(mobileHeroFrame);
});
