"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_04() {
  const { textareaRef, adjustHeight } = useAutoResizeTextarea({ minHeight: 56, maxHeight: 220 })
  const [v, setV] = useState("")

  const handle = () => {
    setV("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-04"
          placeholder="Ask anything..."
          className={cn(
            "max-w-xl rounded-lg pl-4 pr-20 py-4",
            "bg-background text-foreground placeholder:text-muted-foreground",
            "border border-border shadow-sm",
            "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.2] min-h-[56px] max-h-[220px]",
          )}
          ref={textareaRef}
          value={v}
          onChange={(e) => {
            setV(e.target.value)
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
          disabled={!v}
          className={cn(
            "absolute right-2 top-2 bottom-2 my-auto h-[36px] w-10",
            "rounded-md inline-flex items-center justify-center",
            v
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
            "transition",
          )}
        >
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
