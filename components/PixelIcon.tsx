const shapes = {
  pin: "M5 1h6v1h2v2h1v6h-2v2h-1v1h-1v1H9v2H7v-2H6v-1H5v-1H4v-2H2V4h1V2h2zm1 4v4h4V5z",
  bolt: "M8 0h6v2h-1v2h-2v2h-1v1h4v2h-2v2h-2v2H8v2H6v1H4v-2h1v-2h1V9H2V7h2V5h1V3h2V1h1z",
  folder: "M1 2h6v1h2v1h6v3H3v2H1zm2 6h13v3h-1v3H0v-3h2v-1h1z",
  pen: "M12 0h1v1h1v1h1v1h1v1h-1v1h-1v1l-4-4h1V1h1zM9 3l4 4-8 8H1v-4zM2 12v2h2z",
  books: "M0 3h3v11H0zM4 1h4v13H4zm5 3h3v2h1v2h1v2h1v2h1v1h-2v1h-2v-2h-1v-2h-1V8H9z",
  graph: "M0 8h3v6H0zm4-5h3v11H4zm4 3h3v8H8zm4-5h3v13h-3z",
  music: "M6 2h4V1h5v11h-1v1h-4v-1H9v-2h1V9h3V4h-3v1H7v8H6v1H2v-1H1v-2h1v-1h3V2z",
  keyboard:
    "M0 3h16v10H0zm2 2v1h2V5zm3 0v1h2V5zm3 0v1h2V5zm3 0v1h3V5zM2 8v1h3V8zm4 0v1h2V8zm3 0v1h2V8zm3 0v1h2V8zm-8 2v1h8v-1z",
};

export type PixelName = keyof typeof shapes;

export default function PixelIcon({ name, size = 20 }: { name: PixelName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="shrink-0 text-accent"
    >
      <path d={shapes[name]} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}
