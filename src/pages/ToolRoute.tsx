import { useParams } from "react-router-dom";
import { getTool } from "../data/tools";
import { TOOL_COMPONENTS } from "../tools/registry";
import { ToolShell } from "../components/tools/ToolShell";
import NotFound from "./NotFound";

export default function ToolRoute() {
  const { toolId } = useParams<{ toolId: string }>();
  const tool = getTool(toolId);
  const ToolComponent = toolId ? TOOL_COMPONENTS[toolId] : undefined;

  if (!tool || !ToolComponent) return <NotFound />;

  return (
    <ToolShell tool={tool}>
      <ToolComponent />
    </ToolShell>
  );
}
