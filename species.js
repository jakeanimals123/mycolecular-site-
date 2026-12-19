/*
  SPECIES POPUPS
  - Each entry below is one mushroom. The key (e.g. "lions-mane") matches data-sp="..." on the list in index.html.
  - Edit the text freely. Keep it factual: no claims that a mushroom treats, cures or prevents a disease.
*/
const SPECIES = {
  "lions-mane": {
    name: "Lion's Mane",
    latin: "Hericium erinaceus",
    overview: "A white, shaggy mushroom that grows on hardwood trees, mostly oak and beech, across North America, Europe and Asia. It has no cap: the fruiting body is a mass of hanging spines. Commercial supply is cultivated on hardwood sawdust or grain.",
    traditional: "Eaten as a culinary mushroom in China and Japan, where it is called hóu tóu gū and yamabushitake. Used in traditional Chinese practice as a general tonic and for digestion.",
    compounds: [
      ["Hericenones", "found in the fruiting body"],
      ["Erinacines", "found in the mycelium"],
      ["Beta-glucans", "polysaccharides, the usual spec on extracts"]
    ],
  },
  "reishi": {
    name: "Reishi",
    latin: "Ganoderma lucidum / G. lingzhi",
    overview: "A hard, woody shelf mushroom with a glossy red-brown cap that grows on hardwood logs and stumps. Too tough to eat whole, so it is sold as powder, extract or tea. Most commercial supply is cultivated in China on logs or sawdust.",
    traditional: "Known as lingzhi in China and reishi in Japan, with a recorded history of over 2,000 years. Listed in the Shennong Bencao Jing, an early Chinese materia medica, and used as a tea or decoction.",
    compounds: [
      ["Triterpenes (ganoderic acids)", "give reishi its bitter taste"],
      ["Beta-glucans", "polysaccharides"],
      ["Sterols", "including ergosterol"]
    ],
  },
  "chaga": {
    name: "Chaga",
    latin: "Inonotus obliquus",
    overview: "A black, charcoal-like growth (a sclerotium, not a true fruiting body) found mainly on birch trees in cold northern forests of Russia, Scandinavia, Canada and the northern US. Most supply is wild harvested, which affects price and consistency.",
    traditional: "Brewed as a tea in Russia, Siberia and northern Europe for centuries, and used in folk practice across those regions.",
    compounds: [
      ["Betulin and betulinic acid", "taken up from the birch host"],
      ["Polyphenols and melanin", "give chaga its dark colour"],
      ["Beta-glucans", "polysaccharides"]
    ],
  },
  "cordyceps": {
    name: "Cordyceps",
    latin: "Cordyceps militaris / Ophiocordyceps sinensis",
    overview: "A group of fungi that grow on insects. Wild Ophiocordyceps sinensis from the Tibetan Plateau is rare and very expensive, so supplements use either cultivated Cordyceps militaris (grown on grain or rice) or CS-4, a fermented mycelium strain. Buyers should ask which one they are getting.",
    traditional: "Ophiocordyceps sinensis has been used in Tibetan and Chinese practice since at least the 15th century, traditionally as a tonic for energy and stamina.",
    compounds: [
      ["Cordycepin", "mainly in C. militaris"],
      ["Adenosine", "nucleoside, often specified on extracts"],
      ["Beta-glucans", "polysaccharides"]
    ],
  },
  "turkey-tail": {
    name: "Turkey Tail",
    latin: "Trametes versicolor",
    overview: "One of the most common mushrooms in the world, growing in thin, banded fans on dead hardwood. Named for its brown, tan and grey stripes. Tough and leathery, so used as powder, extract or tea rather than food.",
    traditional: "Used as a tea in traditional Chinese practice, where it is called yun zhi. In Japan, an extract from it (PSK) has been studied extensively since the 1970s.",
    compounds: [
      ["PSK (polysaccharide-K)", "protein-bound polysaccharide"],
      ["PSP (polysaccharopeptide)", "protein-bound polysaccharide"],
      ["Beta-glucans", "polysaccharides"]
    ],
  },
  "shiitake": {
    name: "Shiitake",
    latin: "Lentinula edodes",
    overview: "A brown-capped culinary mushroom native to East Asia and one of the most cultivated mushrooms in the world. Grown on hardwood logs or sawdust blocks. Widely available, which keeps bulk pricing low.",
    traditional: "Cultivated in China and Japan for centuries. Mainly a food, also used in traditional Chinese practice as a general tonic.",
    compounds: [
      ["Lentinan", "a beta-glucan specific to shiitake"],
      ["Eritadenine", "an amino acid derivative"],
      ["Ergothioneine", "an amino acid found in many mushrooms"]
    ],
  },
  "maitake": {
    name: "Maitake",
    latin: "Grifola frondosa",
    overview: "A large cluster of grey-brown, overlapping fronds that grows at the base of oak trees in North America, Europe and Asia. Called hen of the woods in the US. Eaten as food and cultivated commercially in Japan, China and the US.",
    traditional: "Prized as a food in Japan, where the name means dancing mushroom. Used in traditional Japanese and Chinese practice as a tonic.",
    compounds: [
      ["D-fraction and MD-fraction", "beta-glucan extracts specific to maitake"],
      ["Beta-glucans", "polysaccharides"],
      ["Ergothioneine", "an amino acid found in many mushrooms"]
    ],
  },
  "tremella": {
    name: "Tremella",
    latin: "Tremella fuciformis",
    overview: "A translucent white jelly fungus, also called snow fungus or silver ear. Grows on dead hardwood branches in tropical and subtropical regions and is cultivated mainly in China. Mostly used in food, beverages and skin care rather than capsules.",
    traditional: "Used in Chinese cooking and traditional practice for centuries, often in sweet soups. Historically associated with beauty and skin.",
    compounds: [
      ["Tremella polysaccharides", "water-holding polysaccharides used in skin care"],
      ["Glucuronoxylomannan", "the main structural polysaccharide"]
    ],
  },
  "agaricus": {
    name: "Agaricus (ABM)",
    latin: "Agaricus blazei / A. subrufescens",
    overview: "A white button-type mushroom with an almond smell, sold as ABM (Agaricus blazei Murrill) or almond mushroom. First collected in Brazil and now cultivated mainly in Brazil, China and Japan. The correct scientific name is debated, so it is also listed as A. subrufescens or A. brasiliensis.",
    traditional: "Eaten locally in Brazil. Became popular in Japan from the 1960s onward, where it is called himematsutake, mostly as a food and tea.",
    compounds: [
      ["Beta-glucans", "polysaccharides, the usual spec on extracts"],
      ["Ergosterol", "a sterol found in mushrooms"],
      ["Agaritine", "a compound naturally present in Agaricus mushrooms"]
    ],
  },
  "oyster": {
    name: "Oyster",
    latin: "Pleurotus ostreatus",
    overview: "A fan-shaped culinary mushroom that grows in shelves on dead hardwood in temperate forests worldwide. One of the easiest and cheapest mushrooms to cultivate, grown on straw, sawdust or coffee grounds.",
    traditional: "A common food mushroom in Europe and Asia. Cultivated commercially since the early 20th century.",
    compounds: [
      ["Beta-glucans", "polysaccharides, including pleuran"],
      ["Ergothioneine", "an amino acid found in many mushrooms"],
      ["Lovastatin", "found naturally in small amounts"]
    ],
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
        '<h3>Overview</h3><p>' + esc(sp.overview) + '</p>' +
        '<h3>Traditional use</h3><p>' + esc(sp.traditional) + '</p>' +
        '<h3>Key compounds</h3><ul class="sp-compounds">' +
          sp.compounds.map(c => '<li><strong>' + esc(c[0]) + '</strong> <span>' + esc(c[1]) + '</span></li>').join('') +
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
