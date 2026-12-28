// Splits a heading into letters so each can rise into place in turn.
// Give the parent an aria-label: the letters are hidden from screen readers.
function RisingWords({ text }) {
  let letter = 0;

  return text.split(" ").map((word) => (
    <span className="rise-word" key={word} aria-hidden="true">
      {Array.from(word, (character, i) => (
        <span key={i} style={{ "--n": letter++ }}>{character}</span>
      ))}
    </span>
  ));
}

export default RisingWords;
