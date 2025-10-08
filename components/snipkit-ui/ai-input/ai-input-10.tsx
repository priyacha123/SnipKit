"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { SendHorizonal } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_10() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 52, maxHeight: 200 })
  
  const [msg, setMsg] = useState("")

  const handle = () => {
    setMsg("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-10"
          placeholder="Quick message..."
          className={cn(
            "max-w-xl rounded-md pl-3 pr-12 py-2.5 text-sm",
            "bg-muted text-foreground placeholder:text-muted-foreground",
            "border border-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.25] min-h-[40px] max-h-[140px]",
          )}
          ref={textareaRef}
          value={msg}
          onChange={(e) => {
            setMsg(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handle()
            }
          }}
        />
        <button
          type="button"
          aria-label="Send"
          onClick={handle}
          disabled={!msg}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 h-7 w-8 rounded-sm inline-flex items-center justify-center transition",
            msg
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
          )}
        >
          <SendHorizonal className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
