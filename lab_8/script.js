const sourceText = document.getElementById("source-text");
const resultText = document.getElementById("result-text");
const convertButton = document.getElementById("go");

convertButton.addEventListener("click", () => {
  const fragment = document.createDocumentFragment();

  Array.from(sourceText.value).forEach((character, index) => {
    const isUppercaseLetter = character >= "A" && character <= "Z";
    const isLowercaseLetter = character >= "a" && character <= "z";

    if (isUppercaseLetter || isLowercaseLetter) {
      const image = document.createElement("img");
      const imageName = isUppercaseLetter
        ? character
        : `small_${character}`;

      image.src = `./images/${imageName}.png`;
      image.alt = character;
      image.style.setProperty("--anim-delay", `${index * 50}ms`);
      image.style.setProperty(
        "--shift",
        index % 2 === 0 ? "-15px" : "15px",
      );
      fragment.appendChild(image);
      return;
    }

    const span = document.createElement("span");
    span.textContent = character;
    span.style.setProperty("--anim-delay", `${index * 50}ms`);
    fragment.appendChild(span);
  });

  resultText.replaceChildren(fragment);
});