async function loadComponent(id, file) {
  const el = document.getElementById(id);
  if (!el) return;
  try {
    const res = await fetch(`components/${file}`);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    el.innerHTML = await res.text();
  } catch (err) {
    console.error(`Failed to load ${file}:`, err);
    el.innerHTML = `<div style="padding:20px;color:red">Error loading ${file}</div>`;
  }
}

(async function bootstrap() {
  await Promise.all([
    loadComponent("header", "header.html"),
    loadComponent("hero", "hero.html"),
    loadComponent("main", "main.html"),
  ]);
})();
