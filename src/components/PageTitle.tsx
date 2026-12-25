
type PageTitleProps = {
  title: string
  description?: string
}

function PageTitle({ title, description }: PageTitleProps) {
  return (
    <div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export default PageTitle
