"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { Mic, ArrowUp } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_02() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 52, maxHeight: 200 })
  const [inputValue, setInputValue] = useState("")

  const handleSend = () => {
    setInputValue("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-02"
          placeholder="Say something..."
          className={cn(
            // container
            "max-w-xl rounded-2xl pl-12 pr-14 py-4",
            // tokens
            "bg-muted text-foreground placeholder:text-muted-foreground",
            // borders and focus
            "border border-border ring-0 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.2] min-h-[52px] max-h-[200px]",
          )}
          ref={textareaRef}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              handleSend()
            }
          }}
        />

        <div
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2",
            "rounded-xl bg-background/60 border border-border/50 px-2 py-1",
          )}
          aria-hidden
        >
          <Mic className="w-4 h-4 opacity-80" />
        </div>

        <button
          type="button"
          aria-label="Send"
          onClick={handleSend}
          className={cn(
            "absolute right-3 top-1/2 -translate-y-1/2",
            "inline-flex items-center justify-center",
            "h-7 w-9 rounded-md",
            "bg-primary text-primary-foreground hover:opacity-90 transition",
          )}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
