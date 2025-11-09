"use client"
import { Handle, Position } from "reactflow"
import { Card } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface CustomNodeData {
  label: string
  description?: string
  level: "main" | "sub" | "detail"
}

export default function CustomNode({ data }: { data: CustomNodeData }) {
  const getNodeStyles = (level: string) => {
    switch (level) {
      case "main":
        return {
          container: "bg-primary text-primary-foreground shadow-lg",
          label: "text-lg font-bold",
        }
      case "sub":
        return {
          container: "bg-secondary text-foreground",
          label: "text-base font-semibold",
        }
      case "detail":
        return {
          container: "bg-muted text-foreground",
          label: "text-sm font-medium",
        }
      default:
        return {
          container: "bg-card text-foreground",
          label: "text-sm",
        }
    }
  }

  const styles = getNodeStyles(data.level)

  return (
    <>
      <Handle type="target" position={Position.Top} />
      <Card className={cn("px-4 py-3 min-w-max shadow-md border-0", styles.container)}>
        <div className="flex flex-col gap-1">
          <div className={styles.label}>{data.label}</div>
          {data.description && <div className="text-xs opacity-75">{data.description}</div>}
        </div>
      </Card>
      <Handle type="source" position={Position.Bottom} />
    </>
  )
}
