import { definePrismaConfig } from "prisma/config";

// Prisma reads its "skills" settings from the workspace root only. The rest is in apps/api.
export default definePrismaConfig({ skills: { agents: [], check: false } });
