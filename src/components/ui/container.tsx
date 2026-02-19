export default function Container({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-[1440px] px-6 md:px-16 2xl:px-2">{children}</div>
}
