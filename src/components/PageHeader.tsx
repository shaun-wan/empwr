import Typography from './ui/typography'

export default function PageHeader({ title }: { title: string }) {
  return (
    <div className="flex flex-col py-6">
      <Typography variant="displayMd" className="font-semibold md:font-medium">
        {title}
      </Typography>
    </div>
  )
}
