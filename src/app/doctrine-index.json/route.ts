import { buildDoctrineIndex } from "../../lib/buildDoctrineIndex";
export function GET() {
  return Response.json(buildDoctrineIndex());
}
