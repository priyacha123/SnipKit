"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"
import { CornerRightUp } from "lucide-react"
import { useMemo, useState } from "react"
import { useAutoResizeTextarea } from "@/hooks/use-auto-resize-textarea"

export default function AIInput_08() {
  const {textareaRef, adjustHeight} = useAutoResizeTextarea({minHeight: 52, maxHeight: 200});

  const [txt, setTxt] = useState("")
  const count = useMemo(() => txt.trim().length, [txt])

  const doSend = () => {
    setTxt("")
    adjustHeight(true)
  }

  return (
    <div className="w-full py-4">
      <div className="relative max-w-xl w-full mx-auto">
        <Textarea
          id="ai-input-08"
          placeholder="Type with counter..."
          className={cn(
            "max-w-xl rounded-xl pl-4 pr-20 py-4",
            "bg-muted text-foreground placeholder:text-muted-foreground",
            "border border-border focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0",
            "transition-[height] duration-100 ease-out",
            "overflow-y-auto resize-none leading-[1.2] min-h-[52px] max-h-[200px]",
          )}
          ref={textareaRef}
          value={txt}
          onChange={(e) => {
            setTxt(e.target.value)
            adjustHeight()
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault()
              doSend()
            }
          }}
        />

        <div className="absolute right-12 top-1/2 -translate-y-1/2 text-xs text-muted-foreground">{count}</div>

        <button
          type="button"
          aria-label="Send"
          onClick={doSend}
          disabled={!count}
          className={cn(
            "absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-md inline-flex items-center justify-center transition",
            count
              ? "bg-primary text-primary-foreground hover:opacity-90"
              : "bg-muted text-muted-foreground cursor-not-allowed",
          )}
        >
          <CornerRightUp className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}
