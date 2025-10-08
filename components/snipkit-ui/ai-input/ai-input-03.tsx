"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Mic, CornerRightUp } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_03() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 52, maxHeight: 200 })
  const [value, setValue] = useState("")

  const handleSend = () => {
    setValue("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-03"
          placeholder="Message the model..."
          className={cn(
            "max-w-xl rounded-3xl pl-4 pr-24 py-4",
            "bg-muted text-foreground placeholder:text-muted-foreground",
            "border border-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out overflow-y-auto resize-none",
            "leading-[1.2] min-h-[52px] max-h-[200px]",
          )}
          ref={textareaRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
        />

        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
          <button
            type="button"
            aria-label="Record"
            className="h-8 w-8 rounded-md border border-border bg-background/60 hover:bg-background transition inline-flex items-center justify-center"
          >
            <Mic className="w-4 h-4 opacity-80" />
          </button>
          <button
            type="button"
            aria-label="Send"
            onClick={handleSend}
            disabled={!value}
            className={cn(
              "h-8 w-8 rounded-md inline-flex items-center justify-center transition",
              value
                ? "bg-primary text-primary-foreground hover:opacity-90"
                : "bg-muted text-muted-foreground cursor-not-allowed",
            )}
          >
            <CornerRightUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
