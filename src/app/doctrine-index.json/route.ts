import { buildDoctrineIndex } from "../../lib/buildDoctrineIndex";
export const dynamic = "force-static";
export function GET() {
  return Response.json(buildDoctrineIndex());
}
