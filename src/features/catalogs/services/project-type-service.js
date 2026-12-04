import { supabase } from '../../../lib/supabase'
import { getArrayChanges } from '../../../utils/array-utils';

export async function getProjectTypes() {
    const { data, error } = await supabase
        .from("project_types")
        .select("*")
        .order("updated_at", { ascending: false });

    if (error) throw error;
    return data;
}

export async function saveProjectTypes(original, edited, userId) {
  // 1. Identificar novos registros
  const { newItems, updatedItems, editedIds, deletedIds } = getArrayChanges(original, edited, ['name']);

  // CREATE
  if (newItems.length > 0) {
    const { data, error } = await supabase
      .from("project_types")
      .insert(
        newItems.map(item => ({
          name: item.name.trim(),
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
      .from("project_types")
      .delete()
      .in("id", deletedIds);

    if (error) throw error;
  }
}
