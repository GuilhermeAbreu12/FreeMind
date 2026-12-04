import { supabase } from "../../../lib/supabase";
import { getArrayChanges } from "../../../utils/array-utils";

export async function getFeatures() {
    const { data, error } = await supabase
        .from("features")
        .select("*")
        .order("name");

    if (error) throw error;
    return data;
}

export async function saveFeatures(original, edited, userId) {
    // 1. Identificar novos registros
    const { newItems, updatedItems, editedIds, deletedIds } = getArrayChanges(original, edited, ['name', 'suggested_price']);

    // CREATE
    if (newItems.length > 0) {
        const { data, error } = await supabase
            .from("features")
            .insert(
                newItems.map(item => ({
                    name: item.name.trim(),
                    suggested_price: item.suggested_price,
                    user_id: userId
                }))
            )
            .select();

        if (error) throw error;
    }

    // UPDATE
    for (const item of updatedItems) {
        const { error } = await supabase
            .from("features")
            .update({
                name: item.name.trim(),
                suggested_price: item.suggested_price
            })
            .eq("id", item.id)
            .eq("user_id", userId);

        if (error) throw error;
    }

    // DELETE
    if (deletedIds.length > 0) {
        const { error } = await supabase
            .from("features")
            .delete()
            .in("id", deletedIds)
            .eq("user_id", userId);

        if (error) throw error;
    }

}
