"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Sparkles, ArrowUp } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_09() {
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
          id="ai-input-09"
          placeholder="Ask AI for help..."
          className={cn(
            "max-w-xl rounded-2xl pl-4 pr-28 py-4",
            "bg-background text-foreground placeholder:text-muted-foreground",
            "border border-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.2] min-h-[52px] max-h-[200px]",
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

        <button
          type="button"
          aria-label="Ask AI"
          className="absolute right-20 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 h-8 px-2 rounded-md border border-border bg-muted hover:bg-muted/80 text-foreground text-xs transition"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Ask AI</span>
        </button>

        <button
          type="button"
          aria-label="Send"
          onClick={send}
          disabled={!val}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md inline-flex items-center justify-center transition",
            val
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
          )}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
