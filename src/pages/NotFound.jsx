import Button from '../components/ui/Button.jsx'

function NotFound() {
  return (
    <section className="px-5 py-48 text-center">
      <h1 className="font-display mb-8 text-5xl italic">Page not found</h1>
      <Button to="/">Back to Home</Button>
    </section>
  )
}

export default NotFound
