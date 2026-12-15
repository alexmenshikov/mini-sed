import type { Doc } from '~/types/doc'

export default defineEventHandler((): Doc[] => {
    return [
        { id: 1, title: 'Договор', status: 'draft' },
        { id: 2, title: 'Оферта', status: 'review' },
        { id: 3, title: 'Агенты', status: 'signed' },
    ]
});
