import { useState, type FormEvent } from "react"

type Status = "idle" | "sending" | "success" | "error"

const FIELD =
  "block w-full rounded-[4px] border-0 border-b-2 border-field-line bg-transparent pr-[30px] pl-2.5 font-play text-[16px] leading-[24px] text-field-text shadow-xs placeholder:text-field-placeholder"

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("sending")

    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      form.reset()
    } catch {
      setStatus("error")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="-mb-2.5 flex flex-wrap">
      <div className="mb-2.5 w-full px-[5px] md:w-1/2">
        <label htmlFor="name" className="sr-only">
          Name
        </label>
        <input id="name" name="name" type="text" placeholder="Name" required className={`${FIELD} h-[42px] py-[9px]`} />
      </div>
      <div className="mb-2.5 w-full px-[5px] md:w-1/2">
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input id="email" name="email" type="email" placeholder="Email" required className={`${FIELD} h-[42px] py-[9px]`} />
      </div>
      <div className="mb-2.5 w-full px-[5px]">
        <label htmlFor="message" className="sr-only">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          placeholder="Message"
          required
          className={`${FIELD} resize py-5`}
        />
      </div>
      <div className="mb-2.5 flex w-full flex-wrap justify-center px-[5px] md:justify-start">
        <button
          type="submit"
          disabled={status === "sending"}
          className="mt-[30px] rounded-[36px] bg-brand-red p-[15px] font-dm-sans text-[1rem] leading-none text-white transition-colors hover:bg-black disabled:opacity-60"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
        {status === "success" && (
          <p role="status" className="mt-[30px] w-full text-center text-heading md:text-left">
            Thank you, your message has been sent.
          </p>
        )}
        {status === "error" && (
          <p role="alert" className="mt-[30px] w-full text-center text-brand-red md:text-left">
            Something went wrong. Please try again or call us.
          </p>
        )}
      </div>
    </form>
  )
}
