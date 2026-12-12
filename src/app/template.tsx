// Re-mounts on navigation, giving a light page transition.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
