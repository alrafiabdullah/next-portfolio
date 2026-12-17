import apiClient from "../lib/apiClient";
import { editorHeaders } from "../constants";
import { tagLabel, tagPath } from "../lib/journal";
export interface Tag {
  id: number;
  name: string;
  apiName: string;
  href: string;
}
export async function getEditorTags(token: string): Promise<Tag[]> {
  const { data } = await apiClient.get<{ id: number; name: string }[]>("/blog/tags", {
    params: { editor: 1 },
    headers: editorHeaders(token),
  });
  return data.map(({ id, name }) => ({
    id,
    name: tagLabel(name),
    apiName: name,
    href: tagPath(name),
  }));
}
