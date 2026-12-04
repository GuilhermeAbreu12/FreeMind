import { supabase } from "../../../lib/supabase";
import { getArrayChanges } from "../../../utils/array-utils";

export async function getMaintenancePlans() {
    const { data, error } = await supabase
        .from("maintenance_plans")
        .select("*")
        .order("price", { ascending: false });

    if (error) throw error;
    return data;
}

export async function saveMaintenancePlans(original, edited, userId) {
    const { newItems, updatedItems, deletedIds } = getArrayChanges(
        original,
        edited,
        ['name', 'description', 'price', 'period']
    );

    // CREATE
    if (newItems.length > 0) {
        const { error } = await supabase
            .from("maintenance_plans")
            .insert(
                newItems.map(item => ({
                    name: item.name.trim(),
                    description: item.description?.trim() || null,
                    price: item.price,
                    period: item.period.trim(),
                    user_id: userId
                }))
            );

        if (error) throw error;
    }

    // UPDATE
    for (const item of updatedItems) {
        const { error } = await supabase
            .from("maintenance_plans")
            .update({
                name: item.name.trim(),
                description: item.description?.trim() || null,
                price: item.price,
                period: item.period.trim()
            })
            .eq("id", item.id)
            .eq("user_id", userId);

        if (error) throw error;
    }

    // DELETE
    if (deletedIds.length > 0) {
        const { error } = await supabase
            .from("maintenance_plans")
            .delete()
            .in("id", deletedIds)
            .eq("user_id", userId);

        if (error) throw error;
    }
}
