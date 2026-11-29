import type { Doc, Status } from '@/types/doc';
export const useDocsStore = defineStore('docs', () => {
    const items = ref<Doc[]>([]);
    const draftCount = computed(() =>
        items.value.filter((doc: Doc) => {doc.status === 'draft'}).length);
    function add(doc: Doc) {
      items.value.push(doc);
    }
    function setStatus(id: number, status: Status) {
        items.value.find((doc: Doc) => {
            if (doc.id === id) doc.status = status;
        })
    }
    return {items, draftCount, add, setStatus};
})
