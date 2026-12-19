export default function ProductImage({ src, alt, className }) {
  const fallback = '/placeholder.svg';
  return <img className={className} src={src || fallback} alt={alt} onError={event => {
    if (event.currentTarget.getAttribute('src') !== fallback) event.currentTarget.src = fallback;
  }} />;
}
