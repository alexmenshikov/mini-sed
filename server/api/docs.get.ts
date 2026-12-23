import type { Doc } from '~/types/doc'
import { docs } from "#server/utils/docsStore";

export default defineEventHandler((): Doc[] => {
    return docs;
});
