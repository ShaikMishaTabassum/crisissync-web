export function BodyText({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <p className="text-sm leading-7 text-neutral-400">
      {children}
    </p>
  );
}
