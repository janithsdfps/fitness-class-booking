
type MessageProps = {
  text: string
  type?: 'loading' | 'error' | 'empty'
}

function Message({ text, type = 'empty' }: MessageProps) {
  return (
    <p role={type === 'error' ? 'alert' : 'status'}>
      {text}
    </p>
  )
}

export default Message
