const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$("#year").textContent = new Date().getFullYear();
const menu = $(".menu-toggle"), nav = $(".main-nav");
menu.addEventListener("click", () => { let open = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", String(open)); });
$$(".main-nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }));
const io = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

const form = $("#inquiry-form"), hold = $("#hold-submit"), fill = $(".hold-progress"), label = $(".hold-label"), result = $(".hold-result");
let start = 0, raf = 0, done = false, holding = false, emailTab = null;
function progress() { if (!holding) return; const p = Math.min(100, (performance.now() - start) / 1300 * 100); fill.style.width = p + "%"; if (p >= 100) { holding = false; done = true; label.textContent = "Brief prepared"; const data = new FormData(form); const name = data.get("name"), email = data.get("email"), project = data.get("project"), message = data.get("message") || "No extra details provided."; const subject = encodeURIComponent("Project enquiry — " + project); const body = encodeURIComponent("Hello WEBSHYEN,\n\nMy name: " + name + "\nMy email: " + email + "\nProject: " + project + "\n\nProject details:\n" + message + "\n\nSent from the WEBSHYEN website."); result.textContent = "Opening your email app with the enquiry details…";const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=webshyen@gmail.com&su=" + subject + "&body=" + body;

result.textContent = "Opening Gmail...";

window.location.href = gmailUrl;
 return; } raf = requestAnimationFrame(progress); }
function begin(e) {
    if (done || holding || !form.reportValidity()) return;

    e.preventDefault();



    holding = true;
    start = performance.now();
    label.textContent = "Keep holding to send…";
    raf = requestAnimationFrame(progress);
}
function cancel() {
    if (done || !holding) return;

    holding = false;
    cancelAnimationFrame(raf);
    fill.style.width = "0%";
    label.textContent = "Press and hold to send your brief";

   
}
hold.addEventListener("pointerdown", begin);["pointerup", "pointerleave", "pointercancel"].forEach(evt => hold.addEventListener(evt, cancel));
hold.addEventListener("keydown", e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) begin(e); }); hold.addEventListener("keyup", e => { if (e.key === " " || e.key === "Enter") cancel(); });
const hero = $(".hero-visual"); if (matchMedia("(pointer:fine)").matches) { hero.addEventListener("mousemove", e => { let r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $(".hero-image").style.transform = `scale(1.015) translate(${x * 5}px,${y * 5}px)`; }); hero.addEventListener("mouseleave", () => $(".hero-image").style.transform = ""); }
