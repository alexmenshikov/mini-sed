import type {Doc, Status} from '~/types/doc';

export const useDocsStore = defineStore('docs', () => {
    const items = ref<Doc[]>([]);
    const draftCount = computed(() =>
        items.value.filter((doc: Doc) => doc.status === 'draft').length);

    function add(doc: Doc) {
        items.value.push(doc);
    }

    function setStatus(id: number, status: Status) {
        const el = items.value.find((doc: Doc) => doc.id === id);
        if (el) el.status = status;
    }

    return {items, draftCount, add, setStatus};
})
