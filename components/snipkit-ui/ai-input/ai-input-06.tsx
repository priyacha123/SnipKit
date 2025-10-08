"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Send } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_06() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 48, maxHeight: 180 })
  const [t, setT] = useState("")

  const onSend = () => {
    setT("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-06"
          placeholder="Minimal style..."
          className={cn(
            "max-w-xl rounded-md pl-4 pr-12 py-3",
            "bg-background text-foreground placeholder:text-muted-foreground",
            "border border-border/70 shadow-sm",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.2] min-h-[48px] max-h-[180px]",
          )}
          ref={textareaRef}
          value={t}
          onChange={(e) => {
            setT(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              onSend()
            }
          }}
        />
        <button
          type="button"
          aria-label="Send"
          onClick={onSend}
          disabled={!t}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md inline-flex items-center justify-center transition",
            t
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
          )}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
