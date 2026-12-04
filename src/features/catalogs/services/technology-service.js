import { supabase } from "../../../lib/supabase";

export async function getTechnologies() {
    const { data, error } = await supabase
        .from("project_technologies")
        .select("*")
        .order("name");

    if (error) throw error;
    return data;
}
