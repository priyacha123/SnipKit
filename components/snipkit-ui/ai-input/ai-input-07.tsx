"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Mic, ArrowUp } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_07() {
  const {textareaRef, adjustHeight} = useAutoResizeTextarea({minHeight: 52, maxHeight: 200});

  const [val, setVal] = useState("")

  const send = () => {
    setVal("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-07"
          placeholder="Glassy..."
          className={cn(
            "max-w-xl rounded-3xl pl-10 pr-16 py-4",
            "bg-background/60 text-foreground placeholder:text-muted-foreground",
            "backdrop-blur border border-border/60",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out overflow-y-auto resize-none leading-[1.2] min-h-[52px] max-h-[200px]",
          )}
          ref={textareaRef}
          value={val}
          onChange={(e) => {
            setVal(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              send()
            }
          }}
        />

        <div className="absolute left-3 top-1/2 -translate-y-1/2" aria-hidden>
          <Mic className="w-4 h-4 opacity-80" />
        </div>

        <button
          type="button"
          aria-label="Send"
          onClick={send}
          disabled={!val}
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2 h-7 w-9 rounded-full inline-flex items-center justify-center",
            val
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
            "transition",
          )}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
