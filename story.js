// The link to the other language works without this file. Here it also gets the
// id of the place the reader is at, so that they land on the same place.
(() => {
  const link = document.getElementById("switch");
  const base = link.getAttribute("href");
  const places = [...document.querySelectorAll("[data-place]")];
  const bar = document.querySelector(".bar");

  function update() {
    // A place reached by its link stands 16 px under the bar; allow for rounding.
    const line = bar.offsetHeight + 24;
    const above = (y) => places.filter((p) => p.getBoundingClientRect().top <= y);
    let here = above(line).pop();
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) {
      // At the end of the page the last sections cannot reach the bar. The one the
      // reader asked for counts, or else the last one on the screen.
      const seen = above(innerHeight - 40);
      const asked = document.getElementById(decodeURIComponent(location.hash.slice(1)))?.closest("[data-place]");
      const inView = asked && seen.includes(asked) && asked.getBoundingClientRect().bottom > line;
      here = inView ? asked : seen.pop();
    }
    link.setAttribute("href", here ? `${base}#${here.id}` : base);
  }

  let waiting = false;
  function soon() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => { waiting = false; update(); });
  }

  addEventListener("scroll", soon, { passive: true });
  addEventListener("resize", soon);
  addEventListener("hashchange", soon);
  link.addEventListener("click", update);
  update();
})();
