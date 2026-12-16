import apiClient from "../lib/apiClient";
import { getBlogToken } from "../constants";
import { tagLabel, tagPath } from "../lib/journal";
export interface Tag {
  id: number;
  name: string;
  apiName: string;
  href: string;
}
export async function getEditorTags(): Promise<Tag[]> {
  const token = getBlogToken();
  const { data } = await apiClient.get<{ id: number; name: string }[]>(
    "/blog/tags",
    token ? { params: { editor: 1 }, headers: { Authorization: `Token ${token}` } } : {},
  );
  return data.map(({ id, name }) => ({
    id,
    name: tagLabel(name),
    apiName: name,
    href: tagPath(name),
  }));
}
