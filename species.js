/*
  SPECIES POPUPS
  - Each entry below is one mushroom. The key (e.g. "lions-mane") matches data-sp="..." on the list in index.html.
  - Edit the text freely. Keep it factual: no claims that a mushroom treats, cures or prevents a disease.
  - "uses" are products a business could make with the powder, not health benefits.
*/
const SPECIES = {
  "lions-mane": {
    name: "Lion's Mane",
    latin: "Hericium erinaceus",
    compounds: [
      ["Hericenones", "found in the fruiting body"],
      ["Erinacines", "found in the mycelium"],
      ["Beta-glucans", "polysaccharides, the usual spec on extracts"]
    ],
    uses: [
      "Mushroom coffee and latte blends",
      "Capsules and tablets",
      "Drink mixes and smoothie powders",
      "Protein powders and snack bars"
    ]
  },
  "reishi": {
    name: "Reishi",
    latin: "Ganoderma lucidum / G. lingzhi",
    compounds: [
      ["Triterpenes (ganoderic acids)", "give reishi its bitter taste"],
      ["Beta-glucans", "polysaccharides"],
      ["Sterols", "including ergosterol"]
    ],
    uses: [
      "Capsules and tablets",
      "Hot cocoa and dark chocolate, which suit its bitter taste",
      "Tea blends",
      "Multi-mushroom blends"
    ]
  },
  "chaga": {
    name: "Chaga",
    latin: "Inonotus obliquus",
    compounds: [
      ["Betulin and betulinic acid", "taken up from the birch host"],
      ["Polyphenols and melanin", "give chaga its dark colour"],
      ["Beta-glucans", "polysaccharides"]
    ],
    uses: [
      "Tea blends",
      "Mushroom coffee and coffee alternatives",
      "Hot cocoa and chai mixes",
      "Capsules and tablets"
    ]
  },
  "cordyceps": {
    name: "Cordyceps",
    latin: "Cordyceps militaris / Ophiocordyceps sinensis",
    compounds: [
      ["Cordycepin", "mainly in C. militaris"],
      ["Adenosine", "nucleoside, often specified on extracts"],
      ["Beta-glucans", "polysaccharides"]
    ],
    uses: [
      "Sports drink mixes and stick packs",
      "Mushroom coffee blends",
      "Protein and smoothie powders",
      "Capsules and tablets"
    ]
  },
  "turkey-tail": {
    name: "Turkey Tail",
    latin: "Trametes versicolor",
    compounds: [
      ["PSK (polysaccharide-K)", "protein-bound polysaccharide"],
      ["PSP (polysaccharopeptide)", "protein-bound polysaccharide"],
      ["Beta-glucans", "polysaccharides"]
    ],
    uses: [
      "Capsules and tablets",
      "Tea blends",
      "Multi-mushroom blends",
      "Smoothie powders"
    ]
  },
  "shiitake": {
    name: "Shiitake",
    latin: "Lentinula edodes",
    compounds: [
      ["Lentinan", "a beta-glucan specific to shiitake"],
      ["Eritadenine", "an amino acid derivative"],
      ["Ergothioneine", "an amino acid found in many mushrooms"]
    ],
    uses: [
      "Soup, broth and ramen bases",
      "Seasoning blends and savory rubs",
      "Sauces and gravies",
      "Capsules and multi-mushroom blends"
    ]
  },
  "maitake": {
    name: "Maitake",
    latin: "Grifola frondosa",
    compounds: [
      ["D-fraction and MD-fraction", "beta-glucan extracts specific to maitake"],
      ["Beta-glucans", "polysaccharides"],
      ["Ergothioneine", "an amino acid found in many mushrooms"]
    ],
    uses: [
      "Soup and broth bases",
      "Seasoning blends",
      "Capsules and tablets",
      "Multi-mushroom blends"
    ]
  },
  "tremella": {
    name: "Tremella",
    latin: "Tremella fuciformis",
    compounds: [
      ["Tremella polysaccharides", "water-holding polysaccharides used in skin care"],
      ["Glucuronoxylomannan", "the main structural polysaccharide"]
    ],
    uses: [
      "Serums, creams and face masks",
      "Drink mixes and ready-to-drink beverages",
      "Smoothie and beauty powders",
      "Thickener for drinks and desserts"
    ]
  },
  "agaricus": {
    name: "Agaricus (ABM)",
    latin: "Agaricus blazei / A. subrufescens",
    compounds: [
      ["Beta-glucans", "polysaccharides, the usual spec on extracts"],
      ["Ergosterol", "a sterol found in mushrooms"],
      ["Agaritine", "a compound naturally present in Agaricus mushrooms"]
    ],
    uses: [
      "Capsules and tablets",
      "Tea blends",
      "Multi-mushroom blends",
      "Soup and broth bases"
    ]
  },
  "oyster": {
    name: "Oyster",
    latin: "Pleurotus ostreatus",
    compounds: [
      ["Beta-glucans", "polysaccharides, including pleuran"],
      ["Ergothioneine", "an amino acid found in many mushrooms"],
      ["Lovastatin", "found naturally in small amounts"]
    ],
    uses: [
      "Seasoning blends",
      "Soup, broth and sauce bases",
      "Plant-based meat products",
      "Savory snacks and crackers"
    ]
  }
};

{
  const dlg = document.getElementById('sp-dialog');
  const body = dlg.querySelector('.sp-body');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function open(key) {
    const sp = SPECIES[key];
    if (!sp) return;
    body.innerHTML =
      '<div class="sp-text">' +
        '<h2 id="sp-title">' + esc(sp.name) + '</h2>' +
        '<p class="sp-latin">' + esc(sp.latin) + '</p>' +
        '<h3>Key compounds</h3><ul class="sp-list">' +
          sp.compounds.map(c => '<li><strong>' + esc(c[0]) + '</strong> <span>' + esc(c[1]) + '</span></li>').join('') +
        '</ul>' +
        '<h3>Suggested use cases</h3><ul class="sp-list">' +
          sp.uses.map(u => '<li>' + esc(u) + '</li>').join('') +
        '</ul>' +
        '<a class="btn sp-price" href="#contact">Request pricing</a>' +
        '<p class="sp-note">These statements have not been evaluated by the Food and Drug Administration. Products are not intended to diagnose, treat, cure or prevent any disease.</p>' +
      '</div>';
    body.querySelector('.sp-price').addEventListener('click', () => {
      const msg = document.getElementById('f-msg');
      if (msg && !msg.value.trim()) msg.value = 'Pricing request: ' + sp.name + ' (' + sp.latin + ')\n';
      dlg.close();
    });
    dlg.showModal();
    dlg.scrollTop = 0;
  }

  document.querySelectorAll('[data-sp]').forEach(b => b.addEventListener('click', () => open(b.dataset.sp)));
  dlg.querySelector('.sp-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
}
