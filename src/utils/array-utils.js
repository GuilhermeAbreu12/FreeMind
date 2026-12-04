export function getArrayChanges(original, edited, fields) {
    const newItems = edited.filter(item => !item.id);

    const updatedItems = edited.filter(item => {
        if (!item.id) return false;

        const originalItem = original.find(
            original => original.id === item.id
        );

        if (!originalItem) return false;

        return fields.some(
            field => originalItem[field] !== item[field]
        );
    });

    const editedIds = edited
        .filter(item => item.id)
        .map(item => item.id);

    const deletedIds = original
        .filter(item => !editedIds.includes(item.id))
        .map(item => item.id);

    return { newItems, updatedItems, editedIds, deletedIds };
}