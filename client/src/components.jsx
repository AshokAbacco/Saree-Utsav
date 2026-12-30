export function Saree({ saree }) {
  return saree.image
    ? <img className="saree" src={saree.image} alt={saree.name} loading="lazy" />
    : <div className="saree drape" style={{ '--silk': saree.colour }} role="img" aria-label={saree.name} />;
}

export const price = (n) => '₹' + n.toLocaleString('en-IN');
