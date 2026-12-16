const dialog = document.querySelector("dialog");
const reference = document.querySelector("#reference");
const candidate = document.querySelector("#candidate");
const download = document.querySelector("#download");
const palette = document.querySelector("#palette");
const contrast = document.querySelector("#contrast");
const compareWith = document.querySelector("#compare-with");
const original = "assets/logos/originale.svg";
let gallery;
let proposals;
let current = 0;

function nameOf(proposal) {
  return proposal.querySelector("h2, h3").textContent;
}

const glicine = reference.querySelector("img").src;
compareWith.add(new Option("02 Glicine", glicine));
for (const group of document.querySelectorAll(".variants")) {
  const options = document.createElement("optgroup");
  options.label = group.id === "glicine" ? "Glicine" : "Ametista";
  group.querySelectorAll(".proposal").forEach((proposal) => {
    if (proposal.href !== glicine) options.append(new Option(nameOf(proposal), proposal.href));
  });
  compareWith.append(options);
}
compareWith.add(new Option("Essenziale", "assets/logos/essenziale.svg"));
compareWith.add(new Option("Originale", original));

function showLogo(panel, name, src) {
  panel.querySelector("h3").textContent = name;
  panel.querySelectorAll("img").forEach((img) => {
    img.src = src;
  });
}

function updateReference() {
  if (gallery.classList.contains("variants")) {
    showLogo(reference, compareWith.selectedOptions[0].text, compareWith.value);
  } else if (gallery === palette) {
    const other = proposals[current === 0 ? 1 : 0];
    showLogo(reference, nameOf(other), other.href);
  } else {
    showLogo(reference, "Originale", original);
  }
}

function showProposal(index) {
  current = (index + proposals.length) % proposals.length;
  const proposal = proposals[current];
  const name = nameOf(proposal);
  updateReference();
  showLogo(candidate, name, proposal.href);
  document.querySelector("#description").textContent = proposal.querySelector("p").textContent;
  download.href = proposal.href;
  if (gallery.classList.contains("variants")) {
    download.download = "hippos-" + gallery.id + "-" + proposal.getAttribute("href").split("/").pop();
  } else {
    download.download = (gallery === palette ? "hippos-essenziale-" : "hippos-") + name.toLowerCase() + ".svg";
  }
}

document.querySelectorAll(".gallery").forEach((group) => {
  group.addEventListener("click", (event) => {
    const proposal = event.target.closest(".proposal");
    if (!proposal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    gallery = group;
    proposals = [...gallery.querySelectorAll(".proposal")];
    compareWith.hidden = !gallery.classList.contains("variants");
    reference.querySelector("h3").hidden = !compareWith.hidden;
    document.querySelector("#comparison-title").textContent =
      compareWith.hidden ? "Confronto con l’originale" : "Confronta le varianti";
    contrast.setAttribute("aria-pressed", document.querySelector('[value="dark"]').checked);
    showProposal(proposals.indexOf(proposal));
    dialog.showModal();
  });
});

compareWith.addEventListener("change", updateReference);
contrast.addEventListener("click", () => {
  contrast.setAttribute("aria-pressed", contrast.getAttribute("aria-pressed") !== "true");
});
document.querySelector("#previous").addEventListener("click", () => showProposal(current - 1));
document.querySelector("#next").addEventListener("click", () => showProposal(current + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.target === compareWith) return;
  if (event.key === "ArrowLeft") showProposal(current - 1);
  if (event.key === "ArrowRight") showProposal(current + 1);
});
