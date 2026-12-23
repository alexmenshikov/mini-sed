import type { Doc } from '~/types/doc'

export default defineEventHandler(async (event) => {
    const body = await readBody(event)

    const newDoc: Doc = {id: Date.now(), title: body.title, status: 'draft'};
    // 1. создай константу newDoc типа Doc (id, title, status)

    docs.push(newDoc);
    // 2. добавь newDoc в массив docs (как добавляют элемент в конец массива?)

    return newDoc;
    // 3. верни созданный документ
})