import { supabase } from "../../../lib/supabase";
import { getArrayChanges } from "../../../utils/array-utils";

export async function getProjectStatuses() {
    const { data, error } = await supabase
        .from("project_statuses")
        .select("*")
        .order("updated_at", { ascending: false }); // Para que a primeira opção no formulário seja "Em negociação" e não "cancelado"

    if (error) throw error;
    return data;
}

export async function saveProjectStatuses(original, edited, userId){
    // 1. Identificar novos registros
    const { newItems, updatedItems, editedIds, deletedIds } = getArrayChanges(original, edited, ['name']);
    
    // CREATE
    if (newItems.length > 0) {
        const { data, error } = await supabase
            .from("project_statuses")
            .insert(
                newItems.map(item => ({
                    name: item.name.trim(),
                    color: '#E1EAF2',
                    user_id: userId
                }))
            )
            .select();

        if (error) throw error;
    }

  // UPDATE
  /*for (const item of updatedItems) {
    const { error } = await supabase
      .from("project_types")
      .update({ name: item.name })
      .eq("id", item.id);

    if (error) throw error;
  }*/

  // DELETE
  if (deletedIds.length > 0) {
    const { error } = await supabase
      .from("project_statuses")
      .delete()
      .in("id", deletedIds);

    if (error) throw error;
  }
}
