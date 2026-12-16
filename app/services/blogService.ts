import apiClient from "@/app/lib/apiClient";
import { getBlogToken } from "../constants";

export type BlogIsDraft = true | false;

export interface BlogPayload {
  title: string;
  cover_alt?: string;
  cover_image?: string;
  content_html: string;
  content_json: object;
  is_draft: BlogIsDraft;
  tags: number[];
}

export interface UserResponse {
  username: string;
  first_name: string;
  last_name: string;
  bio: string;
}

export interface HomeBlogResponse {
  id: string;
  title: string;
  slug: string;
  cover_alt?: string;
  cover_image_url: string;
  published_at: string;
  updated_at: string;
  excerpt: string;
  is_draft: BlogIsDraft;
  tags: string[];
}

export interface BlogResponse extends Omit<HomeBlogResponse, "is_draft"> {
  is_draft?: boolean;
  content_html: string;
  content_json: object;
  written_by: UserResponse | null;
}

export async function createBlog(payload: BlogPayload) {
  await apiClient.post("/blog/", payload, {
    headers: { Authorization: `Token ${getBlogToken()}` },
  });
}
