export default function Test() {
  return (
    <>
      <p>Test text.</p>
      <details>
        {Array.from({ length: 30 }, (_, i) => (
          <p>Test text: {i}.</p>
        ))}
      </details>
      <p>Test text.</p>
    </>
  );
}
